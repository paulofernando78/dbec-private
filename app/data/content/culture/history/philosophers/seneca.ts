import type { Philosopher } from "./types";

export const seneca: Philosopher = {
  slug: "seneca",
  name: "Seneca",
  href: "/culture/history/philosophers/seneca",
  years: "c. 4 BC–AD 65",
  era: "Roman",
  description: {
    en: "Roman Stoic philosopher, playwright and adviser to Nero.",
    pt: "Filósofo estoico romano, dramaturgo e conselheiro de Nero.",
  },
  introduction: {
    en: "Lucius Annaeus Seneca was a Roman Stoic philosopher born in Hispania, as well as a playwright and politician. He served as tutor and adviser to the emperor Nero and wrote letters, treatises and tragedies that had a huge influence on Western thought.",
    pt: "Lúcio Aneu Sêneca foi um filósofo estoico romano nascido na Hispânia, além de dramaturgo e político. Atuou como tutor e conselheiro do imperador Nero e escreveu cartas, tratados e tragédias que tiveram enorme influência no pensamento ocidental.",
  },
  life: {
    en: "He was born in Cordoba, in Hispania, around 4 BC. He studied in Rome and pursued a political career, but was exiled by the emperor Claudius in AD 41. He returned in AD 49 as tutor to Nero. In AD 65, accused of taking part in a conspiracy, he was ordered to take his own life.",
    pt: "Nasceu em Córdoba, na Hispânia, por volta de 4 a.C. Estudou em Roma e seguiu carreira política, mas foi exilado pelo imperador Cláudio em 41 d.C. Retornou em 49 d.C. como tutor de Nero. Em 65 d.C., acusado de participar de uma conspiração, recebeu ordem de suicidar-se.",
  },
  ideas: [
    {
      title: { en: "The philosophical life", pt: "Vida filosófica" },
      text: {
        en: "Philosophy is not just theory: it is daily training to live well, face adversity and use one’s time well.",
        pt: "Filosofia não é apenas teoria: é um treino diário para viver bem, enfrentar a adversidade e usar bem o próprio tempo.",
      },
    },
    {
      title: { en: "The use of time", pt: "Uso do tempo" },
      text: {
        en: "Life is not short; we waste it on pointless busyness, haste and postponed plans.",
        pt: "A vida não é curta; nós a desperdiçamos com ocupações fúteis, pressa e projetos adiados.",
      },
    },
    {
      title: { en: "Emotions and adversity", pt: "Emoções e adversidade" },
      text: {
        en: "Suffering depends largely on imagination and interpretation; reason helps us distinguish what we can control from what we cannot.",
        pt: "O sofrimento depende muito da imaginação e da interpretação; a razão ajuda a distinguir o que podemos controlar do que não podemos.",
      },
    },
    {
      title: { en: "Death and fortune", pt: "Morte e fortuna" },
      text: {
        en: "Everything fortune gives can be taken back; death is part of nature and should be faced with serenity.",
        pt: "Tudo o que a fortuna dá pode ser tomado de volta; a morte faz parte da natureza e deve ser encarada com serenidade.",
      },
    },
  ],
  quotes: [
    {
      text: "There are more things, Lucilius, likely to frighten us than there are to crush us; we suffer more often in imagination than in reality.",
      translation:
        "Há mais coisas, Lucílio, capazes de nos assustar do que de nos esmagar; sofremos com mais frequência na imaginação do que na realidade.",
      source: "Letters to Lucilius 13.4 (trans. Richard Mott Gummere).",
    },
    {
      text: "Nothing, Lucilius, is ours, except time.",
      translation: "Nada, Lucílio, é nosso, exceto o tempo.",
      source: "Letters to Lucilius 1.3 (trans. Richard Mott Gummere).",
    },
  ],
  sources: [
    {
      label: "Stanford Encyclopedia of Philosophy — Seneca",
      url: "https://plato.stanford.edu/entries/seneca/",
    },
    {
      label: "Seneca, Letters to Lucilius 13 (Wikisource, trans. Gummere)",
      url: "https://en.wikisource.org/wiki/Moral_letters_to_Lucilius/Letter_13",
    },
    {
      label: "Seneca, Letters to Lucilius 1 (Wikisource, trans. Gummere)",
      url: "https://en.wikisource.org/wiki/Moral_letters_to_Lucilius/Letter_1",
    },
  ],
};
