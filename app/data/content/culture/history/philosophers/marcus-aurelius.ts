import type { Philosopher } from "./types";

export const marcusAurelius: Philosopher = {
  slug: "marcus-aurelius",
  name: "Marcus Aurelius",
  href: "/culture/history/philosophers/marcus-aurelius",
  years: "AD 121–180",
  era: "Roman",
  description: {
    en: "Roman emperor and Stoic philosopher, author of the Meditations.",
    pt: "Imperador romano e filósofo estoico, autor das Meditações.",
  },
  introduction: {
    en: "Marcus Aurelius was Roman emperor from AD 161 to 180 and one of the main representatives of Stoicism. During military campaigns he wrote in Greek a series of personal notes now known as the Meditations.",
    pt: "Marco Aurélio foi imperador romano de 161 a 180 d.C. e um dos principais representantes do estoicismo. Durante campanhas militares, escreveu em grego uma série de anotações pessoais conhecidas hoje como Meditações.",
  },
  life: {
    en: "He was born in Rome in AD 121 and was adopted by the emperor Antoninus Pius, who prepared him to succeed him. He became emperor in AD 161 and ruled through wars on the Danube frontier and a severe epidemic. He died in AD 180 near Vindobona (modern Vienna), leaving the empire to his son Commodus.",
    pt: "Nasceu em Roma, em 121 d.C., e foi adotado pelo imperador Antonino Pio, que o preparou para sucedê-lo. Tornou-se imperador em 161 d.C. e governou durante guerras nas fronteiras do Danúbio e uma grave epidemia. Morreu em 180 d.C., na região de Vindobona (atual Viena), deixando o império ao filho Cômodo.",
  },
  ideas: [
    {
      title: { en: "Memento mori and impermanence", pt: "Memento mori e impermanência" },
      text: {
        en: "Everything changes and passes away; remembering death helps us live seriously and not cling to things that are transient.",
        pt: "Tudo muda e desaparece; lembrar da morte ajuda a viver com seriedade e a não se apegar a coisas passageiras.",
      },
    },
    {
      title: { en: "Cosmic citizenship", pt: "Cidadania cósmica" },
      text: {
        en: "All rational beings belong to one community; acting for the common good is acting in accordance with nature.",
        pt: "Todos os seres racionais participam de uma mesma comunidade; agir pelo bem comum é agir conforme a natureza.",
      },
    },
    {
      title: { en: "Control of opinions", pt: "Controle das opiniões" },
      text: {
        en: "It is not external things that disturb the soul, but the judgement we make about them; we can refuse destructive thoughts.",
        pt: "Não são as coisas externas que perturbam a alma, mas o julgamento que fazemos delas; podemos recusar pensamentos destrutivos.",
      },
    },
    {
      title: { en: "Self-discipline", pt: "Autodisciplina" },
      text: {
        en: "The Meditations were writing exercises for himself: daily reminders to cultivate virtue, patience and duty.",
        pt: "As Meditações eram exercícios de escrita para si mesmo: lembretes diários para cultivar virtude, paciência e dever.",
      },
    },
  ],
  quotes: [
    {
      text: "It is in thy power absolutely to exclude all manner of conceit and opinion, as concerning this matter; and by the same means, to exclude all grief and sorrow from thy soul.",
      translation:
        "Está em teu poder excluir absolutamente toda espécie de conceito e opinião sobre esse assunto e, pelo mesmo meio, afastar de tua alma toda tristeza e pesar.",
      source: "Meditations VIII.47 (trans. Meric Casaubon).",
    },
    {
      text: "Such as thy thoughts and ordinary cogitations are, such will thy mind be in time.",
      translation: "Assim como são teus pensamentos e tuas reflexões habituais, assim será tua mente com o tempo.",
      source: "Meditations V.16 (trans. Meric Casaubon).",
    },
  ],
  sources: [
    {
      label: "Stanford Encyclopedia of Philosophy — Marcus Aurelius",
      url: "https://plato.stanford.edu/entries/marcus-aurelius/",
    },
    {
      label: "Marcus Aurelius, Meditations (Project Gutenberg, trans. Casaubon)",
      url: "https://www.gutenberg.org/ebooks/2680",
    },
  ],
};
