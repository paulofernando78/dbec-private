export const defaultModel: string;

export const defaultMp3Bitrate: number;

export function isFixedProsodyModel(model?: string | null): boolean;

export function dictionaryFishAudio(
  input: string,
  apiKey: string | undefined,
  voiceId: string | undefined,
  model?: string,
  kind?: "word" | "example",
  speed?: number | null,
  language?: string,
): Promise<
  | { audio: Uint8Array; contentType: string; provider: string; model: string }
  | { cooldown: true; seconds: number }
  | null
>;
