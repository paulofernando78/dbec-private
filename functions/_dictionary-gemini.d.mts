export const defaultAudiobookVoice: string;
export const defaultDictionaryVoice: string;
export const audiobookLanguage: string;

export function dictionaryGemini(
  input: string,
  apiKey: string | undefined,
  models: string | undefined,
  voice?: string | undefined,
  style?: string | undefined,
  language?: string | undefined,
): Promise<
  | { audio: ArrayBuffer | Uint8Array; contentType: string; provider: string; model: string }
  | { cooldown: true; seconds: number }
  | null
>;
