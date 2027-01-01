import type { Philosopher } from "./types";

export const cicero: Philosopher = {
  slug: "cicero",
  name: "Cicero",
  href: "/culture/history/philosophers/cicero",
  years: "106–43 BC",
  era: "Roman",
  description: {
    en: "Roman statesman and orator who brought Greek philosophy into Latin.",
    pt: "Estadista e orador romano que levou a filosofia grega para o latim.",
  },
  introduction: {
    en: "Marcus Tullius Cicero was a Roman politician, lawyer, orator and writer. Consul in 63 BC, he became famous for denouncing the Catiline conspiracy and for his works on rhetoric and philosophy, which helped preserve and spread Greek thought in Latin.",
    pt: "Marco Túlio Cícero foi um político, advogado, orador e escritor romano. Cônsul em 63 a.C., ficou famoso por denunciar a conspiração de Catilina e por suas obras de retórica e filosofia, que ajudaram a preservar e divulgar o pensamento grego em latim.",
  },
  life: {
    en: "He was born in Arpinum in 106 BC into an equestrian family. He studied in Rome and Greece and made his name as a lawyer and orator. He was consul in 63 BC, but his last years were marked by political exile and civil war between Caesar and Pompey. In 43 BC he was killed during the proscriptions of the Second Triumvirate.",
    pt: "Nasceu em Arpino, em 106 a.C., em uma família de cavaleiros. Estudou em Roma e na Grécia e destacou-se como advogado e orador. Foi cônsul em 63 a.C., mas seus últimos anos foram marcados por exílio político e pela guerra civil entre César e Pompeu. Em 43 a.C., foi assassinado durante as proscrições do Segundo Triunvirato.",
  },
  ideas: [
    {
      title: { en: "Philosophy in Latin", pt: "Filosofia em latim" },
      text: {
        en: "He translated and adapted Greek concepts into Latin, helping to create part of the philosophical vocabulary we still use today.",
        pt: "Traduziu e adaptou conceitos gregos para o latim, ajudando a criar parte do vocabulário filosófico que usamos até hoje.",
      },
    },
    {
      title: { en: "Oratory and education", pt: "Oratória e educação" },
      text: {
        en: "A good orator must combine knowledge, technique and moral character; rhetoric is a tool for the common good.",
        pt: "O bom orador precisa unir conhecimento, técnica e caráter moral; a retórica é uma ferramenta para o bem comum.",
      },
    },
    {
      title: { en: "Politics and duty", pt: "Política e dever" },
      text: {
        en: "He defended the republic and natural law; in De Officiis he wrote that we are not born for ourselves alone, but for the community.",
        pt: "Defendeu a república e o direito natural; em De Officiis, escreveu que não nascemos só para nós mesmos, mas para a comunidade.",
      },
    },
    {
      title: { en: "History as a remedy", pt: "História como remédio" },
      text: {
        en: "He believed that knowing the past prevents political immaturity and gives a speech authority and credibility.",
        pt: "Acreditava que conhecer o passado evita a imaturidade política e dá autoridade e credibilidade ao discurso.",
      },
    },
  ],
  quotes: [
    {
      text: "To be ignorant of what occurred before you were born is to remain always a child.",
      translation: "Ignorar o que aconteceu antes de você nascer é permanecer sempre uma criança.",
      source:
        "Orator 120 (adapted translation from the Latin: “Nescire autem quid ante quam natus sis acciderit, id est semper esse puerum”).",
    },
    {
      text: "We are not born for ourselves alone, but our country claims a share of our being, and our friends a share.",
      translation:
        "Não nascemos apenas para nós mesmos: a pátria reivindica uma parte do nosso ser, e os amigos, outra.",
      source: "De Officiis I.22 (trans. Walter Miller).",
    },
  ],
  sources: [
    {
      label: "Stanford Encyclopedia of Philosophy — Cicero",
      url: "https://plato.stanford.edu/entries/cicero/",
    },
    {
      label: "Cicero, De Officiis (Project Gutenberg)",
      url: "https://www.gutenberg.org/ebooks/47001",
    },
    {
      label: "Cicero, Orator (The Latin Library)",
      url: "https://www.thelatinlibrary.com/cicero/orator.shtml",
    },
  ],
};
