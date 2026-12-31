import type { GrammarTopicId } from "./registry";

export type GrammarSection = {
  slug: string;
  title: string;
  description: string;
  topics: readonly GrammarTopicId[];
};

export const grammarSections: readonly GrammarSection[] = [
  {
    slug: "word-formation",
    title: "Formação de palavras",
    description:
      "Prefixos, sufixos e plurais para ampliar o vocabulário com segurança.",
    topics: ["prefixes-suffixes", "latin-plurals"],
  },
  {
    slug: "verb-tenses",
    title: "Verb Tenses",
    description:
      "Todos os tempos verbais, do simple present ao past perfect progressive.",
    topics: [
      "simple-present",
      "future-forms",
      "present-continuous",
      "stative-dynamic-verbs",
      "present-perfect",
      "present-perfect-progressive",
      "past-perfect",
      "past-perfect-progressive",
      "simple-past",
      "verb-be-present-past",
    ],
  },
  {
    slug: "grammar-structures",
    title: "Grammar Structures",
    description:
      "Estruturas essenciais: pronomes, comparativos, condicionais, modais e mais.",
    topics: [
      "relative-pronouns",
      "comparatives",
      "superlatives",
      "so-too",
      "there-is-there-are",
      "who-and-what-questions",
      "conditionals",
      "modal-verbs",
      "prepositions",
      "to-vs-for",
      "collocations",
      "punctuation",
      "passive-voice",
      "reported-speech",
    ],
  },
];

export const grammarSectionsBySlug = Object.fromEntries(
  grammarSections.map((section) => [section.slug, section]),
) as Record<string, GrammarSection>;

export function findGrammarSection(topicId: string) {
  return grammarSections.find((section) =>
    section.topics.includes(topicId as GrammarTopicId),
  );
}
