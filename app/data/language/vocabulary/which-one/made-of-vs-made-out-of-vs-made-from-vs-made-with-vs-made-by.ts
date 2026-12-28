import type { VocabularyTopic } from "./types";
import { bold } from "@/helpers/content";

export const madeOfVsMadeOutOfVsMadeFromVsMadeWithVsMadeBy = {
  id: "made-of-vs-made-out-of-vs-made-from-vs-made-with-vs-made-by",
  title:
    "Made of vs. Made out of vs. Made from vs. Made with vs. Made by",
  description: [
    "Aprenda quando usar ",
    bold("made of"),
    ", ",
    bold("made out of"),
    ", ",
    bold("made from"),
    ", ",
    bold("made with"),
    " e ",
    bold("made by"),
    ".",
  ],
  introduction: [
    bold("Made of"),
    " e ",
    bold("made out of"),
    " falam do material de que algo é feito; ",
    bold("made from"),
    " indica uma matéria-prima transformada; ",
    bold("made with"),
    " destaca um ingrediente ou componente; e ",
    bold("made by"),
    " diz quem fez ou produziu.",
  ],
  usages: [
    {
      word: "Made of",
      meaning:
        "Usado quando algo é feito de um material que faz parte do objeto e normalmente continua reconhecível, como madeira, metal, vidro, algodão ou plástico.",
      pattern: "made of + material · be made of",
      examples: [
        {
          english: "The table is made of solid oak.",
          portuguese: "A mesa é feita de carvalho maciço.",
        },
        {
          english: "She wore a simple dress made of cotton.",
          portuguese: "Ela usava um vestido simples feito de algodão.",
        },
      ],
    },
    {
      word: "Made out of",
      meaning:
        "Também indica o material de que algo é feito, mas costuma dar mais destaque ao reaproveitamento ou à transformação desse material. Em muitos casos, é equivalente a made of.",
      pattern: "made out of + material · be made out of",
      examples: [
        {
          english: "The bag is made out of old jeans.",
          portuguese: "A bolsa é feita de calça jeans velha.",
        },
        {
          english: "The sculpture is made out of recycled metal.",
          portuguese: "A escultura é feita de metal reciclado.",
        },
      ],
    },
    {
      word: "Made from",
      meaning:
        "Usado quando a matéria-prima passa por um processo de transformação e já não é reconhecível no produto final. É comum com alimentos e materiais produzidos industrialmente.",
      pattern: "made from + matéria-prima",
      examples: [
        {
          english: "Paper is made from wood.",
          portuguese: "O papel é feito de madeira.",
        },
        {
          english: "Cheese is made from milk.",
          portuguese: "O queijo é feito de leite.",
        },
        {
          english: "Glass is made from sand.",
          portuguese: "O vidro é feito de areia.",
        },
      ],
    },
    {
      word: "Made with",
      meaning:
        "Indica um ingrediente, componente ou recurso usado na produção. Não significa que esse seja o único material nem que ele tenha sido transformado; muitas vezes apenas acrescenta um detalhe sobre como algo foi feito.",
      pattern: "made with + ingrediente / componente",
      examples: [
        {
          english: "This cake is made with eggs and butter.",
          portuguese: "Este bolo é feito com ovos e manteiga.",
        },
        {
          english: "The soup is made with fresh vegetables.",
          portuguese: "A sopa é feita com legumes frescos.",
        },
      ],
    },
    {
      word: "Made by",
      meaning:
        "Usado para dizer quem fez ou produziu algo: uma pessoa, uma empresa, um artista ou um processo.",
      pattern: "made by + pessoa / empresa · be made by",
      examples: [
        {
          english: "This dress was made by a local designer.",
          portuguese: "Este vestido foi feito por uma estilista local.",
        },
        {
          english: "The film was made by a small studio.",
          portuguese: "O filme foi produzido por um pequeno estúdio.",
        },
      ],
    },
  ],
  quickRule:
    "Made of e made out of destacam o material (made out of costuma enfatizar reaproveitamento ou transformação). Made from indica a matéria-prima transformada; made with, um ingrediente ou componente; made by, quem fez.",
  practice: [
    {
      question: "This table is made ___ solid oak.",
      choices: ["of", "by", "with"],
      answer: "of",
    },
    {
      question: "The bag is made ___ old jeans.",
      choices: ["out of", "by", "with"],
      answer: "out of",
    },
    {
      question: "Paper is made ___ wood.",
      choices: ["from", "by", "with"],
      answer: "from",
    },
    {
      question: "This cake is made ___ eggs and butter.",
      choices: ["with", "by", "from"],
      answer: "with",
    },
    {
      question: "The film was made ___ a small studio.",
      choices: ["by", "of", "from"],
      answer: "by",
    },
  ],
} as const satisfies VocabularyTopic;
