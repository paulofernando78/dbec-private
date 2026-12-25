// Uma única voz e um único modelo para todo o dicionário: voz trocada no meio
// faria a mesma palavra soar diferente em páginas diferentes.
export const defaultModel = "eleven_multilingual_v2";

// 64 kbps em 44,1 kHz é suficiente para fala curta e mantém o arquivo pequeno.
export const defaultOutputFormat = "mp3_44100_64";

const endpoint = "https://api.elevenlabs.io/v1/text-to-speech";

// A estabilidade é escolhida pelo tipo de texto falado: uma palavra isolada não
// tem prosódia própria, então estabilidade alta evita ênfase inventada; uma
// frase de exemplo soa natural quando o modelo tem mais liberdade.
export const wordStability = 0.6;
export const exampleStability = 0.4;

/**
 * @param {"word" | "example"} kind
 */
export const stabilityFor = (kind) =>
  kind === "example" ? exampleStability : wordStability;

/**
 * Síntese do dicionário e dos audiobooks no ElevenLabs.
 *
 * Diferente do Gemini, o ElevenLabs devolve MP3 pronto: nenhuma conversão de
 * WAV é necessária, e o Worker grava o arquivo como veio.
 *
 * @param {string} input
 * @param {string | undefined} apiKey
 * @param {string | undefined} voiceId
 * @param {string | undefined} model
 * @param {string | undefined} outputFormat
 * @param {"word" | "example"} kind
 * @param {string | null | undefined} [nextText]
 * @param {number | null | undefined} [speed]
 */
export async function dictionaryElevenLabs(
  input,
  apiKey,
  voiceId,
  model = defaultModel,
  outputFormat = defaultOutputFormat,
  kind = "word",
  nextText = null,
  speed = null,
) {
  if (!apiKey) return null;

  const id = voiceId?.trim();
  if (!id) {
    // Sem voice id configurado não existe voz oficial: falhar aqui é melhor do
    // que deixar o ElevenLabs escolher uma voz padrão e misturar timbres.
    console.warn("ElevenLabs TTS requires a configured voice id");
    return null;
  }

  const url = `${endpoint}/${encodeURIComponent(id)}?output_format=${
    outputFormat?.trim() || defaultOutputFormat
  }`;
  const normalizedSpeed =
    typeof speed === "number" && Number.isFinite(speed)
      ? Math.min(1.2, Math.max(0.7, speed))
      : null;

  let response;
  try {
    response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "audio/mpeg",
        "xi-api-key": apiKey,
      },
      body: JSON.stringify({
        text: input,
        model_id: model?.trim() || defaultModel,
        // O Flash não normaliza números por padrão ("3 p.m." viraria leitura
        // literal); no dicionário há exemplos com números, então força ligado.
        ...(String(model ?? "").startsWith("eleven_flash")
          ? { apply_text_normalization: "on" }
          : {}),
        ...(nextText ? { next_text: nextText } : {}),
        voice_settings: {
          stability: stabilityFor(kind),
          similarity_boost: 0.75,
          style: 0,
          use_speaker_boost: true,
          ...(normalizedSpeed && normalizedSpeed !== 1
            ? { speed: normalizedSpeed }
            : {}),
        },
      }),
      signal: AbortSignal.timeout(30_000),
    });
  } catch (error) {
    console.warn("ElevenLabs TTS request failed", error);
    return { cooldown: true, seconds: 300 };
  }

  if (!response.ok) {
    const detail = await response
      .json()
      .then((value) => value?.detail ?? null)
      .catch(() => null);
    const message =
      typeof detail === "string"
        ? detail
        : detail?.message || detail?.code || response.statusText;

    console.warn("ElevenLabs TTS error", response.status, message);

    // Cota estourada e limite de requisições voltam como 401/429: sem cooldown
    // todo clique no play tentaria de novo e gastaria o restante da cota.
    if (
      response.status === 429 ||
      response.status >= 500 ||
      /quota/i.test(String(message))
    ) {
      const retryAfter = Number(response.headers.get("retry-after"));
      return {
        cooldown: true,
        seconds: Number.isFinite(retryAfter) && retryAfter > 0 ? retryAfter : 300,
      };
    }

    return null;
  }

  const audio = new Uint8Array(await response.arrayBuffer());
  if (!audio.byteLength) return { cooldown: true, seconds: 300 };

  return {
    audio,
    contentType: response.headers.get("content-type") || "audio/mpeg",
    provider: "elevenlabs",
    model: model?.trim() || defaultModel,
  };
}
