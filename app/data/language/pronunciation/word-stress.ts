export type WordStressForm = {
  syllables: [string, string];
  stressedSyllable: 0 | 1;
  role: string;
  meaning: string;
  example: string;
  translation: string;
};

export type WordStressPair = {
  word: string;
  image: string;
  noun: WordStressForm;
  verb: WordStressForm;
};

export const wordStressPairs: WordStressPair[] = [
  {
    word: "produce",
    image: "/media/images/language/pronunciation/word-stress/produce.avif?v=2",
    noun: { syllables: ["pro", "duce"], stressedSyllable: 0, role: "noun", meaning: "frutas e verduras", example: "The store sells fresh produce.", translation: "A loja vende frutas e verduras frescas." },
    verb: { syllables: ["pro", "duce"], stressedSyllable: 1, role: "verb", meaning: "produzir", example: "They produce fresh bread every morning.", translation: "Eles produzem pão fresco todas as manhãs." },
  },
  {
    word: "present",
    image: "/media/images/language/pronunciation/word-stress/present.avif?v=2",
    noun: { syllables: ["pre", "sent"], stressedSyllable: 0, role: "noun", meaning: "presente", example: "This present is for you.", translation: "Este presente é para você." },
    verb: { syllables: ["pre", "sent"], stressedSyllable: 1, role: "verb", meaning: "apresentar", example: "I will present the results tomorrow.", translation: "Vou apresentar os resultados amanhã." },
  },
  {
    word: "record",
    image: "/media/images/language/pronunciation/word-stress/record.avif?v=2",
    noun: { syllables: ["re", "cord"], stressedSyllable: 0, role: "noun", meaning: "registro", example: "We kept a record of the results.", translation: "Mantivemos um registro dos resultados." },
    verb: { syllables: ["re", "cord"], stressedSyllable: 1, role: "verb", meaning: "gravar", example: "Please record the interview.", translation: "Por favor, grave a entrevista." },
  },
  {
    word: "object",
    image: "/media/images/language/pronunciation/word-stress/object.avif?v=2",
    noun: { syllables: ["ob", "ject"], stressedSyllable: 0, role: "noun", meaning: "objeto", example: "What is that object on the table?", translation: "Que objeto é aquele sobre a mesa?" },
    verb: { syllables: ["ob", "ject"], stressedSyllable: 1, role: "verb", meaning: "discordar", example: "I object to this decision.", translation: "Eu discordo desta decisão." },
  },
  {
    word: "permit",
    image: "/media/images/language/pronunciation/word-stress/permit.avif?v=2",
    noun: { syllables: ["per", "mit"], stressedSyllable: 0, role: "noun", meaning: "autorização", example: "You need a permit to park here.", translation: "Você precisa de uma autorização para estacionar aqui." },
    verb: { syllables: ["per", "mit"], stressedSyllable: 1, role: "verb", meaning: "permitir", example: "They permit visitors on weekends.", translation: "Eles permitem visitantes nos fins de semana." },
  },
];
