import type { Philosopher } from "./types";

export const epictetus: Philosopher = {
  slug: "epictetus",
  name: "Epictetus",
  href: "/culture/history/philosophers/epictetus",
  years: "c. AD 50–135",
  era: "Roman",
  description: {
    en: "Roman Stoic, born a slave, who taught that our opinions, not things, disturb us.",
    pt: "Estoico romano, nascido escravo, que ensinou que o que nos perturba são nossas opiniões.",
  },
  introduction: {
    en: "Epictetus was a Roman Stoic philosopher who was born a slave and, after being freed, taught philosophy in Rome and Nicopolis. His classes were written down by his student Arrian and became the Enchiridion and the Discourses.",
    pt: "Epicteto foi um filósofo estoico romano que nasceu escravo e, depois de liberto, ensinou filosofia em Roma e em Nicópolis. Suas aulas foram anotadas por seu discípulo Arriano e deram origem ao Encheirídion e aos Discursos.",
  },
  life: {
    en: "He was born around AD 50 in Hierapolis, in Phrygia (modern Turkey), and lived in Rome as a slave. After being freed, he began teaching Stoicism. When the emperor Domitian expelled philosophers from Rome around AD 93, Epictetus moved his school to Nicopolis in Greece, where he died around AD 135.",
    pt: "Nasceu por volta de 50 d.C., em Hierápolis, na Frígia (atual Turquia), e viveu em Roma como escravo. Ao ser libertado, passou a ensinar estoicismo. Quando o imperador Domiciano expulsou os filósofos de Roma, por volta de 93 d.C., Epicteto transferiu sua escola para Nicópolis, na Grécia, onde morreu por volta de 135 d.C.",
  },
  ideas: [
    {
      title: { en: "Dichotomy of control", pt: "Dicotomia do controle" },
      text: {
        en: "Some things are up to us (our opinions, desires and actions) and others are not (body, wealth, reputation). Peace comes from caring only about the first.",
        pt: "Algumas coisas estão em nosso poder (nossas opiniões, desejos e ações) e outras não (corpo, riqueza, reputação). A paz vem de cuidar apenas das primeiras.",
      },
    },
    {
      title: { en: "Judgement and disturbance", pt: "Juízo e perturbação" },
      text: {
        en: "Events do not disturb us by themselves, but through the opinion we form about them.",
        pt: "Os acontecimentos não nos perturbam por si mesmos, mas pela opinião que formamos sobre eles.",
      },
    },
    {
      title: { en: "Inner freedom", pt: "Liberdade interior" },
      text: {
        en: "Freedom is possible even in slavery or exile, as long as a person masters their impulses and accepts what does not depend on them.",
        pt: "A liberdade é possível mesmo na escravidão ou no exílio, desde que a pessoa domine seus impulsos e aceite o que não depende dela.",
      },
    },
    {
      title: { en: "Daily practice", pt: "Exercício diário" },
      text: {
        en: "Philosophy is constant training in applying these principles to concrete situations in everyday life.",
        pt: "A filosofia é um treino constante para aplicar esses princípios em situações concretas do dia a dia.",
      },
    },
  ],
  quotes: [
    {
      text: "There are things which are within our power, and there are things which are beyond our power.",
      translation: "Há coisas que estão em nosso poder e há coisas que estão além do nosso poder.",
      source: "Enchiridion 1 (trans. Elizabeth Carter).",
    },
    {
      text: "Men are disturbed not by things, but by the views which they take of things.",
      translation: "Os homens são perturbados não pelas coisas, mas pelas opiniões que fazem delas.",
      source: "Enchiridion 5 (trans. Elizabeth Carter).",
    },
  ],
  sources: [
    {
      label: "Stanford Encyclopedia of Philosophy — Epictetus",
      url: "https://plato.stanford.edu/entries/epictetus/",
    },
    {
      label: "Epictetus, The Enchiridion (Project Gutenberg, trans. Carter)",
      url: "https://www.gutenberg.org/ebooks/45109",
    },
  ],
};
