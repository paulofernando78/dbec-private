import { createSentenceTracks } from "../sentence-tracks";
import type { AudiobookSection } from "./a-new-zealand-adventure";

const imageBase =
  "/media/images/skills/listening/audiobooks/starter/the-leopard-and-the-lighthouse";
const localBase =
  "local-media/images/skills/listening/audiobooks/starter/the-leopard-and-the-lighthouse";

const audioBase =
  "/media/audio/skills/listening/audiobooks/starter/the-leopard-and-the-lighthouse";
const sentenceTracks = createSentenceTracks(audioBase);

export const theLeopardAndTheLighthouse = {
  slug: "the-leopard-and-the-lighthouse",
  title: "The Leopard and the Lighthouse",
  audio: "",
  sections: [
    {
      id: "summary",
      title: "Summary",
      // LISTEN
      localMedia: `${localBase}/cover.avif`,
      r2: `${imageBase}/cover.avif`,
      imageAlt: "Cover of The Leopard and the Lighthouse.",
      mediaPosition: "left",
      prose: "One day a leopard swims across the sea to Sindi. He is hungry and he is looking for food. He runs into an old lighthouse. The people of Sindi do not want the leopard in their lighthouse. But what can they do? How can they catch the leopard?",
    },
    {
      id: "page-1",
      title: "Page 1",
      // LISTEN
      localMedia: `${localBase}/page-1.avif`,
      r2: `${imageBase}/page-1.avif`,
      imageAlt: "The island of Sindi and its old lighthouse.",
      mediaPosition: "left",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-1", [
        // Sentence 1
        {
          segments: [
            { text: "Sindi" },
            { text: "is" },
            { text: "an" },
            { text: "island" },
            { text: "in" },
            { text: "East" },
            { text: "Africa." },
          ],
          translation: "Sindi é uma ilha na África Oriental.",
        },
        // Sentence 2
        {
          segments: [
            { text: "It" },
            { text: "has" },
            { text: "beautiful" },
            { text: "beaches" },
            { text: "with" },
            { text: "white" },
            { text: "sand." },
          ],
          translation: "Tem praias lindas de areia branca.",
        },
        // Sentence 3
        {
          segments: [
            { text: "The" },
            { text: "sea" },
            { text: "is" },
            { text: "clear" },
            { text: "and" },
            { text: "blue." },
          ],
          translation: "O mar é cristalino e azul.",
        },
        // Sentence 4
        {
          segments: [
            { text: "There" },
            { text: "are" },
            { text: "lovely" },
            { text: "trees" },
            { text: "and" },
            { text: "flowers" },
            { text: "in" },
            { text: "Sindi." },
          ],
          translation: "Em Sindi, há árvores e flores encantadoras.",
        },
        // Sentence 5
        {
          segments: [
            { text: "There" },
            { text: "is" },
            { text: "also" },
            { text: "a" },
            { text: "small" },
            { text: "village" },
            { text: "with" },
            { text: "white" },
            { text: "houses." },
          ],
          translation: "Há também uma pequena vila com casas brancas.",
        },
        // Sentence 6
        {
          segments: [
            { text: "An" },
            { text: "old" },
            { text: "lighthouse" },
            { text: "stands" },
            { text: "near" },
            { text: "the" },
            { text: "village" },
            { text: "on" },
            { text: "the" },
            { text: "rocks" },
            { text: "by" },
            { text: "the" },
            { text: "sea." },
          ],
          translation: "Um farol antigo fica perto da vila, sobre as rochas à beira-mar.",
        },
        // Sentence 7
        {
          segments: [
            { text: "This" },
            { text: "lighthouse" },
            { text: "is" },
            { text: "empty" },
            { text: "now." },
          ],
          translation: "Esse farol está vazio agora.",
        },
        // Sentence 8
        {
          segments: [
            { text: "Sometimes" },
            { text: "children" },
            { text: "from" },
            { text: "the" },
            { text: "village" },
            { text: "play" },
            { text: "in" },
            { text: "the" },
            { text: "lighthouse." },
          ],
          translation: "Às vezes, as crianças da vila brincam no farol.",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "Where is Sindi?",
          options: [
            { option: "Sindi is a city on the African mainland." },
            { option: "Sindi is an island in East Africa.", isCorrect: true },
            { option: "Sindi is an island in the Pacific Ocean." },
          ],
        },
        {
          question: "What stands near the village?",
          options: [
            { option: "A big hotel stands near the village." },
            { option: "A small school stands near the village." },
            {
              option: "An old lighthouse stands near the village.",
              isCorrect: true,
            },
          ],
        },
        {
          question: "Who sometimes plays there?",
          options: [
            { option: "Fishermen from the mainland sometimes play there." },
            {
              option: "Children from the village sometimes play there.",
              isCorrect: true,
            },
            { option: "Tourists from other islands sometimes play there." },
          ],
        },
      ],
    },
    {
      id: "page-2",
      title: "Page 2",
      timestamp: "0:54",
      // LISTEN
      localMedia: `${localBase}/page-2.avif`,
      r2: `${imageBase}/page-2.avif`,
      imageAlt: "A leopard swimming from the mainland to Sindi.",
      mediaPosition: "left",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-2", [
        // Sentence 1
        {
          segments: [
            { text: "Sindi" },
            { text: "lies" },
            { text: "about" },
            { text: "five" },
            { text: "hundred" },
            { text: "metres" },
            { text: "from" },
            { text: "the" },
            { text: "mainland" },
            { text: "of" },
            { text: "Africa." },
          ],
          translation: "Sindi fica a cerca de quinhentos metros do continente africano.",
        },
        // Sentence 2
        {
          segments: [
            { text: "A" },
            { text: "lot" },
            { text: "of" },
            { text: "animals" },
            { text: "live" },
            { text: "on" },
            { text: "the" },
            { text: "mainland—monkeys," },
            { text: "elephants," },
            { text: "and" },
            { text: "leopards." },
          ],
          translation: "Muitos animais vivem no continente: macacos, elefantes e leopardos.",
        },
        // Sentence 3
        {
          segments: [
            { text: "One" },
            { text: "day" },
            { text: "a" },
            { text: "leopard" },
            { text: "swims" },
            { text: "across" },
            { text: "the" },
            { text: "sea" },
            { text: "to" },
            { text: "Sindi." },
          ],
          translation: "Um dia, um leopardo atravessa o mar a nado até Sindi.",
        },
        // Sentence 4
        {
          segments: [
            { text: "The" },
            { text: "leopard" },
            { text: "is" },
            { text: "very" },
            { text: "hungry" },
            { text: "and" },
            { text: "he" },
            { text: "is" },
            { text: "looking" },
            { text: "for" },
            { text: "food." },
          ],
          translation: "O leopardo está com muita fome e procura comida.",
        },
        // Sentence 5
        {
          segments: [
            { text: "He" },
            { text: "swims" },
            { text: "quickly." },
          ],
          translation: "Ele nada rápido.",
        },
        // Sentence 6
        {
          segments: [
            { text: "He" },
            { text: "comes" },
            { text: "to" },
            { text: "the" },
            { text: "beach" },
            { text: "and" },
            { text: "gets" },
            { text: "out" },
            { text: "of" },
            { text: "the" },
            { text: "water." },
          ],
          translation: "Ele chega à praia e sai da água.",
        },
        // Sentence 7
        {
          segments: [
            { text: "Then" },
            { text: "he" },
            { text: "walks" },
            { text: "along" },
            { text: "the" },
            { text: "road" },
            { text: "to" },
            { text: "the" },
            { text: "village." },
          ],
          translation: "Depois, segue pela estrada até a vila.",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "Where does the leopard come from?",
          options: [
            { option: "He comes from the village of Sindi." },
            { option: "He comes from another island near Sindi." },
            { option: "He comes from the African mainland.", isCorrect: true },
          ],
        },
        {
          question: "Why does he swim to Sindi?",
          options: [
            {
              option:
                "He swims to Sindi because he is hungry and looking for food.",
              isCorrect: true,
            },
            { option: "He swims to Sindi because he wants a new home." },
            { option: "He swims to Sindi because the children call him." },
          ],
        },
      ],
    },
    {
      id: "page-3",
      title: "Page 3",
      timestamp: "1:34",
      // LISTEN
      localMedia: `${localBase}/page-3.avif`,
      r2: `${imageBase}/page-3.avif`,
      imageAlt: "The leopard running through the crowded marketplace.",
      mediaPosition: "left",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-3", [
        // Sentence 1
        {
          segments: [
            { text: "There" },
            { text: "is" },
            { text: "a" },
            { text: "marketplace" },
            { text: "in" },
            { text: "the" },
            { text: "village." },
          ],
          translation: "Há uma feira na vila.",
        },
        // Sentence 2
        {
          segments: [
            { text: "Many" },
            { text: "people" },
            { text: "with" },
            { text: "small" },
            { text: "children" },
            { text: "are" },
            { text: "shopping" },
            { text: "in" },
            { text: "the" },
            { text: "market." },
          ],
          translation: "Muitas pessoas com crianças pequenas fazem compras na feira.",
        },
        // Sentence 3
        {
          segments: [
            { text: "They" },
            { text: "are" },
            { text: "buying" },
            { text: "meat," },
            { text: "vegetables," },
            { text: "and" },
            { text: "fruit." },
          ],
          translation: "Estão comprando carne, legumes e frutas.",
        },
        // Sentence 4
        {
          segments: [
            { text: "Suddenly," },
            { text: "the" },
            { text: "hungry" },
            { text: "leopard" },
            { text: "runs" },
            { text: "into" },
            { text: "the" },
            { text: "marketplace." },
          ],
          translation: "De repente, o leopardo faminto entra correndo na feira.",
        },
        // Sentence 5
        {
          segments: [
            { text: "The" },
            { text: "people" },
            { text: "see" },
            { text: "him." },
          ],
          translation: "As pessoas o veem.",
        },
        // Sentence 6
        {
          segments: [
            { text: "Children" },
            { text: "cry" },
            { text: "and" },
            { text: "men" },
            { text: "throw" },
            { text: "stones." },
          ],
          translation: "As crianças choram e os homens atiram pedras.",
        },
        // Sentence 7
        {
          segments: [
            { text: "Some" },
            { text: "of" },
            { text: "the" },
            { text: "stones" },
            { text: "hit" },
            { text: "the" },
            { text: "leopard." },
          ],
          translation: "Algumas pedras atingem o leopardo.",
        },
        // Sentence 8
        {
          segments: [
            { text: "He" },
            { text: "runs" },
            { text: "out" },
            { text: "of" },
            { text: "the" },
            { text: "market." },
          ],
          translation: "Ele sai correndo da feira.",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "Where does the leopard run?",
          options: [
            { option: "He runs into the school." },
            { option: "He runs into the marketplace.", isCorrect: true },
            { option: "He runs onto the beach." },
          ],
        },
        {
          question: "How do the people react?",
          options: [
            { option: "The people laugh and take photographs." },
            { option: "The people run to the lighthouse." },
            {
              option: "The children cry and the men throw stones.",
              isCorrect: true,
            },
          ],
        },
      ],
    },
    {
      id: "page-4",
      title: "Page 4",
      timestamp: "2:10",
      // LISTEN
      localMedia: `${localBase}/page-4.avif`,
      r2: `${imageBase}/page-4.avif`,
      imageAlt: "Villagers chasing the leopard through the streets.",
      mediaPosition: "left",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-4", [
        // Sentence 1
        {
          segments: [
            { text: "The" },
            { text: "leopard" },
            { text: "runs" },
            { text: "through" },
            { text: "the" },
            { text: "streets" },
            { text: "of" },
            { text: "the" },
            { text: "village." },
          ],
          translation: "O leopardo corre pelas ruas da vila.",
        },
        // Sentence 2
        {
          segments: [
            { text: "Behind" },
            { text: "him," },
            { text: "the" },
            { text: "people" },
            { text: "are" },
            { text: "following" },
            { text: "and" },
            { text: "throwing" },
            { text: "stones." },
          ],
          translation: "Atrás dele, as pessoas o seguem e atiram pedras.",
        },
        // Sentence 3
        {
          segments: [
            { text: "They" },
            { text: "are" },
            { text: "very" },
            { text: "angry." },
          ],
          translation: "Todos estão muito furiosos.",
        },
        // Sentence 4
        {
          segments: [
            { text: "They" },
            { text: "do" },
            { text: "not" },
            { text: "want" },
            { text: "a" },
            { text: "leopard" },
            { text: "in" },
            { text: "their" },
            { text: "village." },
          ],
          translation: "Não querem um leopardo na vila deles.",
        },
        // Sentence 5
        {
          segments: [
            { text: "The" },
            { text: "leopard" },
            { text: "is" },
            { text: "very" },
            { text: "tired" },
            { text: "now." },
          ],
          translation: "O leopardo está exausto agora.",
        },
        // Sentence 6
        {
          segments: [
            { text: "But" },
            { text: "where" },
            { text: "can" },
            { text: "he" },
            { text: "run?" },
          ],
          translation: "Mas para onde ele pode correr?",
        },
        // Sentence 7
        {
          segments: [
            { text: "He" },
            { text: "sees" },
            { text: "a" },
            { text: "small" },
            { text: "road" },
            { text: "between" },
            { text: "two" },
            { text: "high" },
            { text: "walls." },
          ],
          translation: "Ele vê um caminho estreito entre dois muros altos.",
        },
        // Sentence 8
        {
          segments: [
            { text: "He" },
            { text: "turns" },
            { text: "and" },
            { text: "runs" },
            { text: "along" },
            { text: "this" },
            { text: "road." },
          ],
          translation: "Ele vira e corre por esse caminho.",
        },
        // Sentence 9
        {
          segments: [
            { text: "The" },
            { text: "people" },
            { text: "follow" },
            { text: "him." },
          ],
          translation: "As pessoas o seguem.",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "Why are the villagers chasing the leopard?",
          options: [
            { option: "They chase him because he is very hungry." },
            {
              option:
                "They chase him because they do not want him in their village.",
              isCorrect: true,
            },
            { option: "They chase him because he takes their food." },
          ],
        },
        {
          question: "Where does he turn?",
          options: [
            {
              option: "He turns along a small road between two high walls.",
              isCorrect: true,
            },
            { option: "He turns towards the marketplace." },
            { option: "He turns towards the beach." },
          ],
        },
      ],
    },
    {
      id: "page-5",
      title: "Page 5",
      timestamp: "2:46",
      // LISTEN
      localMedia: `${localBase}/page-5.avif`,
      r2: `${imageBase}/page-5.avif`,
      imageAlt: "The leopard entering the old lighthouse.",
      mediaPosition: "left",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-5", [
        // Sentence 1
        {
          segments: [
            { text: "The" },
            { text: "leopard" },
            { text: "runs" },
            { text: "quickly" },
            { text: "along" },
            { text: "the" },
            { text: "road." },
          ],
          translation: "O leopardo corre rápido pelo caminho.",
        },
        // Sentence 2
        {
          segments: [
            { text: "He" },
            { text: "cannot" },
            { text: "see" },
            { text: "over" },
            { text: "the" },
            { text: "walls." },
          ],
          translation: "Não consegue enxergar por cima dos muros.",
        },
        // Sentence 3
        {
          segments: [
            { text: "He" },
            { text: "cannot" },
            { text: "go" },
            { text: "back" },
            { text: "and" },
            { text: "there" },
            { text: "is" },
            { text: "no" },
            { text: "way" },
            { text: "out." },
          ],
          translation: "Não pode voltar e não há saída.",
        },
        // Sentence 4
        {
          segments: [
            { text: "Suddenly," },
            { text: "he" },
            { text: "sees" },
            { text: "a" },
            { text: "tall" },
            { text: "building." },
          ],
          translation: "De repente, ele vê um prédio alto.",
        },
        // Sentence 5
        {
          segments: [
            { text: "The" },
            { text: "door" },
            { text: "of" },
            { text: "this" },
            { text: "building" },
            { text: "is" },
            { text: "open." },
          ],
          translation: "A porta desse prédio está aberta.",
        },
        // Sentence 6
        {
          segments: [
            { text: "He" },
            { text: "runs" },
            { text: "through" },
            { text: "the" },
            { text: "door." },
          ],
          translation: "Ele entra correndo pela porta.",
        },
        // Sentence 7
        {
          segments: [
            { text: "Then" },
            { text: "he" },
            { text: "stops." },
          ],
          translation: "Então, ele para.",
        },
        // Sentence 8
        {
          segments: [
            { text: "What" },
            { text: "now?" },
          ],
          translation: "E agora?",
        },
        // Sentence 9
        {
          segments: [
            { text: "The" },
            { text: "people" },
            { text: "are" },
            { text: "coming." },
          ],
          translation: "As pessoas estão vindo.",
        },
        // Sentence 10
        {
          segments: [
            { text: "He" },
            { text: "sees" },
            { text: "some" },
            { text: "stairs." },
          ],
          translation: "Ele vê uma escada.",
        },
        // Sentence 11
        {
          segments: [
            { text: "He" },
            { text: "runs" },
            { text: "up" },
            { text: "the" },
            { text: "stairs—up" },
            { text: "into" },
            { text: "the" },
            { text: "building." },
          ],
          translation: "Ele sobe a escada correndo, para dentro do prédio.",
        },
        // Sentence 12
        {
          segments: [
            { text: "The" },
            { text: "building" },
            { text: "is" },
            { text: "the" },
            { text: "old" },
            { text: "lighthouse." },
          ],
          translation: "O prédio é o velho farol.",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "Which building does the leopard enter?",
          options: [
            { option: "He enters the village school." },
            { option: "He enters the old lighthouse.", isCorrect: true },
            { option: "He enters a white house near the market." },
          ],
        },
        {
          question: "Where does he run inside it?",
          options: [
            { option: "He runs into the kitchen." },
            { option: "He runs down to the beach." },
            { option: "He runs up the stairs.", isCorrect: true },
          ],
        },
      ],
    },
    {
      id: "page-6",
      title: "Page 6",
      timestamp: "3:30",
      // LISTEN
      localMedia: `${localBase}/page-6.avif`,
      r2: `${imageBase}/page-6.avif`,
      imageAlt:
        "The villagers seeing the leopard at the top of the lighthouse.",
      mediaPosition: "left",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-6", [
        // Sentence 1
        {
          segments: [
            { text: "Then" },
            { text: "the" },
            { text: "people" },
            { text: "stop" },
            { text: "running." },
          ],
          translation: "Então, as pessoas param de correr.",
        },
        // Sentence 2
        {
          segments: [
            { text: "“What’s" },
            { text: "happening?”" },
            { text: "they" },
            { text: "ask." },
          ],
          translation: "“O que está acontecendo?”, perguntam.",
        },
        // Sentence 3
        {
          segments: [
            { text: "“Where" },
            { text: "is" },
            { text: "the" },
            { text: "leopard?”" },
          ],
          translation: "“Onde está o leopardo?”",
        },
        // Sentence 4
        {
          segments: [
            { text: "Then" },
            { text: "one" },
            { text: "man" },
            { text: "looks" },
            { text: "up" },
            { text: "at" },
            { text: "the" },
            { text: "lighthouse." },
          ],
          translation: "Então, um homem olha para o alto do farol.",
        },
        // Sentence 5
        {
          segments: [
            { text: "“Look!”" },
            { text: "he" },
            { text: "says." },
          ],
          translation: "“Olhem!”, diz ele.",
        },
        // Sentence 6
        {
          segments: [
            { text: "“The" },
            { text: "leopard" },
            { text: "is" },
            { text: "in" },
            { text: "the" },
            { text: "lighthouse!”" },
          ],
          translation: "“O leopardo está no farol!”",
        },
        // Sentence 7
        {
          segments: [
            { text: "The" },
            { text: "people" },
            { text: "look" },
            { text: "up." },
          ],
          translation: "As pessoas olham para cima.",
        },
        // Sentence 8
        {
          segments: [
            { text: "They" },
            { text: "can" },
            { text: "see" },
            { text: "the" },
            { text: "leopard" },
            { text: "high" },
            { text: "up" },
            { text: "on" },
            { text: "the" },
            { text: "wall" },
            { text: "at" },
            { text: "the" },
            { text: "top" },
            { text: "of" },
            { text: "the" },
            { text: "lighthouse." },
          ],
          translation: "Conseguem ver o leopardo lá no alto, na parede do topo do farol.",
        },
        // Sentence 9
        {
          segments: [
            { text: "The" },
            { text: "leopard" },
            { text: "looks" },
            { text: "down" },
            { text: "at" },
            { text: "the" },
            { text: "people." },
          ],
          translation: "O leopardo olha para as pessoas lá embaixo.",
        },
        // Sentence 10
        {
          segments: [
            { text: "The" },
            { text: "people" },
            { text: "look" },
            { text: "up" },
            { text: "at" },
            { text: "the" },
            { text: "leopard." },
          ],
          translation: "As pessoas olham para o leopardo lá em cima.",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "Where do the people find the leopard?",
          options: [
            { option: "They find him at the bottom of the stairs." },
            {
              option:
                "They find him high up on the wall at the top of the lighthouse.",
              isCorrect: true,
            },
            { option: "They find him outside the lighthouse door." },
          ],
        },
      ],
    },
    {
      id: "page-7",
      title: "Page 7",
      timestamp: "4:05",
      // LISTEN
      localMedia: `${localBase}/page-7.avif`,
      r2: `${imageBase}/page-7.avif`,
      imageAlt: "The leopard and villagers waiting outside the lighthouse.",
      mediaPosition: "left",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-7", [
        // Sentence 1
        {
          segments: [
            { text: "The" },
            { text: "leopard" },
            { text: "stays" },
            { text: "in" },
            { text: "the" },
            { text: "lighthouse" },
            { text: "for" },
            { text: "three" },
            { text: "days" },
            { text: "and" },
            { text: "nights." },
          ],
          translation: "O leopardo fica no farol por três dias e três noites.",
        },
        // Sentence 2
        {
          segments: [
            { text: "He" },
            { text: "has" },
            { text: "no" },
            { text: "food" },
            { text: "or" },
            { text: "water," },
            { text: "but" },
            { text: "he" },
            { text: "does" },
            { text: "not" },
            { text: "come" },
            { text: "down" },
            { text: "the" },
            { text: "stairs." },
          ],
          translation: "Ele não tem comida nem água, mas não desce a escada.",
        },
        // Sentence 3
        {
          segments: [
            { text: "“What" },
            { text: "now?”" },
            { text: "ask" },
            { text: "the" },
            { text: "people." },
          ],
          translation: "“E agora?”, perguntam as pessoas.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“How" },
            { text: "can" },
            { text: "we" },
            { text: "get" },
            { text: "the" },
            { text: "leopard" },
            { text: "out" },
            { text: "of" },
            { text: "the" },
            { text: "lighthouse?”" },
          ],
          translation: "“Como vamos tirar o leopardo do farol?”",
        },
        // Sentence 5
        {
          segments: [
            { text: "They" },
            { text: "talk" },
            { text: "and" },
            { text: "talk." },
          ],
          translation: "Eles conversam e conversam.",
        },
        // Sentence 6
        {
          segments: [
            { text: "But" },
            { text: "they" },
            { text: "do" },
            { text: "not" },
            { text: "go" },
            { text: "into" },
            { text: "the" },
            { text: "lighthouse." },
          ],
          translation: "Mas não entram no farol.",
        },
        // Sentence 7
        {
          segments: [
            { text: "The" },
            { text: "people" },
            { text: "watch" },
            { text: "the" },
            { text: "leopard." },
          ],
          translation: "As pessoas observam o leopardo.",
        },
        // Sentence 8
        {
          segments: [
            { text: "The" },
            { text: "leopard" },
            { text: "watches" },
            { text: "the" },
            { text: "people." },
          ],
          translation: "O leopardo observa as pessoas.",
        },
        // Sentence 9
        {
          segments: [
            { text: "The" },
            { text: "people" },
            { text: "wait" },
            { text: "and" },
            { text: "the" },
            { text: "leopard" },
            { text: "waits." },
          ],
          translation: "As pessoas esperam, e o leopardo espera.",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "How long does the leopard stay in the lighthouse?",
          options: [
            { option: "He stays in the lighthouse for one night." },
            { option: "He stays in the lighthouse for a week." },
            {
              option: "He stays in the lighthouse for three days and nights.",
              isCorrect: true,
            },
          ],
        },
        {
          question: "Do the people go inside?",
          options: [
            { option: "Yes, they go inside to catch him." },
            { option: "No, they do not go inside.", isCorrect: true },
          ],
        },
      ],
    },
    {
      id: "page-8",
      title: "Page 8",
      timestamp: "4:44",
      // LISTEN
      localMedia: `${localBase}/page-8.avif`,
      r2: `${imageBase}/page-8.avif`,
      imageAlt: "Mohammed announcing a competition to the people of Sindi.",
      mediaPosition: "left",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-8", [
        // Sentence 1
        {
          segments: [
            { text: "The" },
            { text: "Head" },
            { text: "Man" },
            { text: "of" },
            { text: "Sindi" },
            { text: "is" },
            { text: "called" },
            { text: "Mohammed." },
          ],
          translation: "O chefe de Sindi se chama Mohammed.",
        },
        // Sentence 2
        {
          segments: [
            { text: "Mohammed" },
            { text: "has" },
            { text: "a" },
            { text: "beautiful" },
            { text: "daughter," },
            { text: "Tanza." },
          ],
          translation: "Mohammed tem uma filha linda, Tanza.",
        },
        // Sentence 3
        {
          segments: [
            { text: "“What" },
            { text: "can" },
            { text: "we" },
            { text: "do?”" },
            { text: "the" },
            { text: "people" },
            { text: "ask" },
            { text: "Mohammed." },
          ],
          translation: "“O que podemos fazer?”, perguntam as pessoas a Mohammed.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“The" },
            { text: "leopard" },
            { text: "is" },
            { text: "very" },
            { text: "hungry" },
            { text: "and" },
            { text: "can" },
            { text: "kill" },
            { text: "our" },
            { text: "children." },
            { text: "We" },
            { text: "must" },
            { text: "catch" },
            { text: "him." },
            { text: "But" },
            { text: "how?”" },
            { text: "Mohammed" },
            { text: "thinks." },
          ],
          translation: "“O leopardo está com muita fome e pode matar nossas crianças. Precisamos pegá-lo. Mas como?”, pensa Mohammed.",
        },
        // Sentence 5
        {
          segments: [
            { text: "Then" },
            { text: "he" },
            { text: "says," },
            { text: "“Let" },
            { text: "the" },
            { text: "men" },
            { text: "of" },
            { text: "Sindi" },
            { text: "have" },
            { text: "a" },
            { text: "competition." },
            { text: "The" },
            { text: "competition" },
            { text: "is" },
            { text: "to" },
            { text: "kill" },
            { text: "the" },
            { text: "leopard." },
            { text: "The" },
            { text: "winner" },
            { text: "can" },
            { text: "marry" },
            { text: "Tanza.”" },
          ],
          translation: "Então ele diz: “Que os homens de Sindi disputem uma competição. A competição é para matar o leopardo. Quem vencer poderá se casar com Tanza.”",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "Who is Mohammed?",
          options: [
            { option: "He is the lighthouse keeper." },
            { option: "He is the Head Man of Sindi.", isCorrect: true },
            { option: "He is an old man from the mainland." },
          ],
        },
        {
          question: "What competition does he announce?",
          options: [
            { option: "He announces a competition to catch fish." },
            { option: "He announces a competition to run to the lighthouse." },
            {
              option: "He announces a competition to kill the leopard.",
              isCorrect: true,
            },
          ],
        },
        {
          question: "What will the winner receive?",
          options: [
            { option: "The winner can marry Tanza.", isCorrect: true },
            { option: "The winner will receive a big house." },
            { option: "The winner will receive lots of animals." },
          ],
        },
      ],
    },
    {
      id: "page-9",
      title: "Page 9",
      timestamp: "5:37",
      // LISTEN
      localMedia: `${localBase}/page-9.avif`,
      r2: `${imageBase}/page-9.avif`,
      imageAlt: "Ahmed firing his gun at the leopard.",
      mediaPosition: "left",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-9", [
        // Sentence 1
        {
          segments: [
            { text: "Many" },
            { text: "men" },
            { text: "in" },
            { text: "Sindi" },
            { text: "are" },
            { text: "in" },
            { text: "love" },
            { text: "with" },
            { text: "Tanza." },
          ],
          translation: "Muitos homens em Sindi estão apaixonados por Tanza.",
        },
        // Sentence 2
        {
          segments: [
            { text: "One" },
            { text: "man" },
            { text: "is" },
            { text: "called" },
            { text: "Ahmed." },
          ],
          translation: "Um homem se chama Ahmed.",
        },
        // Sentence 3
        {
          segments: [
            { text: "Ahmed" },
            { text: "has" },
            { text: "a" },
            { text: "big" },
            { text: "house" },
            { text: "and" },
            { text: "lots" },
            { text: "of" },
            { text: "animals," },
            { text: "but" },
            { text: "he" },
            { text: "is" },
            { text: "old" },
            { text: "and" },
            { text: "Tanza" },
            { text: "does" },
            { text: "not" },
            { text: "like" },
            { text: "him." },
          ],
          translation: "Ahmed tem uma casa grande e muitos animais, mas é velho, e Tanza não gosta dele.",
        },
        // Sentence 4
        {
          segments: [
            { text: "Ahmed" },
            { text: "has" },
            { text: "a" },
            { text: "gun." },
          ],
          translation: "Ahmed tem uma arma.",
        },
        // Sentence 5
        {
          segments: [
            { text: "He" },
            { text: "brings" },
            { text: "the" },
            { text: "gun" },
            { text: "to" },
            { text: "the" },
            { text: "lighthouse." },
          ],
          translation: "Ele leva a arma até o farol.",
        },
        // Sentence 6
        {
          segments: [
            { text: "The" },
            { text: "leopard" },
            { text: "is" },
            { text: "high" },
            { text: "up" },
            { text: "on" },
            { text: "the" },
            { text: "walls" },
            { text: "of" },
            { text: "the" },
            { text: "lighthouse." },
          ],
          translation: "O leopardo está bem lá no alto, nas paredes do farol.",
        },
        // Sentence 7
        {
          segments: [
            { text: "Ahmed" },
            { text: "fires" },
            { text: "the" },
            { text: "gun." },
          ],
          translation: "Ahmed dispara a arma.",
        },
        // Sentence 8
        {
          segments: [
            { text: "Bang!" },
          ],
          translation: "Bang!",
        },
        // Sentence 9
        {
          segments: [
            { text: "But" },
            { text: "the" },
            { text: "leopard" },
            { text: "does" },
            { text: "not" },
            { text: "fall" },
            { text: "off" },
            { text: "the" },
            { text: "wall." },
          ],
          translation: "Mas o leopardo não cai da parede.",
        },
        // Sentence 10
        {
          segments: [
            { text: "Tanza" },
            { text: "is" },
            { text: "very" },
            { text: "happy." },
          ],
          translation: "Tanza está muito feliz.",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "Why doesn't Tanza like Ahmed?",
          options: [
            { option: "She does not like him because he is poor." },
            {
              option: "She does not like him because he is old.",
              isCorrect: true,
            },
            { option: "She does not like him because he talks a lot." },
          ],
        },
        {
          question: "Does Ahmed's gun stop the leopard?",
          options: [
            { option: "Yes, the leopard falls off the wall." },
            { option: "Yes, the leopard runs away from the lighthouse." },
            {
              option: "No, the leopard does not fall off the wall.",
              isCorrect: true,
            },
          ],
        },
      ],
    },
    {
      id: "page-10",
      title: "Page 10",
      timestamp: "6:23",
      // LISTEN
      localMedia: `${localBase}/page-10.avif`,
      r2: `${imageBase}/page-10.avif`,
      imageAlt: "Jamal tying a goat near the lighthouse stairs.",
      mediaPosition: "left",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-10", [
        // Sentence 1
        {
          segments: [
            { text: "There" },
            { text: "is" },
            { text: "a" },
            { text: "young" },
            { text: "man" },
            { text: "called" },
            { text: "Jamal." },
          ],
          translation: "Há um jovem chamado Jamal.",
        },
        // Sentence 2
        {
          segments: [
            { text: "Jamal" },
            { text: "is" },
            { text: "big" },
            { text: "and" },
            { text: "strong." },
          ],
          translation: "Jamal é grande e forte.",
        },
        // Sentence 3
        {
          segments: [
            { text: "But" },
            { text: "he" },
            { text: "talks" },
            { text: "a" },
            { text: "lot" },
            { text: "and" },
            { text: "Tanza" },
            { text: "does" },
            { text: "not" },
            { text: "like" },
            { text: "him." },
          ],
          translation: "Mas ele fala demais, e Tanza não gosta dele.",
        },
        // Sentence 4
        {
          segments: [
            { text: "Now" },
            { text: "Jamal" },
            { text: "says," },
            { text: "“I" },
            { text: "can" },
            { text: "kill" },
            { text: "the" },
            { text: "leopard." },
            { text: "I" },
            { text: "can" },
            { text: "kill" },
            { text: "him" },
            { text: "with" },
            { text: "my" },
            { text: "knife.”" },
          ],
          translation: "Agora Jamal diz: “Eu posso matar o leopardo. Posso matá-lo com a minha faca.”",
        },
        // Sentence 5
        {
          segments: [
            { text: "He" },
            { text: "brings" },
            { text: "a" },
            { text: "goat" },
            { text: "and" },
            { text: "some" },
            { text: "rope" },
            { text: "to" },
            { text: "the" },
            { text: "lighthouse." },
          ],
          translation: "Ele leva uma cabra e uma corda até o farol.",
        },
        // Sentence 6
        {
          segments: [
            { text: "The" },
            { text: "leopard" },
            { text: "is" },
            { text: "at" },
            { text: "the" },
            { text: "top" },
            { text: "of" },
            { text: "the" },
            { text: "lighthouse." },
          ],
          translation: "O leopardo está no topo do farol.",
        },
        // Sentence 7
        {
          segments: [
            { text: "Jamal" },
            { text: "ties" },
            { text: "the" },
            { text: "goat" },
            { text: "to" },
            { text: "the" },
            { text: "bottom" },
            { text: "of" },
            { text: "the" },
            { text: "stairs." },
          ],
          translation: "Jamal amarra a cabra no pé da escada.",
        },
        // Sentence 8
        {
          segments: [
            { text: "Then" },
            { text: "he" },
            { text: "waits." },
          ],
          translation: "Depois, ele espera.",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "How does Jamal plan to catch the leopard?",
          options: [
            { option: "He plans to shoot the leopard with a gun." },
            {
              option: "He plans to kill the leopard with his knife.",
              isCorrect: true,
            },
            { option: "He plans to catch the leopard with a net." },
          ],
        },
        {
          question: "What does Jamal do with the goat?",
          options: [
            {
              option: "He ties the goat to the bottom of the stairs.",
              isCorrect: true,
            },
            { option: "He gives the goat to Tanza." },
            { option: "He takes the goat up the stairs to the leopard." },
          ],
        },
      ],
    },
    {
      id: "page-11",
      title: "Page 11",
      timestamp: "7:02",
      // LISTEN
      localMedia: `${localBase}/page-11.avif`,
      r2: `${imageBase}/page-11.avif`,
      imageAlt: "The goat escaping as the leopard comes down the stairs.",
      mediaPosition: "left",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-11", [
        // Sentence 1
        {
          segments: [
            { text: "The" },
            { text: "leopard" },
            { text: "is" },
            { text: "very" },
            { text: "hungry." },
          ],
          translation: "O leopardo está com muita fome.",
        },
        // Sentence 2
        {
          segments: [
            { text: "He" },
            { text: "can" },
            { text: "smell" },
            { text: "the" },
            { text: "goat." },
          ],
          translation: "Ele sente o cheiro da cabra.",
        },
        // Sentence 3
        {
          segments: [
            { text: "It" },
            { text: "smells" },
            { text: "good." },
          ],
          translation: "Cheira bem.",
        },
        // Sentence 4
        {
          segments: [
            { text: "At" },
            { text: "last," },
            { text: "the" },
            { text: "leopard" },
            { text: "comes" },
            { text: "down" },
            { text: "the" },
            { text: "stairs." },
          ],
          translation: "Por fim, o leopardo desce a escada.",
        },
        // Sentence 5
        {
          segments: [
            { text: "He" },
            { text: "sees" },
            { text: "the" },
            { text: "goat" },
            { text: "but" },
            { text: "he" },
            { text: "does" },
            { text: "not" },
            { text: "see" },
            { text: "Jamal." },
          ],
          translation: "Ele vê a cabra, mas não vê Jamal.",
        },
        // Sentence 6
        {
          segments: [
            { text: "Now" },
            { text: "the" },
            { text: "goat" },
            { text: "can" },
            { text: "see" },
            { text: "the" },
            { text: "leopard." },
          ],
          translation: "Agora, a cabra consegue ver o leopardo.",
        },
        // Sentence 7
        {
          segments: [
            { text: "He" },
            { text: "pulls" },
            { text: "and" },
            { text: "pulls" },
            { text: "at" },
            { text: "the" },
            { text: "rope." },
          ],
          translation: "Ela puxa e puxa a corda.",
        },
        // Sentence 8
        {
          segments: [
            { text: "The" },
            { text: "rope" },
            { text: "breaks" },
            { text: "and" },
            { text: "the" },
            { text: "goat" },
            { text: "runs" },
            { text: "away." },
          ],
          translation: "A corda arrebenta, e a cabra foge.",
        },
        // Sentence 9
        {
          segments: [
            { text: "The" },
            { text: "leopard" },
            { text: "turns" },
            { text: "and" },
            { text: "runs" },
            { text: "back" },
            { text: "up" },
            { text: "the" },
            { text: "stairs." },
          ],
          translation: "O leopardo vira e volta a subir a escada correndo.",
        },
        // Sentence 10
        {
          segments: [
            { text: "Jamal" },
            { text: "is" },
            { text: "very" },
            { text: "angry" },
            { text: "but" },
            { text: "Tanza" },
            { text: "is" },
            { text: "happy." },
          ],
          translation: "Jamal está furioso, mas Tanza está feliz.",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "Why does the leopard come downstairs?",
          options: [
            { option: "He comes downstairs because he wants some water." },
            { option: "He comes downstairs because he sees Jamal." },
            {
              option:
                "He comes downstairs because he is hungry and smells the goat.",
              isCorrect: true,
            },
          ],
        },
        {
          question: "How does the goat escape?",
          options: [
            { option: "Jamal lets it go because he feels sorry for it." },
            {
              option: "It pulls until the rope breaks and runs away.",
              isCorrect: true,
            },
            { option: "Tanza takes the goat away from the stairs." },
          ],
        },
      ],
    },
    {
      id: "page-12",
      title: "Page 12",
      timestamp: "7:45",
      // LISTEN
      localMedia: `${localBase}/page-12.avif`,
      r2: `${imageBase}/page-12.avif`,
      imageAlt: "A quiet young man showing Mohammed a tranquilizer dart.",
      mediaPosition: "left",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-12", [
        // Sentence 1
        {
          segments: [
            { text: "“What" },
            { text: "now?”" },
            { text: "asks" },
            { text: "Mohammed." },
          ],
          translation: "“E agora?”, pergunta Mohammed.",
        },
        // Sentence 2
        {
          segments: [
            { text: "“Perhaps" },
            { text: "I" },
            { text: "can" },
            { text: "help,”" },
            { text: "says" },
            { text: "a" },
            { text: "quiet" },
            { text: "young" },
            { text: "man." },
          ],
          translation: "“Talvez eu possa ajudar”, diz um jovem calado.",
        },
        // Sentence 3
        {
          segments: [
            { text: "He" },
            { text: "has" },
            { text: "a" },
            { text: "gun" },
            { text: "but" },
            { text: "it" },
            { text: "is" },
            { text: "not" },
            { text: "like" },
            { text: "Ahmed’s" },
            { text: "gun." },
          ],
          translation: "Ele tem uma arma, mas ela não é como a de Ahmed.",
        },
        // Sentence 4
        {
          segments: [
            { text: "He" },
            { text: "also" },
            { text: "has" },
            { text: "something" },
            { text: "in" },
            { text: "his" },
            { text: "hand." },
          ],
          translation: "Ele também tem algo na mão.",
        },
        // Sentence 5
        {
          segments: [
            { text: "“What’s" },
            { text: "that?”" },
            { text: "asks" },
            { text: "Mohammed." },
          ],
          translation: "“O que é isso?”, pergunta Mohammed.",
        },
        // Sentence 6
        {
          segments: [
            { text: "“It’s" },
            { text: "a" },
            { text: "dart,”" },
            { text: "says" },
            { text: "the" },
            { text: "young" },
            { text: "man." },
          ],
          translation: "“É um dardo”, diz o jovem.",
        },
        // Sentence 7
        {
          segments: [
            { text: "“I" },
            { text: "can" },
            { text: "shoot" },
            { text: "the" },
            { text: "dart" },
            { text: "into" },
            { text: "the" },
            { text: "leopard" },
            { text: "with" },
            { text: "the" },
            { text: "gun.”" },
          ],
          translation: "“Consigo disparar o dardo contra o leopardo com a arma.”",
        },
        // Sentence 8
        {
          segments: [
            { text: "“And" },
            { text: "then" },
            { text: "what" },
            { text: "happens?”" },
            { text: "asks" },
            { text: "Mohammed." },
          ],
          translation: "“E depois, o que acontece?”, pergunta Mohammed.",
        },
        // Sentence 9
        {
          segments: [
            { text: "“Watch,”" },
            { text: "says" },
            { text: "the" },
            { text: "young" },
            { text: "man." },
          ],
          translation: "“Preste atenção”, diz o jovem.",
        },
        // Sentence 10
        {
          segments: [
            { text: "He" },
            { text: "puts" },
            { text: "the" },
            { text: "dart" },
            { text: "into" },
            { text: "the" },
            { text: "gun." },
          ],
          translation: "Ele coloca o dardo na arma.",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "What does the quiet young man put in his gun?",
          options: [
            { option: "He puts a dart in his gun.", isCorrect: true },
            { option: "He puts his knife in his gun." },
            { option: "He puts a stone in his gun." },
          ],
        },
        {
          question: "What does he plan to do?",
          options: [
            { option: "He plans to give the dart to Mohammed." },
            { option: "He plans to shoot the leopard with Ahmed’s gun." },
            {
              option: "He plans to shoot the dart into the leopard.",
              isCorrect: true,
            },
          ],
        },
      ],
    },
    {
      id: "page-13",
      title: "Page 13",
      timestamp: "8:30",
      // LISTEN
      localMedia: `${localBase}/page-13.avif`,
      r2: `${imageBase}/page-13.avif`,
      imageAlt: "Saied firing the dart at the leopard.",
      mediaPosition: "left",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-13", [
        // Sentence 1
        {
          segments: [
            { text: "Tanza" },
            { text: "looks" },
            { text: "at" },
            { text: "the" },
            { text: "young" },
            { text: "man." },
          ],
          translation: "Tanza olha para o jovem.",
        },
        // Sentence 2
        {
          segments: [
            { text: "He" },
            { text: "has" },
            { text: "nice" },
            { text: "eyes" },
            { text: "and" },
            { text: "a" },
            { text: "kind" },
            { text: "face." },
          ],
          translation: "Ele tem olhos bonitos e um rosto gentil.",
        },
        // Sentence 3
        {
          segments: [
            { text: "“What’s" },
            { text: "your" },
            { text: "name?”" },
            { text: "she" },
            { text: "asks." },
          ],
          translation: "“Qual é o seu nome?”, pergunta ela.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“Saied,”" },
            { text: "says" },
            { text: "the" },
            { text: "young" },
            { text: "man." },
          ],
          translation: "“Saied”, diz o jovem.",
        },
        // Sentence 5
        {
          segments: [
            { text: "He" },
            { text: "smiles" },
            { text: "at" },
            { text: "her." },
          ],
          translation: "Ele sorri para ela.",
        },
        // Sentence 6
        {
          segments: [
            { text: "Tanza" },
            { text: "smiles," },
            { text: "too." },
          ],
          translation: "Tanza também sorri.",
        },
        // Sentence 7
        {
          segments: [
            { text: "She" },
            { text: "likes" },
            { text: "him." },
          ],
          translation: "Ela gosta dele.",
        },
        // Sentence 8
        {
          segments: [
            { text: "The" },
            { text: "leopard" },
            { text: "is" },
            { text: "on" },
            { text: "the" },
            { text: "lighthouse" },
            { text: "wall." },
          ],
          translation: "O leopardo está na parede do farol.",
        },
        // Sentence 9
        {
          segments: [
            { text: "Saied" },
            { text: "holds" },
            { text: "his" },
            { text: "gun" },
            { text: "and" },
            { text: "fires." },
          ],
          translation: "Saied segura a arma e dispara.",
        },
        // Sentence 10
        {
          segments: [
            { text: "Pop!" },
          ],
          translation: "Pop!",
        },
        // Sentence 11
        {
          segments: [
            { text: "But" },
            { text: "nothing" },
            { text: "happens." },
          ],
          translation: "Mas nada acontece.",
        },
        // Sentence 12
        {
          segments: [
            { text: "The" },
            { text: "leopard" },
            { text: "does" },
            { text: "not" },
            { text: "fall" },
            { text: "off" },
            { text: "the" },
            { text: "wall." },
          ],
          translation: "O leopardo não cai da parede.",
        },
        // Sentence 13
        {
          segments: [
            { text: "Ahmed" },
            { text: "and" },
            { text: "Jamal" },
            { text: "are" },
            { text: "laughing." },
          ],
          translation: "Ahmed e Jamal estão rindo.",
        },
        // Sentence 14
        {
          segments: [
            { text: "“Wait,”" },
            { text: "says" },
            { text: "Saied." },
          ],
          translation: "“Espere”, diz Saied.",
        },
        // Sentence 15
        {
          segments: [
            { text: "Fifteen" },
            { text: "minutes" },
            { text: "pass." },
          ],
          translation: "Passam quinze minutos.",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "What is the young man's name?",
          options: [
            { option: "His name is Ahmed." },
            { option: "His name is Jamal." },
            { option: "His name is Saied.", isCorrect: true },
          ],
        },
        {
          question: "Why do Ahmed and Jamal laugh?",
          options: [
            { option: "They laugh because Tanza smiles at them." },
            {
              option:
                "They laugh because the leopard does not fall off the wall.",
              isCorrect: true,
            },
            { option: "They laugh because Saied has no gun." },
          ],
        },
        {
          question: "What does Saied tell them to do?",
          options: [
            { option: "He tells them to wait.", isCorrect: true },
            { option: "He tells them to go home." },
            { option: "He tells them to call Mohammed." },
          ],
        },
      ],
    },
    {
      id: "page-14",
      title: "Page 14",
      timestamp: "9:26",
      // LISTEN
      localMedia: `${localBase}/page-14.avif`,
      r2: `${imageBase}/page-14.avif`,
      imageAlt: "Saied protecting the sleeping leopard from the villagers.",
      mediaPosition: "left",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-14", [
        // Sentence 1
        {
          segments: [
            { text: "“Look!”" },
            { text: "says" },
            { text: "Saied." },
          ],
          translation: "“Olhem!”, diz Saied.",
        },
        // Sentence 2
        {
          segments: [
            { text: "“The" },
            { text: "leopard" },
            { text: "is" },
            { text: "falling." },
            { text: "Come" },
            { text: "on!”" },
          ],
          translation: "“O leopardo está caindo. Vamos!”",
        },
        // Sentence 3
        {
          segments: [
            { text: "He" },
            { text: "runs" },
            { text: "up" },
            { text: "the" },
            { text: "stairs" },
            { text: "and" },
            { text: "the" },
            { text: "people" },
            { text: "follow." },
          ],
          translation: "Ele sobe a escada correndo, e as pessoas o seguem.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“Is" },
            { text: "the" },
            { text: "leopard" },
            { text: "dead?”" },
            { text: "asks" },
            { text: "Tanza." },
          ],
          translation: "“O leopardo está morto?”, pergunta Tanza.",
        },
        // Sentence 5
        {
          segments: [
            { text: "“No,”" },
            { text: "says" },
            { text: "Saied." },
          ],
          translation: "“Não”, diz Saied.",
        },
        // Sentence 6
        {
          segments: [
            { text: "“My" },
            { text: "dart" },
            { text: "doesn’t" },
            { text: "kill" },
            { text: "animals." },
            { text: "He" },
            { text: "is" },
            { text: "only" },
            { text: "sleeping.”" },
          ],
          translation: "“Meu dardo não mata animais. Ele só está dormindo.”",
        },
        // Sentence 7
        {
          segments: [
            { text: "“Let’s" },
            { text: "kill" },
            { text: "him" },
            { text: "now,”" },
            { text: "shout" },
            { text: "the" },
            { text: "people." },
          ],
          translation: "“Vamos matá-lo agora!”, gritam as pessoas.",
        },
        // Sentence 8
        {
          segments: [
            { text: "“No,”" },
            { text: "says" },
            { text: "Saied." },
          ],
          translation: "“Não”, diz Saied.",
        },
        // Sentence 9
        {
          segments: [
            { text: "“The" },
            { text: "leopard" },
            { text: "is" },
            { text: "beautiful." },
            { text: "Please" },
            { text: "give" },
            { text: "him" },
            { text: "to" },
            { text: "me.”" },
          ],
          translation: "“O leopardo é lindo. Por favor, deixem que eu fique com ele.”",
        },
        // Sentence 10
        {
          segments: [
            { text: "“All" },
            { text: "right,”" },
            { text: "says" },
            { text: "Mohammed." },
          ],
          translation: "“Está bem”, diz Mohammed.",
        },
        // Sentence 11
        {
          segments: [
            { text: "“The" },
            { text: "leopard" },
            { text: "is" },
            { text: "yours," },
            { text: "Saied.”" },
          ],
          translation: "“O leopardo é seu, Saied.”",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "Is the leopard dead?",
          options: [
            { option: "Yes, the leopard is dead." },
            { option: "No, he is only sleeping.", isCorrect: true },
          ],
        },
        {
          question: "Why does Saied ask for the leopard?",
          options: [
            { option: "He wants to take the leopard to the marketplace." },
            { option: "He wants to give the leopard to Ahmed." },
            {
              option:
                "He thinks the leopard is beautiful and he wants to save him.",
              isCorrect: true,
            },
          ],
        },
      ],
    },
    {
      id: "page-15",
      title: "Page 15",
      timestamp: "10:11",
      // LISTEN
      localMedia: `${localBase}/page-15.avif`,
      r2: `${imageBase}/page-15.avif`,
      imageAlt: "Saied and Tanza visiting the leopard with their children.",
      mediaPosition: "left",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-15", [
        // Sentence 1
        {
          segments: [
            { text: "Saied" },
            { text: "takes" },
            { text: "the" },
            { text: "leopard" },
            { text: "to" },
            { text: "the" },
            { text: "Animal" },
            { text: "Park" },
            { text: "in" },
            { text: "Nairobi." },
          ],
          translation: "Saied leva o leopardo para o Parque dos Animais, em Nairobi.",
        },
        // Sentence 2
        {
          segments: [
            { text: "Then" },
            { text: "he" },
            { text: "comes" },
            { text: "back" },
            { text: "to" },
            { text: "Sindi." },
          ],
          translation: "Depois, ele volta para Sindi.",
        },
        // Sentence 3
        {
          segments: [
            { text: "Later," },
            { text: "Tanza" },
            { text: "and" },
            { text: "Saied" },
            { text: "get" },
            { text: "married." },
          ],
          translation: "Mais tarde, Tanza e Saied se casam.",
        },
        // Sentence 4
        {
          segments: [
            { text: "Five" },
            { text: "years" },
            { text: "pass." },
          ],
          translation: "Cinco anos se passam.",
        },
        // Sentence 5
        {
          segments: [
            { text: "They" },
            { text: "have" },
            { text: "children" },
            { text: "now—two" },
            { text: "boys" },
            { text: "and" },
            { text: "a" },
            { text: "girl." },
          ],
          translation: "Agora eles têm filhos: dois meninos e uma menina.",
        },
        // Sentence 6
        {
          segments: [
            { text: "They" },
            { text: "are" },
            { text: "very" },
            { text: "happy." },
          ],
          translation: "Eles são muito felizes.",
        },
        // Sentence 7
        {
          segments: [
            { text: "They" },
            { text: "often" },
            { text: "visit" },
            { text: "the" },
            { text: "Animal" },
            { text: "Park" },
            { text: "and" },
            { text: "sometimes" },
            { text: "the" },
            { text: "children" },
            { text: "see" },
            { text: "the" },
            { text: "leopard." },
          ],
          translation: "Eles visitam o Parque dos Animais com frequência, e às vezes as crianças veem o leopardo.",
        },
        // Sentence 8
        {
          segments: [
            { text: "“Tell" },
            { text: "us" },
            { text: "the" },
            { text: "story" },
            { text: "of" },
            { text: "the" },
            { text: "leopard" },
            { text: "and" },
            { text: "the" },
            { text: "lighthouse,”" },
            { text: "say" },
            { text: "the" },
            { text: "children." },
          ],
          translation: "“Conta pra gente a história do leopardo e do farol”, dizem as crianças.",
        },
        // Sentence 9
        {
          segments: [
            { text: "And" },
            { text: "Saied" },
            { text: "tells" },
            { text: "them" },
            { text: "the" },
            { text: "story." },
          ],
          translation: "E Saied conta a história para elas.",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "Where does Saied take the leopard?",
          options: [
            { option: "He takes the leopard to the old lighthouse." },
            {
              option: "He takes the leopard to the Animal Park in Nairobi.",
              isCorrect: true,
            },
            { option: "He takes the leopard to the African mainland." },
          ],
        },
        {
          question: "Who does he marry?",
          options: [
            { option: "He marries a woman from Nairobi." },
            { option: "He marries Mohammed’s sister." },
            { option: "He marries Tanza.", isCorrect: true },
          ],
        },
        {
          question: "Who hears the story five years later?",
          options: [
            { option: "His children hear the story.", isCorrect: true },
            { option: "The people of Sindi hear the story." },
            { option: "The men of the competition hear the story." },
          ],
        },
      ],
    },
    {
      id: "retell-the-story",
      title: "Retell the Story",
      retell: {
        cards: [
          {
            img: `${imageBase}/page-1.avif`,
            alt: "The island of Sindi and its old lighthouse.",
            summary:
              "An old, empty lighthouse stands near the village on the rocks.",
          },
          {
            img: `${imageBase}/page-2.avif`,
            alt: "A leopard swimming from the mainland to Sindi.",
            summary:
              "A hungry leopard swims across the sea from the mainland to Sindi.",
          },
          {
            img: `${imageBase}/page-3.avif`,
            alt: "The leopard running through the crowded marketplace.",
            summary:
              "The leopard runs into the marketplace, so the men throw stones.",
          },
          {
            img: `${imageBase}/page-4.avif`,
            alt: "Villagers chasing the leopard through the streets.",
            summary:
              "The leopard runs along a small road between two high walls.",
          },
          {
            img: `${imageBase}/page-5.avif`,
            alt: "The leopard entering the old lighthouse.",
            summary:
              "The leopard runs through an open door and up the lighthouse stairs.",
          },
          {
            img: `${imageBase}/page-6.avif`,
            alt: "The villagers seeing the leopard at the top of the lighthouse.",
            summary:
              "The people see the leopard high up at the top of the lighthouse.",
          },
          {
            img: `${imageBase}/page-7.avif`,
            alt: "The leopard and villagers waiting outside the lighthouse.",
            summary:
              "The leopard stays in the lighthouse for three days and nights.",
          },
          {
            img: `${imageBase}/page-8.avif`,
            alt: "Mohammed announcing a competition to the people of Sindi.",
            summary:
              "Mohammed announces a competition to kill the leopard, and the winner can marry Tanza.",
          },
          {
            img: `${imageBase}/page-9.avif`,
            alt: "Ahmed firing his gun at the leopard.",
            summary:
              "Ahmed fires his gun, but the leopard does not fall off the wall.",
          },
          {
            img: `${imageBase}/page-10.avif`,
            alt: "Jamal tying a goat near the lighthouse stairs.",
            summary: "Jamal ties a goat to the bottom of the stairs and waits.",
          },
          {
            img: `${imageBase}/page-11.avif`,
            alt: "The goat escaping as the leopard comes down the stairs.",
            summary:
              "The goat breaks the rope and runs away, so the leopard goes back up.",
          },
          {
            img: `${imageBase}/page-12.avif`,
            alt: "A quiet young man showing Mohammed a tranquilizer dart.",
            summary: "A quiet young man puts a dart into his gun.",
          },
          {
            img: `${imageBase}/page-13.avif`,
            alt: "Saied firing the dart at the leopard.",
            summary:
              "Saied fires the dart, but nothing happens, so he says to wait.",
          },
          {
            img: `${imageBase}/page-14.avif`,
            alt: "Saied protecting the sleeping leopard from the villagers.",
            summary:
              "The leopard is only sleeping, and Saied asks to keep him.",
          },
          {
            img: `${imageBase}/page-15.avif`,
            alt: "Saied and Tanza visiting the leopard with their children.",
            summary:
              "Saied takes the leopard to the Animal Park and later marries Tanza.",
          },
        ],
      },
    },
  ] satisfies AudiobookSection[],
};
