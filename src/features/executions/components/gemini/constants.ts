export const AVAILABLE_MODELS = [
  "gemini-3.5-flash-lite",
] as const;

export type GeminiModel = typeof AVAILABLE_MODELS[number];