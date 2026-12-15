export const defaultModel: string;

export const defaultOutputFormat: string;

export const wordStability: number;

export const exampleStability: number;

export const everydayStability: number;

export function stabilityFor(kind?: "word" | "example"): number;

export function dictionaryElevenLabs(
  input: string,
  apiKey: string | undefined,
  voiceId: string | undefined,
  model?: string,
  outputFormat?: string,
  kind?: "word" | "example",
  stability?: number,
): Promise<
  | { audio: Uint8Array; contentType: string; provider: string; model: string }
  | { cooldown: true; seconds: number }
  | null
>;
