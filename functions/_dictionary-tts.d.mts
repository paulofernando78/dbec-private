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
  /** Pasta do áudio; audiobooks usam voz de narrador. */
  folder?: string | null;
  /** Tipo de texto falado: palavra isolada ou frase de exemplo. */
  kind?: "word" | "example";
};

export const defaultCooldownSeconds: number;

export const defaultEverydayVoiceId: string;

export const audiobookFolderPrefix: string;

export const everydayActivitiesFolderPrefix: string;

export function providerOrder(options?: DictionaryTtsOptions): DictionaryTtsProvider[];

export function isAudiobookFolder(folder?: string | null): boolean;

export function isEverydayActivitiesFolder(folder?: string | null): boolean;

export function isDictionaryFolder(folder?: string | null): boolean;

export function isServerTtsFolder(folder?: string | null): boolean;

export function resolveAudiobookModel(
  env: Record<string, string | undefined>,
): string | undefined;

export function resolveDictionaryModel(
  env: Record<string, string | undefined>,
): string | undefined;

export function resolveEverydayModel(
  env: Record<string, string | undefined>,
): string | undefined;

export function resolveTtsVoice(
  env: Record<string, string | undefined>,
  options?: DictionaryTtsOptions,
): { voice: string | undefined; style: string | undefined; language: string | undefined };

export function resolveTtsStability(options?: DictionaryTtsOptions): number | undefined;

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
