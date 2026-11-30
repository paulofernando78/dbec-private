import type { VocabularyTopic } from "./types";
import { bold } from "@/helpers/content";

export const assureVsEnsureVsInsure = {
  id: "assure-vs-ensure-vs-insure",
  title: "Assure vs. Ensure vs. Insure",
  description: ["Aprenda quando usar ", bold("assure"), ", ", bold("ensure"), " e ", bold("insure"), "."],
  introduction: [
    "As três palavras falam de segurança, mas mudam conforme o que você quer proteger: a confiança de alguém, a certeza de um resultado ou um bem por meio de seguro.",
  ],
  usages: [
    {
      word: "Assure",
      meaning: "Tranquilizar ou garantir algo a uma pessoa.",
      pattern: "assure + pessoa + (that) + frase",
      examples: [
        { english: "I assure you that the test is fair.", portuguese: "Garanto a você que a prova é justa." },
        { english: "She assured her friend that everything was fine.", portuguese: "Ela tranquilizou a amiga dizendo que estava tudo bem." },
      ],
    },
    {
      word: "Ensure",
      meaning: "Tomar medidas para garantir que algo aconteça.",
      pattern: "ensure + resultado / ensure that + frase",
      examples: [
        { english: "Check the address to ensure the package arrives.", portuguese: "Confira o endereço para garantir que o pacote chegue." },
        { english: "The checklist ensures that nothing is forgotten.", portuguese: "A lista garante que nada seja esquecido." },
      ],
    },
    {
      word: "Insure",
      meaning: "Contratar um seguro para proteger financeiramente algo ou alguém.",
      pattern: "insure + carro / casa / pessoa + against + risco",
      examples: [
        { english: "We insured our car against theft.", portuguese: "Fizemos um seguro para o carro contra roubo." },
        { english: "They insured the house before the trip.", portuguese: "Eles fizeram um seguro para a casa antes da viagem." },
      ],
    },
  ],
  quickRule: "Assure tranquiliza uma pessoa; ensure garante um resultado; insure contrata um seguro.",
  image: {
    src: "/media/images/language/vocabulary/which-one/assure-vs-ensure-vs-insure.avif?v=1",
    alt: "Uma professora tranquiliza uma aluna, uma pessoa confere uma lista para garantir uma entrega e outra faz um seguro para o carro.",
    width: 1080,
    height: 1350,
  },
  practice: [
    { question: "I can ___ you that the information is correct.", choices: ["assure", "ensure", "insure"], answer: "assure" },
    { question: "Please lock the door to ___ the room stays secure.", choices: ["assure", "ensure", "insure"], answer: "ensure" },
    { question: "We need to ___ the new car against damage.", choices: ["assure", "ensure", "insure"], answer: "insure" },
    { question: "The teacher ___ the students that they had enough time.", choices: ["assured", "ensured", "insured"], answer: "assured" },
    { question: "A backup copy will ___ that we do not lose the files.", choices: ["assure", "ensure", "insure"], answer: "ensure" },
  ],
} as const satisfies VocabularyTopic;
