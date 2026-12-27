export type DictionaryTtsProvider = "openrouter" | "gemini" | "elevenlabs";

export type DictionaryTtsResult = {
  audio: ArrayBuffer | Uint8Array;
  contentType: string;
  provider: string;
  model?: string;
};

export type DictionaryTtsHooks = {
  isCoolingDown?: (provider: string) => boolean | Promise<boolean>;
  markCooldown?: (provider: string, seconds: number) => void | Promise<void>;
};

export type DictionaryTtsOptions = {
  /** Pasta do áudio (dicionário, chunks ou narração offline de audiobook). */
  folder?: string | null;
  /** Tipo de texto falado: palavra isolada ou frase de exemplo. */
  kind?: "word" | "example";
  /** Texto seguinte usado como contexto pelo provider (ex.: artigo “a”). */
  nextText?: string | null;
  /** Sotaque da pronúncia; `uk` usa a voz britânica do dicionário. */
  accent?: "uk";
};

export const defaultCooldownSeconds: number;

export const audiobookFolderPrefix: string;

export function providerOrder(
  options?: DictionaryTtsOptions,
): DictionaryTtsProvider[];

export function isAudiobookFolder(folder?: string | null): boolean;

export function isDictionaryFolder(folder?: string | null): boolean;

export function isServerTtsFolder(folder?: string | null): boolean;

export const defaultDictionarySpeed: number;

export function resolveDictionarySpeed(
  env: Record<string, string | undefined>,
): number;

export function resolveDictionaryModel(
  env: Record<string, string | undefined>,
): string | undefined;

export function resolveTtsVoice(
  env: Record<string, string | undefined>,
  options?: { accent?: "uk" },
): {
  voice: string | undefined;
  style: string | undefined;
  language: string | undefined;
  speed?: number;
};

export function ttsVoiceTag(
  env: Record<string, string | undefined>,
  options?: DictionaryTtsOptions,
): string;

export function synthesizeDictionaryTts(
  text: string,
  env: Record<string, string | undefined>,
  hooks?: DictionaryTtsHooks,
  options?: DictionaryTtsOptions,
): Promise<DictionaryTtsResult | null>;
