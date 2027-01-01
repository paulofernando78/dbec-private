import type { Philosopher } from "./types";

export const aristotle: Philosopher = {
  slug: "aristotle",
  name: "Aristotle",
  href: "/culture/history/philosophers/aristotle",
  years: "384–322 BC",
  era: "Greek",
  description: {
    en: "Plato’s student who systematised logic, ethics and politics and founded the Lyceum.",
    pt: "Discípulo de Platão que sistematizou a lógica, a ética e a política e fundou o Liceu.",
  },
  introduction: {
    en: "Aristotle was a Greek philosopher born in Stagira, a student of Plato and the tutor of Alexander the Great. His work covers logic, physics, biology, metaphysics, ethics, politics, rhetoric and poetry, and it influenced Western and Islamic thought for more than two thousand years.",
    pt: "Aristóteles foi um filósofo grego nascido em Estagira, discípulo de Platão e tutor de Alexandre, o Grande. Sua obra abrange lógica, física, biologia, metafísica, ética, política, retórica e poética, e influenciou o pensamento ocidental e islâmico por mais de dois milênios.",
  },
  life: {
    en: "He was born in 384 BC in Stagira, in northern Greece, the son of a physician at the Macedonian court. He studied at Plato’s Academy in Athens for about twenty years. In 335 BC he founded his own school, the Lyceum, in Athens. He died in 322 BC in Euboea, shortly after leaving the city.",
    pt: "Nasceu em 384 a.C., em Estagira, no norte da Grécia, filho de um médico da corte macedônia. Estudou na Academia de Platão, em Atenas, por cerca de vinte anos. Em 335 a.C. fundou sua própria escola, o Liceu, em Atenas. Morreu em 322 a.C., em Eubeia, pouco depois de deixar a cidade.",
  },
  ideas: [
    {
      title: { en: "Logic", pt: "Lógica" },
      text: {
        en: "He formulated the syllogism and the rules of valid reasoning; his collection of logical works became known as the Organon.",
        pt: "Formulou o silogismo e as regras do raciocínio válido; seu conjunto de obras lógicas ficou conhecido como Organon.",
      },
    },
    {
      title: { en: "Four causes", pt: "Quatro causas" },
      text: {
        en: "To explain anything, we must consider its matter, its form, the cause that produced it and the purpose it serves.",
        pt: "Para explicar qualquer coisa, é preciso considerar sua matéria, sua forma, a causa que a produziu e a finalidade que ela realiza.",
      },
    },
    {
      title: { en: "Virtue ethics", pt: "Ética da virtude" },
      text: {
        en: "Moral excellence is a habit of seeking the mean between excess and deficiency, guided by practical reason.",
        pt: "A excelência moral é um hábito que busca o meio-termo entre excesso e falta, orientado pela razão prática.",
      },
    },
    {
      title: { en: "Political animal", pt: "Animal político" },
      text: {
        en: "Humans only fully realise their nature in a political community; happiness (eudaimonia) is the activity of the soul in accordance with virtue.",
        pt: "O ser humano só realiza plenamente sua natureza na comunidade política; a felicidade (eudaimonia) é a atividade da alma conforme a virtude.",
      },
    },
  ],
  quotes: [
    {
      text: "All men by nature desire to know.",
      translation: "Todos os seres humanos desejam, por natureza, conhecer.",
      source: "Metaphysics I.1, 980a (trans. W. D. Ross).",
    },
    {
      text: "Man is by nature a political animal.",
      translation: "O ser humano é, por natureza, um animal político.",
      source: "Politics I.2, 1253a (trans. Benjamin Jowett).",
    },
  ],
  sources: [
    {
      label: "Stanford Encyclopedia of Philosophy — Aristotle",
      url: "https://plato.stanford.edu/entries/aristotle/",
    },
    {
      label: "Aristotle, Metaphysics, Book I (Wikisource, trans. Ross)",
      url: "https://en.wikisource.org/wiki/Metaphysics_(Ross,_1908)/Book_1",
    },
    {
      label: "Aristotle, Politics, Book I (Wikisource, trans. Jowett)",
      url: "https://en.wikisource.org/wiki/Politics_(Jowett)/Book_1",
    },
  ],
};
