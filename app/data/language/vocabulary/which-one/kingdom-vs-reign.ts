import type { VocabularyTopic } from "./types";
import { bold } from "@/helpers/content";

export const kingdomVsReign = {
  id: "kingdom-vs-reign",
  title: "Kingdom vs. Reign",
  description: ["Aprenda a distinguir ", bold("kingdom"), " de ", bold("reign"), "."],
  introduction: [
    bold("Kingdom"),
    " é o território governado por um rei ou uma rainha. ",
    bold("Reign"),
    " é o tempo em que ele ou ela governa — e também o verbo “reinar”.",
  ],
  usages: [
    {
      word: "Kingdom",
      meaning:
        "Substantivo: o país, o território ou o povo governado por um rei ou uma rainha. Em sentido figurado, é um domínio, uma área de domínio.",
      pattern: "the kingdom of … · rule a kingdom · the animal kingdom",
      examples: [
        {
          english: "The kingdom of Daventry has three treasures.",
          portuguese: "O reino de Daventry tem três tesouros.",
        },
        {
          english: "The queen ruled her kingdom for forty years.",
          portuguese: "A rainha governou o reino por quarenta anos.",
        },
        {
          english: "Lions are at the top of the animal kingdom.",
          portuguese: "Os leões estão no topo do reino animal.",
        },
      ],
    },
    {
      word: "Reign",
      meaning:
        "Substantivo: o período em que um rei ou uma rainha governa. Verbo: reinar, governar como monarca. Nunca é o território.",
      pattern: "during the reign of … · a long reign · reign over + lugar",
      examples: [
        {
          english: "The castle was built during the reign of King Edward.",
          portuguese: "O castelo foi construído durante o reinado do rei Edward.",
        },
        {
          english: "Her reign lasted thirty years.",
          portuguese: "O reinado dela durou trinta anos.",
        },
        {
          english: "The queen reigned over a peaceful kingdom.",
          portuguese: "A rainha reinou sobre um reino pacífico.",
        },
      ],
    },
  ],
  quickRule:
    "Kingdom é o lugar: the kingdom of Daventry. Reign é o tempo (ou o verbo): during the reign of King Edward, the queen reigned for thirty years.",
  practice: [
    { question: "The king ruled his ___ for forty years.", choices: ["kingdom", "reign"], answer: "kingdom" },
    { question: "The castle was built during the ___ of King Edward.", choices: ["kingdom", "reign"], answer: "reign" },
    { question: "Her ___ lasted thirty years.", choices: ["kingdom", "reign"], answer: "reign" },
    { question: "The lion is at the top of the animal ___.", choices: ["kingdom", "reign"], answer: "kingdom" },
  ],
} as const satisfies VocabularyTopic;
