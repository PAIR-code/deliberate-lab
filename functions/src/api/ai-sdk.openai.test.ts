import nock from 'nock';
import {
  APIKeyConfig,
  ApiKeyType,
  createAgentModelSettings,
  createModelGenerationConfig,
  createStructuredOutputConfig,
  ModelGenerationConfig,
  ModelResponseStatus,
  OPENAI_DEFAULT_MODEL,
  StructuredOutputDataType,
  StructuredOutputType,
} from '@deliberation-lab/utils';
import {generateAIResponse} from './ai-sdk.api';

describe('OpenAI default request compatibility', () => {
  const apiKeyConfig: APIKeyConfig = {
    geminiApiKey: '',
    ollamaApiKey: {url: ''},
    openAIApiKey: {apiKey: 'test-key', baseUrl: ''},
  };

  beforeAll(() => nock.disableNetConnect());
  afterAll(() => nock.enableNetConnect());
  afterEach(() => {
    const pending = nock.pendingMocks();
    nock.cleanAll();
    expect(pending).toEqual([]);
  });

  it.each<{
    name: string;
    config: Partial<ModelGenerationConfig>;
    effort?: string;
  }>([
    {name: 'provider defaults', config: {temperature: 1, topP: 0.9}},
    {
      name: 'universal reasoning level',
      config: {reasoningLevel: 'low', temperature: 0.5},
      effort: 'low',
    },
    {
      name: 'provider reasoning override',
      config: {
        reasoningLevel: 'low',
        providerOptions: {openai: {reasoningEffort: 'high'}},
        topP: 0.9,
      },
      effort: 'high',
    },
  ])(
    'sends compatible Responses requests with $name',
    async ({config, effort}) => {
      let request: Record<string, unknown> = {};
      nock('https://api.openai.com')
        .post('/v1/responses', (body) => {
          request = body;
          return true;
        })
        .reply(200, {
          id: 'resp-test',
          object: 'response',
          created_at: 1,
          model: OPENAI_DEFAULT_MODEL,
          status: 'completed',
          output: [
            {
              id: 'msg-test',
              type: 'message',
              role: 'assistant',
              status: 'completed',
              content: [
                {
                  type: 'output_text',
                  text: '{"response":"Hello"}',
                  annotations: [],
                },
              ],
            },
          ],
          usage: {input_tokens: 10, output_tokens: 5},
        });

      const result = await generateAIResponse(
        apiKeyConfig,
        [
          {role: 'system', content: 'Facilitate the discussion.'},
          {role: 'user', content: 'Hello'},
        ],
        createAgentModelSettings({apiType: ApiKeyType.OPENAI_API_KEY}),
        createModelGenerationConfig(config),
        createStructuredOutputConfig({
          enabled: true,
          type: StructuredOutputType.JSON_SCHEMA,
          schema: {
            type: StructuredOutputDataType.OBJECT,
            properties: [
              {
                name: 'response',
                schema: {
                  type: StructuredOutputDataType.ENUM,
                  enumItems: ['Hello', 'Goodbye'],
                },
              },
            ],
          },
        }),
      );

      expect(result.status).toBe(ModelResponseStatus.OK);
      expect(result.parsedResponse).toEqual({response: 'Hello'});
      expect(request.model).toBe(OPENAI_DEFAULT_MODEL);
      expect(request.input).toEqual([
        {role: 'developer', content: 'Facilitate the discussion.'},
        {role: 'user', content: [{type: 'input_text', text: 'Hello'}]},
      ]);
      expect(request.temperature).toBeUndefined();
      expect(request.top_p).toBeUndefined();
      expect(request.reasoning).toEqual(effort ? {effort} : undefined);
      expect(request.text).toMatchObject({
        format: {
          type: 'json_schema',
          strict: true,
          schema: {
            type: 'object',
            additionalProperties: false,
            properties: {
              response: {type: 'string', enum: ['Hello', 'Goodbye']},
            },
            required: ['response'],
          },
        },
      });
    },
  );
});
