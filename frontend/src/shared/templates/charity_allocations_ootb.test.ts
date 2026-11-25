import {ApiKeyType, OPENAI_DEFAULT_MODEL} from '@deliberation-lab/utils';
import {
  createCharityDebateConfig,
  getOOTBCharityDebateTemplate,
} from './charity_allocations_ootb';

describe('charity debate OpenAI mediator', () => {
  it.each([0, 1, 2, 3, 4, 5])(
    'uses the shared default for facilitator order %i',
    (facilitatorConfigId) => {
      const template = getOOTBCharityDebateTemplate(
        createCharityDebateConfig({facilitatorConfigId}),
      );
      const mediators = template.agentMediators.filter(
        ({persona}) =>
          persona.defaultModelSettings.apiType === ApiKeyType.OPENAI_API_KEY,
      );

      expect(mediators).toHaveLength(1);
      expect(mediators[0].persona.defaultModelSettings.modelName).toBe(
        OPENAI_DEFAULT_MODEL,
      );
      expect(Object.keys(mediators[0].promptMap)).toHaveLength(1);
    },
  );
});
