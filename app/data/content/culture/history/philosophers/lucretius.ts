import type { Philosopher } from "./types";

export const lucretius: Philosopher = {
  slug: "lucretius",
  name: "Lucretius",
  href: "/culture/history/philosophers/lucretius",
  years: "c. 99–55 BC",
  era: "Roman",
  description: {
    en: "Roman poet who wrote De Rerum Natura and argued that death is nothing to us.",
    pt: "Poeta romano que escreveu De Rerum Natura e defendeu que a morte não é nada para nós.",
  },
  introduction: {
    en: "Titus Lucretius Carus was a Roman poet and philosopher who followed Epicurus. In his didactic poem De Rerum Natura (On the Nature of Things), written in Latin hexameters, he set out atomist physics and Epicurean ethics to free people from fear of the gods and of death.",
    pt: "Tito Lucrécio Caro foi um poeta e filósofo romano seguidor de Epicuro. Em seu poema didático De Rerum Natura (Sobre a Natureza das Coisas), escrito em latim e em hexâmetros, expôs a física atomista e a ética epicurista para libertar as pessoas do medo dos deuses e da morte.",
  },
  life: {
    en: "Little is known for certain about his life. He was born around 99 BC and died around 55 BC; Jerome claims that a love potion drove him mad and that he took his own life, but modern historians doubt this. His only known work, De Rerum Natura, survived in manuscripts and was rediscovered in the Renaissance.",
    pt: "São poucos os dados seguros sobre sua vida. Nasceu por volta de 99 a.C. e morreu por volta de 55 a.C.; Jerônimo afirma que ele enlouqueceu por causa de uma poção do amor e morreu por suicídio, mas historiadores modernos duvidam disso. Sua única obra conhecida, De Rerum Natura, foi preservada em manuscritos e redescoberta no Renascimento.",
  },
  ideas: [
    {
      title: { en: "Atomism", pt: "Atomismo" },
      text: {
        en: "The universe consists only of atoms and void; everything that exists, including the soul, is material and dissolves at death.",
        pt: "O universo é formado apenas por átomos e vazio; tudo o que existe, incluindo a alma, é material e se dissolve com a morte.",
      },
    },
    {
      title: { en: "Death is nothing to us", pt: "A morte não é nada para nós" },
      text: {
        en: "Once body and soul separate, there is no subject left to feel pain or suffering: death is the absence of experience.",
        pt: "Depois que o corpo e a alma se separam, não há sujeito para sentir dor ou sofrimento: a morte é a ausência de experiência.",
      },
    },
    {
      title: { en: "The symmetry argument", pt: "Argumento da simetria" },
      text: {
        en: "The eternity before we were born caused us no fear or suffering; the eternity after death is likewise a time when we do not exist, and so it should not be feared.",
        pt: "A eternidade antes de nascermos não nos causou medo nem sofrimento; a eternidade depois da morte é igualmente um tempo em que não existimos, e por isso não deveria ser temida.",
      },
    },
    {
      title: { en: "Freedom through knowledge", pt: "Liberdade pelo conhecimento" },
      text: {
        en: "Understanding nature frees us from fear of the gods, of divine intervention and of punishment after death.",
        pt: "Compreender a natureza liberta do medo dos deuses, da intervenção divina e do castigo após a morte.",
      },
    },
  ],
  quotes: [
    {
      text: "Therefore death to us is nothing, nor concerns us in the least.",
      translation: "Portanto, a morte não é nada para nós, nem nos diz respeito em nada.",
      source: "De Rerum Natura III.830 (trans. William Ellery Leonard).",
    },
    {
      text: "Look back at the eternity before we were born: it was nothing to us. Nature holds this up as a mirror of the time to come after death.",
      translation:
        "Olhe para trás, para a eternidade antes de nascermos: ela não foi nada para nós. A natureza nos apresenta isso como um espelho do tempo que virá depois da morte.",
      source: "De Rerum Natura III.972–975 (translated from the Latin).",
    },
  ],
  sources: [
    {
      label: "Stanford Encyclopedia of Philosophy — Lucretius",
      url: "https://plato.stanford.edu/entries/lucretius/",
    },
    {
      label: "Lucretius, On the Nature of Things (Project Gutenberg, trans. Leonard)",
      url: "https://www.gutenberg.org/ebooks/785",
    },
  ],
};
