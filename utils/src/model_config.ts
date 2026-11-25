/**
 * Centralized model configuration for all AI providers.
 * Update these defaults when new models are released.
 */

import {ApiKeyType} from './providers';

// Default model names for each provider
export const GEMINI_DEFAULT_MODEL = 'gemini-3-flash-preview';
export const VERTEX_AI_DEFAULT_MODEL = 'gemini-3-flash-preview';
export const OPENAI_DEFAULT_MODEL = 'gpt-6.1-terra';
export const CLAUDE_DEFAULT_MODEL = 'claude-haiku-4-5-20251001';
export const OLLAMA_DEFAULT_MODEL = 'ministral-3';

/**
 * Model option for UI dropdowns and selection.
 */
export interface ModelOption {
  id: string;
  displayName: string;
  apiType: ApiKeyType;
}

/**
 * Suggested Gemini models.
 */
export const GEMINI_MODELS: ModelOption[] = [
  {
    id: 'gemini-3-flash-preview',
    displayName: 'Gemini 3 Flash Preview',
    apiType: ApiKeyType.GEMINI_API_KEY,
  },
  {
    id: 'gemini-3-pro-preview',
    displayName: 'Gemini 3 Pro Preview',
    apiType: ApiKeyType.GEMINI_API_KEY,
  },
];

/**
 * Suggested Vertex AI models.
 */
export const VERTEX_AI_MODELS: ModelOption[] = [
  {
    id: 'gemini-3-flash-preview',
    displayName: 'Gemini 3 Flash Preview',
    apiType: ApiKeyType.VERTEX_AI_API_KEY,
  },
  {
    id: 'gemini-3-pro-preview',
    displayName: 'Gemini 3 Pro Preview',
    apiType: ApiKeyType.VERTEX_AI_API_KEY,
  },
];

/**
 * Suggested OpenAI models.
 */
export const OPENAI_MODELS: ModelOption[] = [
  {
    id: OPENAI_DEFAULT_MODEL,
    displayName: 'GPT-6.1 Terra',
    apiType: ApiKeyType.OPENAI_API_KEY,
  },
];

/**
 * Suggested Claude models.
 */
export const CLAUDE_MODELS: ModelOption[] = [
  {
    id: 'claude-haiku-4-5-20251001',
    displayName: 'Claude Haiku 4.5',
    apiType: ApiKeyType.CLAUDE_API_KEY,
  },
];

/**
 * Suggested models grouped by provider.
 */
export const MODEL_OPTIONS: Record<ApiKeyType, ModelOption[]> = {
  [ApiKeyType.GEMINI_API_KEY]: GEMINI_MODELS,
  [ApiKeyType.VERTEX_AI_API_KEY]: VERTEX_AI_MODELS,
  [ApiKeyType.OPENAI_API_KEY]: OPENAI_MODELS,
  [ApiKeyType.CLAUDE_API_KEY]: CLAUDE_MODELS,
  [ApiKeyType.OLLAMA_CUSTOM_URL]: [], // Ollama models are user-configured
};

/**
 * Get the default model name for a given API type.
 */
export function getDefaultModelForApiType(apiType: ApiKeyType): string {
  switch (apiType) {
    case ApiKeyType.GEMINI_API_KEY:
      return GEMINI_DEFAULT_MODEL;
    case ApiKeyType.VERTEX_AI_API_KEY:
      return VERTEX_AI_DEFAULT_MODEL;
    case ApiKeyType.OPENAI_API_KEY:
      return OPENAI_DEFAULT_MODEL;
    case ApiKeyType.CLAUDE_API_KEY:
      return CLAUDE_DEFAULT_MODEL;
    case ApiKeyType.OLLAMA_CUSTOM_URL:
      return OLLAMA_DEFAULT_MODEL;
    default:
      return GEMINI_DEFAULT_MODEL;
  }
}

/**
 * All default models by provider, for reference.
 */
export const DEFAULT_MODELS = {
  [ApiKeyType.GEMINI_API_KEY]: GEMINI_DEFAULT_MODEL,
  [ApiKeyType.VERTEX_AI_API_KEY]: VERTEX_AI_DEFAULT_MODEL,
  [ApiKeyType.OPENAI_API_KEY]: OPENAI_DEFAULT_MODEL,
  [ApiKeyType.CLAUDE_API_KEY]: CLAUDE_DEFAULT_MODEL,
  [ApiKeyType.OLLAMA_CUSTOM_URL]: OLLAMA_DEFAULT_MODEL,
} as const;
