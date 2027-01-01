import type { Philosopher } from "./types";

export const epicurus: Philosopher = {
  slug: "epicurus",
  name: "Epicurus",
  href: "/culture/history/philosophers/epicurus",
  years: "341–270 BC",
  era: "Greek",
  description: {
    en: "A Greek philosopher who taught that pleasure is the absence of pain and that death is nothing to us.",
    pt: "Filósofo grego que ensinou que o prazer é ausência de dor e que a morte não é nada para nós.",
  },
  introduction: {
    en: "Epicurus was a Greek philosopher born on the island of Samos. He founded a school in Athens known as the Garden, where he taught a philosophy aimed at tranquillity of mind (ataraxia) and freedom from pain (aponia).",
    pt: "Epicuro foi um filósofo grego nascido na ilha de Samos. Fundou em Atenas uma escola conhecida como o Jardim, onde ensinava uma filosofia voltada para a tranquilidade da alma (ataraxia) e a ausência de dor (aponia).",
  },
  life: {
    en: "He was born on Samos in 341 BC and moved to Athens while still young. Around 306 BC he founded the Garden, a philosophical community that admitted women and enslaved people as members. He wrote many works, but few survive complete; the most important are three letters preserved by Diogenes Laertius.",
    pt: "Nasceu em Samos, em 341 a.C., e mudou-se para Atenas ainda jovem. Por volta de 306 a.C. fundou o Jardim, uma comunidade filosófica que aceitava mulheres e escravos como membros. Escreveu muitas obras, mas poucas sobreviveram completas; as mais importantes são três cartas preservadas por Diógenes Laércio.",
  },
  ideas: [
    {
      title: { en: "Pleasure as tranquillity", pt: "Prazer como tranquilidade" },
      text: {
        en: "The pleasure to seek is not excess or luxury, but freedom from bodily pain and disturbance of the mind.",
        pt: "O prazer buscado não é excesso nem luxúria, mas a ausência de dor no corpo e de perturbação na alma.",
      },
    },
    {
      title: { en: "Gods and death", pt: "Deuses e morte" },
      text: {
        en: "The gods do not interfere in human life, and death is not an experience: when we exist, death is not present; when death is present, we no longer exist.",
        pt: "Os deuses não interferem na vida humana, e a morte não é uma experiência: quando existimos, ela não está presente; quando ela chega, já não existimos.",
      },
    },
    {
      title: { en: "Friendship", pt: "Amizade" },
      text: {
        en: "Friendship is seen as one of the greatest goods in life, a safe refuge against adversity.",
        pt: "A amizade é vista como um dos maiores bens da vida, um refúgio seguro contra as adversidades.",
      },
    },
    {
      title: {
        en: "Natural and necessary desires",
        pt: "Desejos naturais e necessários",
      },
      text: {
        en: "We must distinguish natural and necessary desires from superfluous ones so as not to become their slaves.",
        pt: "É preciso distinguir os desejos naturais e necessários dos supérfluos, para não se tornar escravo deles.",
      },
    },
  ],
  quotes: [
    {
      text: "Death, therefore, the most awful of evils, is nothing to us, seeing that, when we are, death is not come, and, when death is come, we are not.",
      translation:
        "A morte, portanto, o mais terrível dos males, não é nada para nós, pois quando existimos a morte não chegou, e quando a morte chega já não existimos.",
      source: "Letter to Menoeceus 125 (trans. Robert Drew Hicks).",
    },
    {
      text: "Let no one be slow to seek wisdom when he is young nor weary in the search thereof when he is grown old.",
      translation:
        "Que ninguém hesite em buscar a sabedoria quando é jovem, nem se canse de buscá-la quando envelhece.",
      source: "Letter to Menoeceus 122 (trans. Robert Drew Hicks).",
    },
  ],
  sources: [
    {
      label: "Stanford Encyclopedia of Philosophy — Epicurus",
      url: "https://plato.stanford.edu/entries/epicurus/",
    },
    {
      label: "Epicurus, Letter to Menoeceus (Wikisource, trans. Hicks)",
      url: "https://en.wikisource.org/wiki/Letter_to_Menoeceus",
    },
  ],
};
