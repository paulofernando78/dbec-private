export type PronunciationSectionLink = {
  slug: string;
  title: string;
  description: string;
};

export const pronunciationSectionLinks: readonly PronunciationSectionLink[] = [
  {
    slug: "phonetics",
    title: "Phonetics",
    description: "Learn English vowel and consonant sounds",
  },
  {
    slug: "word-stress",
    title: "Word Stress",
    description: "Hear how stress changes between nouns and verbs",
  },
  {
    slug: "connected-speech",
    title: "Connected Speech",
    description: "Understand how native speakers connect words",
  },
  {
    slug: "accents",
    title: "Accents",
    description: "Compare common American and British pronunciation differences",
  },
  {
    slug: "sites",
    title: "Sites",
    description: "Useful websites for listening to and practicing pronunciation",
  },
];
