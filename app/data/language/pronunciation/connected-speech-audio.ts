import {
  connectedSpeechFolder,
  ttsAudioName,
} from "@/utils/tts-audio-url";

const variantFiles: Readonly<Record<string, readonly string[]>> = {
  a: ["accept-it-1", "accept-it-2"],
  d: ["don-t-you-2"],
  f: ["for-it-1", "for-it-2"],
  g: ["get-it-1", "get-it-2", "get-out-1", "get-out-2"],
  l: ["look-at-it-1", "look-at-it-2", "looks-at-it-1", "looks-at-it-2"],
  s: ["stop-at-1", "stop-at-2", "stops-at-1", "stops-at-2"],
  t: ["take-it-1", "take-it-2", "takes-it-1", "takes-it-2"],
};

const variantNumber = (file: string, name: string) =>
  Number(file.slice(name.length + 1));

/**
 * URLs dos MP3 de uma fala conectada: uma por versão gravada, na ordem
 * `{nome}-1`, `{nome}-2`; sem versão numerada, devolve `{nome}.mp3`.
 */
export const connectedSpeechAudioUrls = (text: string): readonly string[] => {
  if (!text.trim()) return [];

  const name = ttsAudioName(text);
  const letter = name.charAt(0) || "a";
  const files = (variantFiles[letter] ?? [])
    .filter(
      (file) =>
        file.startsWith(`${name}-`) &&
        /^\d+$/.test(file.slice(name.length + 1)),
    )
    .sort(
      (first, second) =>
        variantNumber(first, name) - variantNumber(second, name),
    );

  return (files.length > 0 ? files : [name]).map(
    (file) => `/media/${connectedSpeechFolder}/${letter}/${file}.mp3`,
  );
};
