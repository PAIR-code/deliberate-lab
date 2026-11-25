import {createAgentModelSettings} from './agent';
import {
  DEFAULT_MODELS,
  getDefaultModelForApiType,
  MODEL_OPTIONS,
  OPENAI_DEFAULT_MODEL,
} from './model_config';
import {ApiKeyType} from './providers';

describe('OpenAI model selection', () => {
  it('uses the provider default when creating OpenAI agent settings', () => {
    const settings = createAgentModelSettings({
      apiType: ApiKeyType.OPENAI_API_KEY,
    });

    expect(settings).toEqual({
      apiType: ApiKeyType.OPENAI_API_KEY,
      modelName: OPENAI_DEFAULT_MODEL,
    });
    expect(getDefaultModelForApiType(settings.apiType)).toBe(
      settings.modelName,
    );
    expect(DEFAULT_MODELS[settings.apiType]).toBe(settings.modelName);
    expect(MODEL_OPTIONS[settings.apiType]).toContainEqual({
      id: settings.modelName,
      displayName: 'GPT-6.1 Terra',
      apiType: settings.apiType,
    });
  });

  it.each(['gpt-5-mini', 'gpt-5-mini-2025-08-07', 'custom-model'])(
    'preserves an explicitly configured model: %s',
    (modelName) => {
      expect(
        createAgentModelSettings({
          apiType: ApiKeyType.OPENAI_API_KEY,
          modelName,
        }),
      ).toEqual({apiType: ApiKeyType.OPENAI_API_KEY, modelName});
    },
  );
});
