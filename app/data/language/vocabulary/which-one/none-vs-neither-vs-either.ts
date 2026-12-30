import type { VocabularyTopic } from "./types";
import { bold } from "@/helpers/content";

export const noneVsNeitherVsEither = {
  id: "none-vs-neither-vs-either",
  title: "None vs. Neither vs. Either",
  description: [
    "Entenda a diferença entre ",
    bold("none"),
    ", ",
    bold("neither"),
    " e ",
    bold("either"),
    " e por que “None of my parents can drive” está errado.",
  ],
  introduction: [
    bold("None"),
    " significa “nenhum” ou “nenhuma” e é usado para três ou mais pessoas ou coisas. ",
    bold("Neither"),
    " significa “nem um nem outro” e é usado para exatamente duas pessoas ou coisas. ",
    bold("Either"),
    " significa “qualquer um dos dois” ou “um dos dois”; na negativa, equivale a “nenhum dos dois”.",
  ],
  usages: [
    {
      word: "None",
      meaning:
        "Significa “nenhum” ou “nenhuma”. Usamos none quando o grupo tem três ou mais pessoas ou coisas, ou quando a quantidade não é especificada. Com um grupo de exatamente duas pessoas, como meus pais (my parents), none está errado.",
      pattern: "none of + grupo com três ou mais · none of my friends · none of the answers",
      examples: [
        {
          english: "None of my friends can drive.",
          portuguese: "Nenhum dos meus amigos sabe dirigir.",
        },
        {
          english: "None of the answers is correct.",
          portuguese: "Nenhuma das respostas está correta.",
        },
      ],
    },
    {
      word: "Neither",
      meaning:
        "Significa “nem um nem outro” e é usado para exatamente duas pessoas ou coisas. Em “Neither of my parents can drive”, o grupo tem duas pessoas (my parents), por isso o correto é neither, e não none.",
      pattern:
        "neither of + grupo com duas pessoas ou coisas · neither of my parents · neither of the two options",
      examples: [
        {
          english: "Neither of my parents can drive.",
          portuguese: "Nenhum dos meus pais sabe dirigir.",
        },
        {
          english: "Neither of the two answers is correct.",
          portuguese: "Nenhuma das duas respostas está correta.",
        },
      ],
    },
    {
      word: "Either",
      meaning:
        "Significa “qualquer um dos dois” ou “um ou outro” em frases afirmativas. Na negativa, either também pode significar “nenhum dos dois”: I don’t like either of them é o mesmo que I like neither of them.",
      pattern: "either of + grupo com duas pessoas ou coisas · either of my parents · not ... either",
      examples: [
        {
          english: "Either of my parents can drive.",
          portuguese: "Qualquer um dos meus pais sabe dirigir.",
        },
        {
          english: "I don’t want either of these two shirts.",
          portuguese: "Não quero nenhuma dessas duas camisas.",
        },
      ],
    },
  ],
  quickRule:
    "Com duas pessoas ou coisas, use neither para dizer “nenhum dos dois” e either para dizer “qualquer um dos dois” ou, na negativa, “nenhum dos dois”. Use none apenas para três ou mais. Por isso diga “Neither of my parents can drive”, e não “None of my parents can drive”.",
  practice: [
    { question: "___ of my parents can drive.", choices: ["None", "Neither"], answer: "Neither" },
    { question: "___ of the three students was late.", choices: ["Neither", "None"], answer: "None" },
    { question: "___ of my two sisters lives in Rio.", choices: ["None", "Neither"], answer: "Neither" },
    { question: "You can choose ___ of the two colors.", choices: ["either", "neither"], answer: "either" },
    { question: "I don’t want ___ of the two shirts.", choices: ["either", "none"], answer: "either" },
    { question: "___ of my five friends can swim.", choices: ["Neither", "None"], answer: "None" },
  ],
} as const satisfies VocabularyTopic;
