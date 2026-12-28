import type { VocabularyTopic } from "./types";
import { bold } from "@/helpers/content";

export const scaredVsAfraidOf = {
  id: "scared-vs-afraid-of",
  title: "Scared vs. Afraid of",
  description: [
    "Entenda a diferença entre ",
    bold("scared"),
    " e ",
    bold("afraid of"),
    " para falar de medo em inglês.",
  ],
  introduction: [
    bold("Scared"),
    " e ",
    bold("afraid of"),
    " expressam medo, mas têm padrões e registros diferentes. ",
    bold("Scared"),
    " é mais comum na conversa do dia a dia; ",
    bold("afraid of"),
    " é mais geral e também aparece em contextos mais formais.",
  ],
  usages: [
    {
      word: "Scared",
      meaning:
        "Adjetivo usado para dizer que alguém está com medo ou assustado. É informal e muito comum na fala. Pode vir com of, mas sem of também funciona.",
      pattern: "be scared · be scared of + substantivo / -ing · get scared",
      examples: [
        {
          english: "I’m scared of spiders.",
          portuguese: "Eu tenho medo de aranhas.",
        },
        {
          english: "She got scared during the storm.",
          portuguese: "Ela ficou assustada durante a tempestade.",
        },
        {
          english: "He’s scared of flying.",
          portuguese: "Ele tem medo de voar.",
        },
      ],
    },
    {
      word: "Afraid of",
      meaning:
        "Também significa ter medo de algo ou alguém. Costuma ser mais neutro ou formal que scared. Além de be afraid of, usamos be afraid to + verbo e be afraid that + oração.",
      pattern: "be afraid of + substantivo / -ing · be afraid to + verbo · be afraid that + oração",
      examples: [
        {
          english: "Many people are afraid of public speaking.",
          portuguese: "Muitas pessoas têm medo de falar em público.",
        },
        {
          english: "I’m afraid to tell him the truth.",
          portuguese: "Tenho medo de contar a verdade a ele.",
        },
        {
          english: "She’s afraid that she will fail the test.",
          portuguese: "Ela tem medo de não passar na prova.",
        },
      ],
    },
  ],
  quickRule:
    "Use scared of no dia a dia e afraid of em contextos mais gerais ou formais. Com verbo no infinitivo, use afraid to; com uma oração, afraid that.",
  practice: [
    {
      question: "My little brother is ___ of the dark.",
      choices: ["scared", "afraid to"],
      answer: "scared",
    },
    {
      question: "She is afraid ___ dogs.",
      choices: ["of", "to"],
      answer: "of",
    },
    {
      question: "He was too ___ to ask a question.",
      choices: ["afraid", "scared of"],
      answer: "afraid",
    },
    {
      question: "I’m ___ that I won’t finish on time.",
      choices: ["afraid", "scared of"],
      answer: "afraid",
    },
    {
      question: "Don’t be ___ of making mistakes.",
      choices: ["afraid", "scared to"],
      answer: "afraid",
    },
  ],
} as const satisfies VocabularyTopic;
