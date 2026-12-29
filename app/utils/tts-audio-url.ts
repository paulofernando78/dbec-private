export const maxTtsTextLength = 2000;
// A versão faz parte da URL: suba o número quando a voz ou o formato do áudio mudar, para navegadores e CDN descartarem o áudio sintetizado anterior.
// v12: dicionário passou a ser sintetizado pelo ElevenLabs (substituído na v15 pelo Fish Audio).
// v13: Everyday Activities passaram a usar a voz Chris (não mais os MP3 antigos).
// v14: força regeneração dos MP3 de Everyday Activities gravados antes da troca.
// v15: dicionário e chunks passaram a ser sintetizados pelo Fish Audio.
export const ttsAudioVersion = 15;

export type TtsAudioOptions = {
  /** Pasta de destino no R2, espelhando a navegação do site. */
  folder?: string;
  /** Nome do arquivo; quando ausente, vem do texto falado. */
  name?: string;
  /**
   * Tipo de texto falado. Palavra isolada e frase de exemplo usam
   * estabilidades diferentes, então a distinção vai na URL.
   */
  kind?: "word" | "example";
  /**
   * Palavra isolada: procura primeiro o MP3 do dicionário
   * (`dictionary/{letra}/{nome}`); se não existir, o áudio é sintetizado e
   * gravado nessa mesma pasta do dicionário. Frases ficam em
   * `dictionary/chunks/{letra}`.
   */
  reuseDictionary?: boolean;
  /**
   * Texto que vem depois do trecho, usado como contexto (ex.: em “get a”
   * seguido de “taxi”, o “a” vira artigo /ə/ em vez de letra).
   */
  nextText?: string;
  /** Sotaque da pronúncia; `uk` usa a voz britânica do dicionário. */
  accent?: "uk";
};

// Hash curto e estável (FNV-1a). Serve só para invalidar cache quando o texto muda, não para segurança.
const shortHash = (value: string) => {
  let hash = 0x811c9dc5;
  for (let index = 0; index < value.length; index += 1) {
    hash ^= value.charCodeAt(index);
    hash = Math.imul(hash, 0x01000193);
  }
  return (hash >>> 0).toString(16).padStart(8, "0");
};

const slug = (value: string) =>
  value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

// Server TTS is synthesized only for the dictionary. Everyday Activities use
// curated MP3s served straight from /media, so they never call this endpoint.
export const dictionaryTtsFolderPrefix = "dictionary/";

export const isServerTtsFolder = (folder?: string) =>
  Boolean(
    folder &&
    (folder === "dictionary" || folder.startsWith(dictionaryTtsFolderPrefix)),
  );

/** Hash curto do texto falado; é o `h` da URL e a metadata gravada no R2. */
export const ttsTextHash = (text: string) => shortHash(text.trim());

const maxNameLength = 48;

/** Nome legível a partir do texto; só ganha hash quando precisa ser cortado. */
export const ttsAudioName = (text: string) => {
  const words = slug(text).split("-").filter(Boolean);
  const picked: string[] = [];
  let length = 0;

  for (const word of words) {
    if (length + word.length + 1 > maxNameLength) break;
    picked.push(word);
    length += word.length + 1;
  }

  const base = picked.join("-") || `audio-${shortHash(text)}`;
  return words.length > picked.length ? `${base}-${shortHash(text)}` : base;
};

/** Audio compartilhado de uma palavra do dicionário. */
export const dictionaryTtsFolder = (word: string) =>
  `dictionary/${slug(word).charAt(0) || "a"}`;

/**
 * Audio compartilhado de um trecho de texto dos audiobooks. Fica na coleção do
 * dicionário porque é a mesma voz e a mesma síntese: dois livros com o mesmo
 * trecho (“are going to”) reaproveitam o mesmo MP3.
 */
export const chunkTtsFolder = (text: string) =>
  `dictionary/chunks/${slug(text).charAt(0) || "a"}`;

/** Palavra isolada e frase usam arquivos e identidades de cache separados. */
export const chunkTtsKind = (text: string): "word" | "example" =>
  /\s/.test(text.trim()) ? "example" : "word";

export const ttsAudioUrl = (text: string, options: TtsAudioOptions = {}) => {
  const value = text.trim();

  // The server synthesizes only dictionary text, and only up to
  // maxTtsTextLength. Anything else is spoken by the browser voice.
  if (
    !value ||
    value.length > maxTtsTextLength ||
    !isServerTtsFolder(options.folder)
  ) {
    return "";
  }

  const params = new URLSearchParams({
    v: String(ttsAudioVersion),
    text: value,
    h: ttsTextHash(value),
  });

  if (options.folder) params.set("folder", options.folder);
  if (options.name) params.set("name", options.name);
  if (options.reuseDictionary) params.set("reuse", "dictionary");
  if (options.nextText) params.set("next", options.nextText);
  if (options.accent) params.set("accent", options.accent);
  params.set("kind", options.kind ?? "word");

  return `/api/dictionary-tts.wav?${params.toString()}`;
};
