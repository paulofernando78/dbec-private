// Uma única voz e um único modelo para todo o dicionário: voz trocada no meio
// faria a mesma palavra soar diferente em páginas diferentes.
export const defaultModel = "s3-pro-free";

// 64 kbps em 44,1 kHz é suficiente para fala curta e mantém o arquivo pequeno.
export const defaultMp3Bitrate = 64;

const endpoint = "https://api.fish.audio/v1/tts";

// Modelos gratuitos aceitam só a velocidade e o volume padrão (1.0 e 0).
export const isFixedProsodyModel = (model) =>
  String(model ?? "").endsWith("-free");

/**
 * Síntese do dicionário e dos audiobooks no Fish Audio.
 *
 * O Fish Audio devolve MP3 pronto: nenhuma conversão de WAV é necessária, e o
 * Worker grava o arquivo como veio.
 *
 * @param {string} input
 * @param {string | undefined} apiKey
 * @param {string | undefined} voiceId
 * @param {string | undefined} model
 * @param {"word" | "example"} kind
 * @param {number | null | undefined} [speed]
 * @param {string | undefined} [language]
 */
export async function dictionaryFishAudio(
  input,
  apiKey,
  voiceId,
  model = defaultModel,
  kind = "word",
  speed = null,
  language = "en",
) {
  if (!apiKey) return null;

  const id = voiceId?.trim();
  if (!id) {
    // Sem voice id configurado não existe voz oficial: falhar aqui é melhor do
    // que deixar o Fish Audio escolher uma voz padrão e misturar timbres.
    console.warn("Fish Audio TTS requires a configured reference id");
    return null;
  }

  const resolvedModel = model?.trim() || defaultModel;
  const normalizedSpeed =
    typeof speed === "number" && Number.isFinite(speed)
      ? Math.min(2.0, Math.max(0.5, speed))
      : null;
  const prosody =
    !isFixedProsodyModel(resolvedModel) &&
    normalizedSpeed &&
    normalizedSpeed !== 1
      ? { speed: normalizedSpeed }
      : undefined;

  let response;
  try {
    response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "audio/mpeg",
        Authorization: `Bearer ${apiKey}`,
        model: resolvedModel,
      },
      body: JSON.stringify({
        text: input,
        reference_id: id,
        format: "mp3",
        mp3_bitrate: defaultMp3Bitrate,
        sample_rate: 44100,
        normalize: true,
        ...(language ? { language } : {}),
        ...(prosody ? { prosody } : {}),
      }),
      signal: AbortSignal.timeout(60_000),
    });
  } catch (error) {
    console.warn("Fish Audio TTS request failed", error);
    return { cooldown: true, seconds: 300 };
  }

  if (!response.ok) {
    const detail = await response
      .json()
      .then((value) => value?.message ?? value?.error ?? null)
      .catch(() => null);
    const message =
      typeof detail === "string"
        ? detail
        : detail?.message || detail?.code || response.statusText;

    console.warn("Fish Audio TTS error", response.status, message);

    // Limite de concorrência, saldo/cota e falhas do servidor voltam como
    // 401/402/429: sem cooldown todo clique no play tentaria de novo.
    if (
      response.status === 401 ||
      response.status === 402 ||
      response.status === 429 ||
      response.status >= 500 ||
      /quota|balance|credit|limit/i.test(String(message))
    ) {
      const retryAfter = Number(response.headers.get("retry-after"));
      return {
        cooldown: true,
        seconds:
          Number.isFinite(retryAfter) && retryAfter > 0 ? retryAfter : 300,
      };
    }

    return null;
  }

  const audio = new Uint8Array(await response.arrayBuffer());
  if (!audio.byteLength) return { cooldown: true, seconds: 300 };

  return {
    audio,
    contentType: response.headers.get("content-type") || "audio/mpeg",
    provider: "fish",
    model: resolvedModel,
  };
}
