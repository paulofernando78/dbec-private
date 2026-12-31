import type { AudiobookLinkingSound } from "./index";
import { underline, type RichContent } from "@/helpers/content";

/**
 * Marcação pronta dos linking sounds usados nos audiobooks. A chave é o texto
 * plano que aparece no conteúdo; o valor é o mesmo texto com a parte ligada
 * sublinhada por `underline(...)`.
 *
 * O `createSentenceTracks` aplica isso automaticamente: basta escrever
 *
 *   segments: [{ text: "get a" }]
 *   linkingSounds: ["for a"],
 *
 * e o texto vira `["ge", underline("t a")]` / `["fo", underline("r a")]`. Os
 * helpers abaixo também podem ser chamados diretamente quando forem usados
 * fora do player de frases.
 *
 * Se o termo ainda não existir no catálogo, o texto plano é devolvido como
 * fallback, sem quebrar o audiobook.
 */
const linkingSoundMarkup: Record<string, RichContent> = {
  // Trechos já usados em audiobooks
  "for a": ["fo", underline("r a")],
  "for an": ["fo", underline("r an")],
  "for it": ["fo", underline("r i"), "t"],
  "get a": ["ge", underline("t a")],
  "get at": ["ge", underline("t a"), "t"],
  "get it": ["ge", underline("t i"), "t"],
  "get up": ["ge", underline("t u"), "p"],
  "get out": ["ge", underline("t o"), "ut"],
  "got a": ["go", underline("t a")],
  "got it": ["go", underline("t i"), "t"],
  "got up": ["go", underline("t u"), "p"],
  "stops at": ["stop", underline("s a"), "t"],
  "stop at": ["sto", underline("p a"), "t"],
  "bus station": ["bu", underline("s s"), "tation"],
  "bus stop": ["bu", underline("s s"), "top"],
  "sees a": ["see", underline("s a")],
  "looks at it": ["look", underline("s at i"), "t"],
  "takes it": ["take", underline("s i"), "t"],
  "“When’s our": ["“When’", underline("s o"), "ur"],
  "on(e) o’clock”": ["o", underline("n(e) o"), "’clock”"],

  // Perguntas e contrações comuns
  "don’t you": ["don’", underline("t y"), "ou"],
  "didn’t you": ["didn’", underline("t y"), "ou"],
  "did you": ["di", underline("d y"), "ou"],
  "would you": ["woul", underline("d y"), "ou"],
  "could you": ["coul", underline("d y"), "ou"],
  "should you": ["shoul", underline("d y"), "ou"],
  "won’t you": ["won’", underline("t y"), "ou"],
  "can’t you": ["can’", underline("t y"), "ou"],
  "aren’t you": ["aren’", underline("t y"), "ou"],
  "isn’t it": ["isn’", underline("t i"), "t"],
  "wasn’t it": ["wasn’", underline("t i"), "t"],
  "thank you": ["than", underline("k y"), "ou"],
  "meet you": ["mee", underline("t y"), "ou"],
  "see you": ["se", underline("e y"), "ou"],

  // Artigo + vogal / consoante final + vogal
  "an apple": ["a", underline("n a"), "pple"],
  "an idea": ["a", underline("n i"), "dea"],
  "an orange": ["a", underline("n o"), "range"],
  "a lot of": ["a lo", underline("t o"), "f"],
  "all about": ["al", underline("l a"), "bout"],
  "as a": ["a", underline("s a")],
  "has a": ["ha", underline("s a")],
  "is it": ["i", underline("s i"), "t"],
  "was it": ["wa", underline("s i"), "t"],
  "does it": ["doe", underline("s i"), "t"],
  "this is": ["thi", underline("s i"), "s"],
  "that is": ["tha", underline("t i"), "s"],
  "it is": ["i", underline("t i"), "s"],
  "what is": ["wha", underline("t i"), "s"],
  "good idea": ["goo", underline("d i"), "dea"],
  "far away": ["fa", underline("r a"), "way"],
  "find out": ["fin", underline("d o"), "ut"],
  "find it": ["fin", underline("d i"), "t"],
  "hold on": ["hol", underline("d o"), "n"],
  "stand up": ["stan", underline("d u"), "p"],
  "end up": ["en", underline("d u"), "p"],
  "clean up": ["clea", underline("n u"), "p"],
  "turn around": ["tur", underline("n a"), "round"],
  "turn it off": ["tur", underline("n i"), "t off"],
  "turn it on": ["tur", underline("n i"), "t on"],
  "pick it up": ["pic", underline("k i"), "t up"],
  "check it out": ["chec", underline("k i"), "t out"],
  "put it on": ["pu", underline("t i"), "t on"],
  "make it": ["mak", underline("e i"), "t"],
  "like it": ["lik", underline("e i"), "t"],
  "want it": ["wan", underline("t i"), "t"],
  "need it": ["nee", underline("d i"), "t"],
  "know it": ["kno", underline("w i"), "t"],
  "see it": ["see", underline(" i"), "t"],
  "not a": ["no", underline("t a")],
  "not at all": ["no", underline("t a"), "t all"],
  "out of": ["ou", underline("t o"), "f"],
  "kind of": ["kin", underline("d o"), "f"],
  "one of": ["on", underline("e o"), "f"],
  "some of": ["som", underline("e o"), "f"],
};

const normalizeKey = (text: string) =>
  text
    .trim()
    .toLowerCase()
    .replace(/[’‘]/g, "'")
    .replace(/\s+/g, " ");

const markupByKey = new Map(
  Object.entries(linkingSoundMarkup).map(([text, markup]) => [
    normalizeKey(text),
    markup,
  ]),
);

/** Devolve a marcação com o linking sound sublinhado ou o próprio texto como fallback. */
export const linkingText = (text: string): string | RichContent =>
  markupByKey.get(normalizeKey(text)) ?? text;

/** Monta um `AudiobookLinkingSound` a partir do texto plano. */
export const linkingSound = (text: string): AudiobookLinkingSound => ({
  text: linkingText(text),
});
