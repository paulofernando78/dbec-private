import type { Philosopher } from "./types";

export const socrates: Philosopher = {
  slug: "socrates",
  name: "Socrates",
  href: "/culture/history/philosophers/socrates",
  years: "c. 470–399 BC",
  era: "Greek",
  description: {
    en: "The Athenian thinker who turned dialogue into a method of philosophy.",
    pt: "O pensador ateniense que transformou o diálogo em método filosófico.",
  },
  introduction: {
    en: "Socrates was an Athenian philosopher who lived in the fifth century BC and is considered one of the founders of Western philosophy. He wrote nothing himself: what we know about him comes mainly from Plato’s dialogues, Xenophon’s accounts and the comedies of Aristophanes.",
    pt: "Sócrates foi um filósofo ateniense que viveu no século V a.C. e é considerado um dos fundadores da filosofia ocidental. Ele não escreveu nada: o que sabemos dele vem principalmente dos diálogos de Platão, dos relatos de Xenofonte e das comédias de Aristófanes.",
  },
  life: {
    en: "He was born in Athens around 470 BC, the son of a sculptor and a midwife. He served as a soldier in the Peloponnesian War and spent much of his life talking with fellow citizens in the marketplace and the gymnasia. In 399 BC he was put on trial for allegedly failing to recognise the city’s gods and for corrupting the young; sentenced to death, he drank hemlock in front of his friends.",
    pt: "Nasceu em Atenas, por volta de 470 a.C., filho de um escultor e de uma parteira. Serviu como soldado na Guerra do Peloponeso e passou boa parte da vida conversando com concidadãos em praças e ginásios. Em 399 a.C., foi julgado por supostamente não reconhecer os deuses da cidade e corromper a juventude; condenado à morte, bebeu a cicuta diante dos amigos.",
  },
  ideas: [
    {
      title: { en: "Socratic method", pt: "Método socrático" },
      text: {
        en: "Asking and answering questions to examine ideas and expose contradictions, instead of passing on ready-made answers.",
        pt: "Perguntar e responder para examinar ideias e expor contradições, em vez de transmitir respostas prontas.",
      },
    },
    {
      title: { en: "Care of the soul", pt: "Cuidado da alma" },
      text: {
        en: "A good life depends on tending to one’s character and soul more than to the body, wealth or fame.",
        pt: "A vida boa depende de cuidar do caráter e da alma, mais do que do corpo, da riqueza ou da fama.",
      },
    },
    {
      title: { en: "Virtue is knowledge", pt: "Virtude é conhecimento" },
      text: {
        en: "Someone who truly knows what is good acts well; evil comes from ignorance of what is best.",
        pt: "Quem realmente sabe o que é o bem age bem; o mal nasce da ignorância sobre o que é melhor.",
      },
    },
    {
      title: { en: "The examined life", pt: "Vida examinada" },
      text: {
        en: "A life that questions itself is worth more than one lived without reflection.",
        pt: "Vale mais uma vida que se questiona do que uma existência vivida sem reflexão.",
      },
    },
  ],
  quotes: [
    {
      text: "The unexamined life is not worth living.",
      translation: "Uma vida sem exame não vale a pena ser vivida.",
      source: "Plato, Apology 38a (trans. Benjamin Jowett).",
    },
    {
      text: "No evil can happen to a good man, either in life or after death.",
      translation: "Nenhum mal pode acontecer a um homem bom, nem em vida nem depois da morte.",
      source: "Plato, Apology 41d (trans. Benjamin Jowett).",
    },
  ],
  sources: [
    {
      label: "Stanford Encyclopedia of Philosophy — Socrates",
      url: "https://plato.stanford.edu/entries/socrates/",
    },
    {
      label: "Plato, Apology (Project Gutenberg)",
      url: "https://www.gutenberg.org/ebooks/1656",
    },
  ],
};
