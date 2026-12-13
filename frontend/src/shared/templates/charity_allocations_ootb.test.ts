import {
  ApiKeyType,
  OPENAI_DEFAULT_MODEL,
  getDefaultModelForApiType,
} from '@deliberation-lab/utils';
import {
  createCharityDebateConfig,
  getOOTBCharityDebateTemplate,
} from './charity_allocations_ootb';

describe('charity allocations OOTB template', () => {
  it('derives the OpenAI mediator model from the shared default', () => {
    const template = getOOTBCharityDebateTemplate(createCharityDebateConfig());

    const openAIMediator = template.agentMediators.find(
      (mediator) =>
        mediator.persona.defaultModelSettings.apiType ===
        ApiKeyType.OPENAI_API_KEY,
    );

    expect(openAIMediator).toBeDefined();
    expect(openAIMediator!.persona.defaultModelSettings.modelName).toBe(
      getDefaultModelForApiType(ApiKeyType.OPENAI_API_KEY),
    );
    expect(openAIMediator!.persona.defaultModelSettings.modelName).toBe(
      OPENAI_DEFAULT_MODEL,
    );
  });
});
