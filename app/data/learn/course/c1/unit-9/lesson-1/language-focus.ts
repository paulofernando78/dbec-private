import type { LanguageFocusData } from "../../../lesson-step-types";
import { bold } from "@/helpers/content";

export const languageFocus = {
  type: "language-focus",
  slug: "language-focus",
  label: "Language focus",
  supportLanguage: "pt-BR",
  instruction:
    "Discuss the roles and physical characteristics of animals, classify different species, and evaluate ethical questions about their use using noun clauses with whoever and whatever and precise animal-related vocabulary.",
  items: [
    [
      [
        bold("Whoever takes responsibility for an animal"),
        " must be prepared to meet its needs throughout its life.",
      ],
      "Whoever means any person who, with no restriction on who that is. The whole clause Whoever takes responsibility for an animal is the subject of must be prepared.",
      "Stress ever in whoever and needs, and pause after the long subject.",
      "whoever + verb + object, + main clause · whoever as subject or object of the clause",
      undefined,
      "Quem quer que assuma a responsabilidade por um animal precisa estar preparado para atender às suas necessidades ao longo de toda a vida.",
      "Noun clauses with whoever",
    ],
    [
      [
        bold("Whatever intelligence we recognize"),
        " in other species should influence how we justify using them.",
      ],
      "Whatever means any amount or kind of intelligence, however much we recognize. The clause is the subject of should influence.",
      "Stress whatever and justify, keep we weak, and link intelligence in.",
      "whatever + noun + subject + verb, + main clause · whatever as determiner",
      undefined,
      "Qualquer inteligência que reconheçamos em outras espécies deve influenciar como justificamos o uso que fazemos delas.",
      "Noun clauses with whatever",
    ],
    [
      [
        "Animals ",
        bold("classified as pests"),
        " may nevertheless play an ",
        bold("indispensable"),
        " role in an ecosystem.",
      ],
      "A pest is an animal considered harmful to people, crops, or property. Indispensable means impossible to do without.",
      "Stress pests, nevertheless, and indispensable /ˌɪndɪˈspensəbl/.",
      "classify something as + noun · may nevertheless + base verb · play a role in + noun",
      undefined,
      "Animais classificados como pragas podem, ainda assim, desempenhar um papel indispensável em um ecossistema.",
      "Classifying animals",
    ],
    [
      [
        "Ethical conservation requires ",
        bold("balancing individual welfare against"),
        " the survival of entire populations.",
      ],
      "Welfare is the health and wellbeing of an individual animal. Balance X against Y means weigh two interests that may conflict.",
      "Stress ethical, welfare, and populations, and pause before against.",
      "require + gerund · balance + noun + against + noun · individual welfare vs population survival",
      undefined,
      "A conservação ética exige equilibrar o bem-estar individual com a sobrevivência de populações inteiras.",
      "Ethics and conservation",
    ],
    [
      [
        "The species is distinguished by its ",
        bold("prehensile tail"),
        ", ",
        bold("nocturnal habits"),
        ", and remarkably acute hearing.",
      ],
      "Prehensile describes a tail able to grip. Nocturnal means active at night. Acute hearing means very sensitive hearing.",
      "Stress prehensile /prɪˈhensaɪl/, nocturnal, and acute.",
      "be distinguished by + noun · a prehensile tail · nocturnal habits · acute hearing or smell",
      undefined,
      "A espécie se distingue pela cauda preênsil, pelos hábitos noturnos e pela audição excepcionalmente aguçada.",
      "Describing animals",
    ],
    [
      [
        "Captive breeding can rescue a species from extinction, ",
        bold("provided the animals retain"),
        " the behaviours they will need in the wild.",
      ],
      "Captive breeding means breeding animals in controlled conditions such as a zoo. Provided introduces the condition that must be met.",
      "Stress captive, extinction, and retain, and pause after extinction.",
      "captive breeding · rescue something from + noun · provided (that) + clause",
      undefined,
      "A reprodução em cativeiro pode salvar uma espécie da extinção, desde que os animais mantenham os comportamentos de que precisarão na natureza.",
      "Conservation practice",
    ],
  ],
} satisfies LanguageFocusData;
