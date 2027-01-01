import type { Philosopher } from "./types";

export const plato: Philosopher = {
  slug: "plato",
  name: "Plato",
  href: "/culture/history/philosophers/plato",
  years: "c. 428–348 BC",
  era: "Greek",
  description: {
    en: "A student of Socrates who founded the Academy and wrote about justice, knowledge and the Forms.",
    pt: "Discípulo de Sócrates que fundou a Academia e escreveu sobre justiça, conhecimento e as Formas.",
  },
  introduction: {
    en: "Plato was an Athenian philosopher, a student of Socrates and the teacher of Aristotle. He wrote his work in the form of dialogues and founded the Academy, one of the first institutions of higher learning in the Western world.",
    pt: "Platão foi um filósofo ateniense, discípulo de Sócrates e mestre de Aristóteles. Escreveu sua obra em forma de diálogos e fundou a Academia, uma das primeiras instituições de ensino superior do mundo ocidental.",
  },
  life: {
    en: "He was born in Athens into an aristocratic family around 428 BC. After Socrates was executed in 399 BC, he withdrew from active politics and travelled around the Mediterranean. Around 387 BC he founded the Academy on the outskirts of Athens, where he taught until his death around 348 BC. His works include the Republic, the Symposium, the Phaedo and the Apology of Socrates.",
    pt: "Nasceu em Atenas, em uma família aristocrática, por volta de 428 a.C. Após a execução de Sócrates, em 399 a.C., abandonou a política ativa e viajou pelo Mediterrâneo. Por volta de 387 a.C. fundou a Academia, nos arredores de Atenas, onde ensinou até morrer, por volta de 348 a.C. Entre suas obras estão A República, O Banquete, Fédon e A Apologia de Sócrates.",
  },
  ideas: [
    {
      title: { en: "Theory of Forms", pt: "Teoria das Formas" },
      text: {
        en: "The visible world is an imperfect copy of a world of eternal, unchanging Forms that only reason can reach.",
        pt: "O mundo sensível é uma cópia imperfeita de um mundo de Formas eternas e imutáveis, que só a razão pode alcançar.",
      },
    },
    {
      title: { en: "Allegory of the cave", pt: "Alegoria da caverna" },
      text: {
        en: "Most people live like prisoners who mistake shadows for reality; education is the process of leaving the cave towards the light.",
        pt: "A maioria das pessoas vive como prisioneiros que confundem sombras com a realidade; a educação é o processo de sair da caverna em direção à luz.",
      },
    },
    {
      title: { en: "Justice and the city", pt: "Justiça e cidade" },
      text: {
        en: "A just city is one in which each part fulfils its function; philosophers should rule because they love truth, not power.",
        pt: "A cidade justa é aquela em que cada parte cumpre sua função; os filósofos devem governar porque amam a verdade, e não o poder.",
      },
    },
    {
      title: { en: "The soul", pt: "Alma" },
      text: {
        en: "The soul is immortal and divided into reason, spirit and desire; a good life requires reason to govern the other parts.",
        pt: "A alma é imortal e dividida em razão, vontade e desejos; a vida boa exige que a razão governe as outras partes.",
      },
    },
  ],
  quotes: [
    {
      text: "Until philosophers are kings, or the kings and princes of this world have the spirit and power of philosophy, cities will never have rest from their evils.",
      translation:
        "Enquanto os filósofos não forem reis, ou os reis e príncipes deste mundo não tiverem o espírito e o poder da filosofia, as cidades jamais terão descanso de seus males.",
      source: "Republic 473d (trans. Benjamin Jowett).",
    },
    {
      text: "He who refuses to rule is liable to be ruled by one who is worse than himself.",
      translation: "Quem se recusa a governar corre o risco de ser governado por alguém pior do que ele.",
      source: "Republic 347c (trans. Benjamin Jowett).",
    },
  ],
  sources: [
    {
      label: "Stanford Encyclopedia of Philosophy — Plato",
      url: "https://plato.stanford.edu/entries/plato/",
    },
    {
      label: "Plato, The Republic (Project Gutenberg)",
      url: "https://www.gutenberg.org/ebooks/1497",
    },
  ],
};
