import {
  DEFAULT_MODELS,
  MODEL_OPTIONS,
  OPENAI_DEFAULT_MODEL,
  OPENAI_MODELS,
  getDefaultModelForApiType,
} from './model_config';
import {ApiKeyType} from './providers';

describe('model_config', () => {
  it('uses gpt-6.1-terra as the OpenAI default model', () => {
    expect(OPENAI_DEFAULT_MODEL).toBe('gpt-6.1-terra');
    expect(getDefaultModelForApiType(ApiKeyType.OPENAI_API_KEY)).toBe(
      'gpt-6.1-terra',
    );
    expect(DEFAULT_MODELS[ApiKeyType.OPENAI_API_KEY]).toBe('gpt-6.1-terra');
  });

  it('lists gpt-6.1-terra in OPENAI_MODELS and MODEL_OPTIONS without retired gpt-5-mini IDs', () => {
    expect(OPENAI_MODELS).toContainEqual({
      id: 'gpt-6.1-terra',
      displayName: 'GPT-6.1 Terra',
      apiType: ApiKeyType.OPENAI_API_KEY,
    });
    expect(MODEL_OPTIONS[ApiKeyType.OPENAI_API_KEY]).toEqual(OPENAI_MODELS);
    for (const model of OPENAI_MODELS) {
      expect(model.id).not.toMatch(/^gpt-5-mini/);
    }
  });
});
