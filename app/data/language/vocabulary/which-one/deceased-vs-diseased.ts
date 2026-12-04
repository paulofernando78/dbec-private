import type { VocabularyTopic } from "./types";
import { bold } from "@/helpers/content";

export const deceasedVsDiseased = {
  id: "deceased-vs-diseased",
  title: "Deceased vs. Diseased",
  description: ["Distinga ", bold("deceased"), " de ", bold("diseased"), "."],
  introduction: [
    bold("Deceased"),
    " e ",
    bold("diseased"),
    " aparecem nos mesmos contextos — saúde, hospital, notícias — mas um fala de quem já morreu e o outro de quem está doente.",
  ],
  usages: [
    {
      word: "Deceased",
      meaning:
        "É um adjetivo formal que significa “falecido”, “morto”. Como substantivo, the deceased quer dizer “o falecido” ou “a pessoa que morreu”.",
      pattern: "the deceased · deceased + pessoa (formal)",
      examples: [
        {
          english: "The hospital confirmed that the patient was deceased.",
          portuguese: "O hospital confirmou que o paciente havia falecido.",
        },
        {
          english: "Her deceased father left her the house.",
          portuguese: "O pai falecido dela deixou a casa para ela.",
        },
      ],
    },
    {
      word: "Diseased",
      meaning:
        "É um adjetivo que significa “doente”, “acometido por uma doença”. Descreve pessoas, animais, plantas ou partes do corpo afetadas por uma doença.",
      pattern: "diseased + órgão / planta / animal · seriously diseased",
      examples: [
        {
          english: "The doctors removed the diseased tissue.",
          portuguese: "Os médicos removeram o tecido doente.",
        },
        {
          english: "The diseased plants were taken out of the garden.",
          portuguese: "As plantas doentes foram retiradas do jardim.",
        },
      ],
    },
  ],
  quickRule:
    "Deceased é “morto” e tem o som de /s/ mais o final /st/. Diseased é “doente”, tem um /z/ no meio e termina em /zd/.",
  image: {
    src: "/media/images/language/vocabulary/which-one/deceased-vs-diseased.avif?v=1",
    alt: "À esquerda, uma mulher homenageia o avô falecido; à direita, uma jardineira examina folhas doentes.",
    width: 1080,
    height: 1350,
  },
  practice: [
    {
      question: "The family of the ___ man asked for privacy.",
      choices: ["deceased", "diseased"],
      answer: "deceased",
    },
    {
      question: "The farmer burned the ___ leaves to stop the infection.",
      choices: ["deceased", "diseased"],
      answer: "diseased",
    },
    {
      question: "The ___ was identified by his brother.",
      choices: ["deceased", "diseased"],
      answer: "deceased",
    },
    {
      question: "The scan showed that the lung was seriously ___.",
      choices: ["deceased", "diseased"],
      answer: "diseased",
    },
    {
      question: "She placed flowers on her ___ grandmother’s grave.",
      choices: ["diseased", "deceased"],
      answer: "deceased",
    },
  ],
} as const satisfies VocabularyTopic;
