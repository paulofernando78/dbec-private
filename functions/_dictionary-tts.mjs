import {
  audiobookLanguage,
  audiobookStyle,
  defaultAudiobookVoice,
  dictionaryGemini,
} from "./_dictionary-gemini.mjs";
import {
  defaultModel as defaultElevenLabsModel,
  dictionaryElevenLabs,
} from "./_dictionary-elevenlabs.mjs";

export const defaultCooldownSeconds = 300;

// Audiobook narration lives under this prefix, so it can use its own voice
// without touching the neutral dictionary voice.
export const audiobookFolderPrefix = "skills/listening/audiobooks/";

// One provider per folder. A fallback provider would switch the voice mid-site;
// when the provider is unavailable the caller falls back to the browser voice.
// O dicionário fala com o ElevenLabs; a narração dos livros continua no Gemini.
export const providerOrder = (options = {}) =>
  isAudiobookFolder(options.folder) ? ["gemini"] : ["elevenlabs"];

export const isAudiobookFolder = (folder) =>
  Boolean(folder?.startsWith(audiobookFolderPrefix));

const firstModel = (models) =>
  (models || "")
    .split(",")
    .map((value) => value.trim())
    .filter(Boolean)[0];

/**
 * Modelo fixo do audiobook. A narração não troca de modelo nem de provider:
 * outra voz/modelo quebraria a continuidade do livro, então é melhor falhar do
 * que gerar um trecho com voz diferente.
 *
 * @param {Record<string, string | undefined>} env
 */
export const resolveAudiobookModel = (env) =>
  env?.GEMINI_TTS_AUDIOBOOK_MODEL?.trim() ||
  firstModel(env?.GEMINI_TTS_AUDIOBOOK_MODELS) ||
  firstModel(env?.GEMINI_TTS_MODELS);

/**
 * Modelo fixo do dicionário no ElevenLabs. Trocar de modelo no meio também
 * muda o timbre, então só um modelo é usado.
 *
 * @param {Record<string, string | undefined>} env
 */
export const resolveDictionaryModel = (env) =>
  env?.ELEVENLABS_MODEL_ID?.trim() || defaultElevenLabsModel;


/**
 * Voz e estilo usados na síntese. O dicionário usa a voz do ElevenLabs
 * (`ELEVENLABS_VOICE_ID`); os audiobooks seguem com a voz de narrador do Gemini.
 *
 * @param {Record<string, string | undefined>} env
 * @param {{ folder?: string | null }} [options]
 */
export const resolveTtsVoice = (env, options = {}) => {
  if (!isAudiobookFolder(options.folder)) {
    return {
      // Sem voz configurada a síntese falha e o navegador fala no lugar, o que
      // evita gravar o dicionário inteiro com uma voz escolhida pelo provider.
      voice: env?.ELEVENLABS_VOICE_ID?.trim() || undefined,
      style: undefined,
      language: undefined,
    };
  }

  return {
    voice: env?.GEMINI_TTS_AUDIOBOOK_VOICE?.trim() || defaultAudiobookVoice,
    style: audiobookStyle,
    // Sempre inglês americano, mesmo com texto ambíguo.
    language: audiobookLanguage,
  };
};

// Hash curto e estável (FNV-1a). Entra na chave do cache para que trocar voz,
// estilo ou modelo descarte o áudio sintetizado anterior.
const shortHash = (value) => {
  let hash = 0x811c9dc5;
  for (let index = 0; index < value.length; index += 1) {
    hash ^= value.charCodeAt(index);
    hash = Math.imul(hash, 0x01000193);
  }
  return (hash >>> 0).toString(16).padStart(8, "0");
};

/**
 * @param {Record<string, string | undefined>} env
 * @param {{ folder?: string | null }} [options]
 */
export const ttsVoiceTag = (env, options = {}) => {
  const { voice, style, language } = resolveTtsVoice(env, options);
  const model = isAudiobookFolder(options.folder)
    ? resolveAudiobookModel(env)
    : resolveDictionaryModel(env);

  // O tipo de texto entra na identidade porque muda a estabilidade usada: a
  // mesma string como palavra e como exemplo não soa igual.
  const kind = isAudiobookFolder(options.folder) ? "" : options.kind ?? "word";

  return shortHash(
    `${voice}|${style ?? ""}|${language ?? ""}|${model ?? ""}|${kind}`,
  );
};

/**
 * @param {string} text
 * @param {Record<string, string | undefined>} env
 * @param {{
 *   isCoolingDown?: (provider: string) => boolean | Promise<boolean>;
 *   markCooldown?: (provider: string, seconds: number) => void | Promise<void>;
 * }} [hooks]
 * @param {{ folder?: string | null }} [options]
 */
export async function synthesizeDictionaryTts(text, env, hooks = {}, options = {}) {
  const { voice, style, language } = resolveTtsVoice(env, options);

  // Audiobook: narração sempre pelo Gemini, com voz de narrador e idioma fixo.
  // O cooldown nasce do tráfego do dicionário e não deve bloquear o livro, que
  // só tem essa voz como opção.
  if (isAudiobookFolder(options.folder)) {
    const result = await dictionaryGemini(
      text,
      env.GEMINI_API_KEY,
      resolveAudiobookModel(env),
      voice,
      style,
      language,
    );

    if (result && "audio" in result) return result;
    return null;
  }

  // Dicionário: ElevenLabs, um modelo e uma voz para o site inteiro.
  if (hooks.isCoolingDown && (await hooks.isCoolingDown("elevenlabs"))) {
    return null;
  }

  const result = await dictionaryElevenLabs(
    text,
    env.ELEVENLABS_API_KEY,
    voice,
    resolveDictionaryModel(env),
    env.ELEVENLABS_OUTPUT_FORMAT,
    options.kind ?? "word",
  );

  if (result && "audio" in result) return result;

  if (result && result.cooldown && hooks.markCooldown) {
    await hooks.markCooldown("elevenlabs", result.seconds ?? defaultCooldownSeconds);
  }

  return null;
}
