import type { LanguageFocusData } from "../../../lesson-step-types";
import { bold } from "@/helpers/content";

export const languageFocus = {
  type: "language-focus",
  slug: "language-focus",
  label: "Language focus",
  supportLanguage: "pt-BR",
  instruction:
    "Report what other people believe, tell stories about unusual claims, and analyze hoaxes and why people create them using passive reporting clauses and adjectives related to truth and fabrication.",
  items: [
    [
      [
        "The footage ",
        bold("is believed to have been manipulated"),
        " before it circulated online.",
      ],
      "Is believed reports a claim without naming who makes it. To have been manipulated places the editing before the moment of reporting, so the sentence describes two events in the right order.",
      "Stress believed and manipulated, and keep to have been weak and quick.",
      "subject + is believed/said/thought + to have + past participle",
      undefined,
      "Acredita-se que as imagens tenham sido manipuladas antes de circularem on-line.",
      "Passive reporting",
    ],
    [
      [
        "The witness ",
        bold("was alleged to have invented"),
        " key details in order to attract publicity.",
      ],
      "Was alleged to have invented means someone claimed, without proof, that the witness invented the details at an earlier time. In order to introduces the motive the allegation implies.",
      "Stress alleged and publicity, and link witness was alleged.",
      "was alleged to have + past participle · in order to + infinitive",
      undefined,
      "Alegou-se que a testemunha inventou detalhes importantes para atrair publicidade.",
      "Passive reporting",
    ],
    [
      [
        "It ",
        bold("has been suggested that"),
        " the hoax succeeded because it confirmed what people already suspected.",
      ],
      "It has been suggested that introduces an explanation offered by an unnamed source. The present perfect keeps the suggestion current rather than presenting it as settled history.",
      "Stress suggested and suspected, and keep that weak.",
      "It has been suggested/claimed/argued that + clause",
      undefined,
      "Foi sugerido que a farsa funcionou porque confirmou o que as pessoas já suspeitavam.",
      "Impersonal reporting",
    ],
    [
      [
        "The claim is ",
        bold("widely regarded as fabricated"),
        ", although its cultural influence has proved remarkably ",
        bold("durable"),
        ".",
      ],
      "Widely regarded as fabricated means most informed observers consider it invented. Durable here means lasting far longer than the claim deserved to.",
      "Stress widely and durable, and pause before although.",
      "be widely regarded as + adjective · prove + adjective · although + clause",
      undefined,
      "A alegação é amplamente considerada fabricada, embora sua influência cultural tenha se mostrado notavelmente duradoura.",
      "Adjectives of truth and fabrication",
    ],
    [
      [
        "The allegation turned out to be ",
        bold("unfounded"),
        ", yet it was repeated as though it were ",
        bold("credible"),
        ".",
      ],
      "Unfounded means without any evidence behind it. As though it were credible presents a belief the speaker does not share, which is why were appears instead of was.",
      "Stress unfounded and credible, and use a lower, flatter tone on as though.",
      "turn out to be + adjective · as though + past subjunctive · credible/unfounded",
      undefined,
      "A acusação revelou-se infundada, mas foi repetida como se fosse crível.",
      "Adjectives of truth and fabrication",
    ],
    [
      [
        "Nothing in her account has been ",
        bold("corroborated"),
        ", so the story remains ",
        bold("unsubstantiated"),
        ".",
      ],
      "Corroborate means support a statement with independent evidence. Unsubstantiated means no evidence has been produced for it, which is a weaker judgement than fabricated.",
      "Stress corroborated and unsubstantiated, and pause after so.",
      "be corroborated (by + evidence) · remain + adjective · unsubstantiated/unfounded/fabricated",
      undefined,
      "Nada no relato dela foi corroborado, então a história continua sem comprovação.",
      "Adjectives of truth and fabrication",
    ],
  ],
} satisfies LanguageFocusData;
