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
      prose: `Sindi is an island in East Africa. It has beautiful beaches with white sand. The sea is clear and blue. There are lovely trees and flowers in Sindi. There is also a small village with white houses. An old lighthouse stands near the village on the rocks by the sea. This lighthouse is empty now. Sometimes children from the village play in the lighthouse.`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-1", [
        // Sentence 1
        {
          segments: [
            { word: "Sindi" },
            { word: "is" },
            { word: "an" },
            { word: "island" },
            { word: "in" },
            { word: "East" },
            { word: "Africa." },
          ],
          translation: "Sindi é uma ilha na África Oriental.",
        },
        // Sentence 2
        {
          segments: [
            { word: "It" },
            { word: "has" },
            { word: "beautiful" },
            { word: "beaches" },
            { word: "with" },
            { word: "white" },
            { word: "sand." },
          ],
          translation: "Tem praias lindas de areia branca.",
        },
        // Sentence 3
        {
          segments: [
            { word: "The" },
            { word: "sea" },
            { word: "is" },
            { word: "clear" },
            { word: "and" },
            { word: "blue." },
          ],
          translation: "O mar é cristalino e azul.",
        },
        // Sentence 4
        {
          segments: [
            { word: "There" },
            { word: "are" },
            { word: "lovely" },
            { word: "trees" },
            { word: "and" },
            { word: "flowers" },
            { word: "in" },
            { word: "Sindi." },
          ],
          translation: "Em Sindi, há árvores e flores encantadoras.",
        },
        // Sentence 5
        {
          segments: [
            { word: "There" },
            { word: "is" },
            { word: "also" },
            { word: "a" },
            { word: "small" },
            { word: "village" },
            { word: "with" },
            { word: "white" },
            { word: "houses." },
          ],
          translation: "Há também uma pequena vila com casas brancas.",
        },
        // Sentence 6
        {
          segments: [
            { word: "An" },
            { word: "old" },
            { word: "lighthouse" },
            { word: "stands" },
            { word: "near" },
            { word: "the" },
            { word: "village" },
            { word: "on" },
            { word: "the" },
            { word: "rocks" },
            { word: "by" },
            { word: "the" },
            { word: "sea." },
          ],
          translation: "Um farol antigo fica perto da vila, sobre as rochas à beira-mar.",
        },
        // Sentence 7
        {
          segments: [
            { word: "This" },
            { word: "lighthouse" },
            { word: "is" },
            { word: "empty" },
            { word: "now." },
          ],
          translation: "Esse farol está vazio agora.",
        },
        // Sentence 8
        {
          segments: [
            { word: "Sometimes" },
            { word: "children" },
            { word: "from" },
            { word: "the" },
            { word: "village" },
            { word: "play" },
            { word: "in" },
            { word: "the" },
            { word: "lighthouse." },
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
      prose: `Sindi lies about five hundred metres from the mainland of Africa. A lot of animals live on the mainland—monkeys, elephants, and leopards. One day a leopard swims across the sea to Sindi. The leopard is very hungry and he is looking for food. He swims quickly. He comes to the beach and gets out of the water. Then he walks along the road to the village.`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-2", [
        // Sentence 1
        {
          segments: [
            { word: "Sindi" },
            { word: "lies" },
            { word: "about" },
            { word: "five" },
            { word: "hundred" },
            { word: "metres" },
            { word: "from" },
            { word: "the" },
            { word: "mainland" },
            { word: "of" },
            { word: "Africa." },
          ],
          translation: "Sindi fica a cerca de quinhentos metros do continente africano.",
        },
        // Sentence 2
        {
          segments: [
            { word: "A" },
            { word: "lot" },
            { word: "of" },
            { word: "animals" },
            { word: "live" },
            { word: "on" },
            { word: "the" },
            { word: "mainland—monkeys," },
            { word: "elephants," },
            { word: "and" },
            { word: "leopards." },
          ],
          translation: "Muitos animais vivem no continente: macacos, elefantes e leopardos.",
        },
        // Sentence 3
        {
          segments: [
            { word: "One" },
            { word: "day" },
            { word: "a" },
            { word: "leopard" },
            { word: "swims" },
            { word: "across" },
            { word: "the" },
            { word: "sea" },
            { word: "to" },
            { word: "Sindi." },
          ],
          translation: "Um dia, um leopardo atravessa o mar a nado até Sindi.",
        },
        // Sentence 4
        {
          segments: [
            { word: "The" },
            { word: "leopard" },
            { word: "is" },
            { word: "very" },
            { word: "hungry" },
            { word: "and" },
            { word: "he" },
            { word: "is" },
            { word: "looking" },
            { word: "for" },
            { word: "food." },
          ],
          translation: "O leopardo está com muita fome e procura comida.",
        },
        // Sentence 5
        {
          segments: [
            { word: "He" },
            { word: "swims" },
            { word: "quickly." },
          ],
          translation: "Ele nada rápido.",
        },
        // Sentence 6
        {
          segments: [
            { word: "He" },
            { word: "comes" },
            { word: "to" },
            { word: "the" },
            { word: "beach" },
            { word: "and" },
            { word: "gets" },
            { word: "out" },
            { word: "of" },
            { word: "the" },
            { word: "water." },
          ],
          translation: "Ele chega à praia e sai da água.",
        },
        // Sentence 7
        {
          segments: [
            { word: "Then" },
            { word: "he" },
            { word: "walks" },
            { word: "along" },
            { word: "the" },
            { word: "road" },
            { word: "to" },
            { word: "the" },
            { word: "village." },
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
      prose: `There is a marketplace in the village. Many people with small children are shopping in the market. They are buying meat, vegetables, and fruit. Suddenly, the hungry leopard runs into the marketplace. The people see him. Children cry and men throw stones. Some of the stones hit the leopard. He runs out of the market.`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-3", [
        // Sentence 1
        {
          segments: [
            { word: "There" },
            { word: "is" },
            { word: "a" },
            { word: "marketplace" },
            { word: "in" },
            { word: "the" },
            { word: "village." },
          ],
          translation: "Há uma feira na vila.",
        },
        // Sentence 2
        {
          segments: [
            { word: "Many" },
            { word: "people" },
            { word: "with" },
            { word: "small" },
            { word: "children" },
            { word: "are" },
            { word: "shopping" },
            { word: "in" },
            { word: "the" },
            { word: "market." },
          ],
          translation: "Muitas pessoas com crianças pequenas fazem compras na feira.",
        },
        // Sentence 3
        {
          segments: [
            { word: "They" },
            { word: "are" },
            { word: "buying" },
            { word: "meat," },
            { word: "vegetables," },
            { word: "and" },
            { word: "fruit." },
          ],
          translation: "Estão comprando carne, legumes e frutas.",
        },
        // Sentence 4
        {
          segments: [
            { word: "Suddenly," },
            { word: "the" },
            { word: "hungry" },
            { word: "leopard" },
            { word: "runs" },
            { word: "into" },
            { word: "the" },
            { word: "marketplace." },
          ],
          translation: "De repente, o leopardo faminto entra correndo na feira.",
        },
        // Sentence 5
        {
          segments: [
            { word: "The" },
            { word: "people" },
            { word: "see" },
            { word: "him." },
          ],
          translation: "As pessoas o veem.",
        },
        // Sentence 6
        {
          segments: [
            { word: "Children" },
            { word: "cry" },
            { word: "and" },
            { word: "men" },
            { word: "throw" },
            { word: "stones." },
          ],
          translation: "As crianças choram e os homens atiram pedras.",
        },
        // Sentence 7
        {
          segments: [
            { word: "Some" },
            { word: "of" },
            { word: "the" },
            { word: "stones" },
            { word: "hit" },
            { word: "the" },
            { word: "leopard." },
          ],
          translation: "Algumas pedras atingem o leopardo.",
        },
        // Sentence 8
        {
          segments: [
            { word: "He" },
            { word: "runs" },
            { word: "out" },
            { word: "of" },
            { word: "the" },
            { word: "market." },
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
      prose: `The leopard runs through the streets of the village. Behind him, the people are following and throwing stones. They are very angry. They do not want a leopard in their village. The leopard is very tired now. But where can he run? He sees a small road between two high walls. He turns and runs along this road. The people follow him.`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-4", [
        // Sentence 1
        {
          segments: [
            { word: "The" },
            { word: "leopard" },
            { word: "runs" },
            { word: "through" },
            { word: "the" },
            { word: "streets" },
            { word: "of" },
            { word: "the" },
            { word: "village." },
          ],
          translation: "O leopardo corre pelas ruas da vila.",
        },
        // Sentence 2
        {
          segments: [
            { word: "Behind" },
            { word: "him," },
            { word: "the" },
            { word: "people" },
            { word: "are" },
            { word: "following" },
            { word: "and" },
            { word: "throwing" },
            { word: "stones." },
          ],
          translation: "Atrás dele, as pessoas o seguem e atiram pedras.",
        },
        // Sentence 3
        {
          segments: [
            { word: "They" },
            { word: "are" },
            { word: "very" },
            { word: "angry." },
          ],
          translation: "Todos estão muito furiosos.",
        },
        // Sentence 4
        {
          segments: [
            { word: "They" },
            { word: "do" },
            { word: "not" },
            { word: "want" },
            { word: "a" },
            { word: "leopard" },
            { word: "in" },
            { word: "their" },
            { word: "village." },
          ],
          translation: "Não querem um leopardo na vila deles.",
        },
        // Sentence 5
        {
          segments: [
            { word: "The" },
            { word: "leopard" },
            { word: "is" },
            { word: "very" },
            { word: "tired" },
            { word: "now." },
          ],
          translation: "O leopardo está exausto agora.",
        },
        // Sentence 6
        {
          segments: [
            { word: "But" },
            { word: "where" },
            { word: "can" },
            { word: "he" },
            { word: "run?" },
          ],
          translation: "Mas para onde ele pode correr?",
        },
        // Sentence 7
        {
          segments: [
            { word: "He" },
            { word: "sees" },
            { word: "a" },
            { word: "small" },
            { word: "road" },
            { word: "between" },
            { word: "two" },
            { word: "high" },
            { word: "walls." },
          ],
          translation: "Ele vê um caminho estreito entre dois muros altos.",
        },
        // Sentence 8
        {
          segments: [
            { word: "He" },
            { word: "turns" },
            { word: "and" },
            { word: "runs" },
            { word: "along" },
            { word: "this" },
            { word: "road." },
          ],
          translation: "Ele vira e corre por esse caminho.",
        },
        // Sentence 9
        {
          segments: [
            { word: "The" },
            { word: "people" },
            { word: "follow" },
            { word: "him." },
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
      prose: `The leopard runs quickly along the road. He cannot see over the walls. He cannot go back and there is no way out. Suddenly, he sees a tall building. The door of this building is open. He runs through the door. Then he stops. What now? The people are coming. He sees some stairs. He runs up the stairs—up into the building. The building is the old lighthouse.`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-5", [
        // Sentence 1
        {
          segments: [
            { word: "The" },
            { word: "leopard" },
            { word: "runs" },
            { word: "quickly" },
            { word: "along" },
            { word: "the" },
            { word: "road." },
          ],
          translation: "O leopardo corre rápido pelo caminho.",
        },
        // Sentence 2
        {
          segments: [
            { word: "He" },
            { word: "cannot" },
            { word: "see" },
            { word: "over" },
            { word: "the" },
            { word: "walls." },
          ],
          translation: "Não consegue enxergar por cima dos muros.",
        },
        // Sentence 3
        {
          segments: [
            { word: "He" },
            { word: "cannot" },
            { word: "go" },
            { word: "back" },
            { word: "and" },
            { word: "there" },
            { word: "is" },
            { word: "no" },
            { word: "way" },
            { word: "out." },
          ],
          translation: "Não pode voltar e não há saída.",
        },
        // Sentence 4
        {
          segments: [
            { word: "Suddenly," },
            { word: "he" },
            { word: "sees" },
            { word: "a" },
            { word: "tall" },
            { word: "building." },
          ],
          translation: "De repente, ele vê um prédio alto.",
        },
        // Sentence 5
        {
          segments: [
            { word: "The" },
            { word: "door" },
            { word: "of" },
            { word: "this" },
            { word: "building" },
            { word: "is" },
            { word: "open." },
          ],
          translation: "A porta desse prédio está aberta.",
        },
        // Sentence 6
        {
          segments: [
            { word: "He" },
            { word: "runs" },
            { word: "through" },
            { word: "the" },
            { word: "door." },
          ],
          translation: "Ele entra correndo pela porta.",
        },
        // Sentence 7
        {
          segments: [
            { word: "Then" },
            { word: "he" },
            { word: "stops." },
          ],
          translation: "Então, ele para.",
        },
        // Sentence 8
        {
          segments: [
            { word: "What" },
            { word: "now?" },
          ],
          translation: "E agora?",
        },
        // Sentence 9
        {
          segments: [
            { word: "The" },
            { word: "people" },
            { word: "are" },
            { word: "coming." },
          ],
          translation: "As pessoas estão vindo.",
        },
        // Sentence 10
        {
          segments: [
            { word: "He" },
            { word: "sees" },
            { word: "some" },
            { word: "stairs." },
          ],
          translation: "Ele vê uma escada.",
        },
        // Sentence 11
        {
          segments: [
            { word: "He" },
            { word: "runs" },
            { word: "up" },
            { word: "the" },
            { word: "stairs—up" },
            { word: "into" },
            { word: "the" },
            { word: "building." },
          ],
          translation: "Ele sobe a escada correndo, para dentro do prédio.",
        },
        // Sentence 12
        {
          segments: [
            { word: "The" },
            { word: "building" },
            { word: "is" },
            { word: "the" },
            { word: "old" },
            { word: "lighthouse." },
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
      prose: `Then the people stop running. “What's happening?” they ask. “Where is the leopard?” Then one man looks up at the lighthouse. “Look!” he says. “The leopard is in the lighthouse!” The people look up. They can see the leopard high up on the wall at the top of the lighthouse. The leopard looks down at the people. The people look up at the leopard.`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-6", [
        // Sentence 1
        {
          segments: [
            { word: "Then" },
            { word: "the" },
            { word: "people" },
            { word: "stop" },
            { word: "running." },
          ],
          translation: "Então, as pessoas param de correr.",
        },
        // Sentence 2
        {
          segments: [
            { word: "“What’s" },
            { word: "happening?”" },
            { word: "they" },
            { word: "ask." },
          ],
          translation: "“O que está acontecendo?”, perguntam.",
        },
        // Sentence 3
        {
          segments: [
            { word: "“Where" },
            { word: "is" },
            { word: "the" },
            { word: "leopard?”" },
          ],
          translation: "“Onde está o leopardo?”",
        },
        // Sentence 4
        {
          segments: [
            { word: "Then" },
            { word: "one" },
            { word: "man" },
            { word: "looks" },
            { word: "up" },
            { word: "at" },
            { word: "the" },
            { word: "lighthouse." },
          ],
          translation: "Então, um homem olha para o alto do farol.",
        },
        // Sentence 5
        {
          segments: [
            { word: "“Look!”" },
            { word: "he" },
            { word: "says." },
          ],
          translation: "“Olhem!”, diz ele.",
        },
        // Sentence 6
        {
          segments: [
            { word: "“The" },
            { word: "leopard" },
            { word: "is" },
            { word: "in" },
            { word: "the" },
            { word: "lighthouse!”" },
          ],
          translation: "“O leopardo está no farol!”",
        },
        // Sentence 7
        {
          segments: [
            { word: "The" },
            { word: "people" },
            { word: "look" },
            { word: "up." },
          ],
          translation: "As pessoas olham para cima.",
        },
        // Sentence 8
        {
          segments: [
            { word: "They" },
            { word: "can" },
            { word: "see" },
            { word: "the" },
            { word: "leopard" },
            { word: "high" },
            { word: "up" },
            { word: "on" },
            { word: "the" },
            { word: "wall" },
            { word: "at" },
            { word: "the" },
            { word: "top" },
            { word: "of" },
            { word: "the" },
            { word: "lighthouse." },
          ],
          translation: "Conseguem ver o leopardo lá no alto, na parede do topo do farol.",
        },
        // Sentence 9
        {
          segments: [
            { word: "The" },
            { word: "leopard" },
            { word: "looks" },
            { word: "down" },
            { word: "at" },
            { word: "the" },
            { word: "people." },
          ],
          translation: "O leopardo olha para as pessoas lá embaixo.",
        },
        // Sentence 10
        {
          segments: [
            { word: "The" },
            { word: "people" },
            { word: "look" },
            { word: "up" },
            { word: "at" },
            { word: "the" },
            { word: "leopard." },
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
      prose: `The leopard stays in the lighthouse for three days and nights. He has no food or water, but he does not come down the stairs. “What now?” ask the people. “How can we get the leopard out of the lighthouse?” They talk and talk. But they do not go into the lighthouse. The people watch the leopard. The leopard watches the people. The people wait and the leopard waits.`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-7", [
        // Sentence 1
        {
          segments: [
            { word: "The" },
            { word: "leopard" },
            { word: "stays" },
            { word: "in" },
            { word: "the" },
            { word: "lighthouse" },
            { word: "for" },
            { word: "three" },
            { word: "days" },
            { word: "and" },
            { word: "nights." },
          ],
          translation: "O leopardo fica no farol por três dias e três noites.",
        },
        // Sentence 2
        {
          segments: [
            { word: "He" },
            { word: "has" },
            { word: "no" },
            { word: "food" },
            { word: "or" },
            { word: "water," },
            { word: "but" },
            { word: "he" },
            { word: "does" },
            { word: "not" },
            { word: "come" },
            { word: "down" },
            { word: "the" },
            { word: "stairs." },
          ],
          translation: "Ele não tem comida nem água, mas não desce a escada.",
        },
        // Sentence 3
        {
          segments: [
            { word: "“What" },
            { word: "now?”" },
            { word: "ask" },
            { word: "the" },
            { word: "people." },
          ],
          translation: "“E agora?”, perguntam as pessoas.",
        },
        // Sentence 4
        {
          segments: [
            { word: "“How" },
            { word: "can" },
            { word: "we" },
            { word: "get" },
            { word: "the" },
            { word: "leopard" },
            { word: "out" },
            { word: "of" },
            { word: "the" },
            { word: "lighthouse?”" },
          ],
          translation: "“Como vamos tirar o leopardo do farol?”",
        },
        // Sentence 5
        {
          segments: [
            { word: "They" },
            { word: "talk" },
            { word: "and" },
            { word: "talk." },
          ],
          translation: "Eles conversam e conversam.",
        },
        // Sentence 6
        {
          segments: [
            { word: "But" },
            { word: "they" },
            { word: "do" },
            { word: "not" },
            { word: "go" },
            { word: "into" },
            { word: "the" },
            { word: "lighthouse." },
          ],
          translation: "Mas não entram no farol.",
        },
        // Sentence 7
        {
          segments: [
            { word: "The" },
            { word: "people" },
            { word: "watch" },
            { word: "the" },
            { word: "leopard." },
          ],
          translation: "As pessoas observam o leopardo.",
        },
        // Sentence 8
        {
          segments: [
            { word: "The" },
            { word: "leopard" },
            { word: "watches" },
            { word: "the" },
            { word: "people." },
          ],
          translation: "O leopardo observa as pessoas.",
        },
        // Sentence 9
        {
          segments: [
            { word: "The" },
            { word: "people" },
            { word: "wait" },
            { word: "and" },
            { word: "the" },
            { word: "leopard" },
            { word: "waits." },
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
      prose: `The Head Man of Sindi is called Mohammed. Mohammed has a beautiful daughter, Tanza. “What can we do?” the people ask Mohammed. “The leopard is very hungry and can kill our children. We must catch him. But how?” Mohammed thinks. Then he says, “Let the men of Sindi have a competition. The competition is to kill the leopard. The winner can marry Tanza.”`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-8", [
        // Sentence 1
        {
          segments: [
            { word: "The" },
            { word: "Head" },
            { word: "Man" },
            { word: "of" },
            { word: "Sindi" },
            { word: "is" },
            { word: "called" },
            { word: "Mohammed." },
          ],
          translation: "O chefe de Sindi se chama Mohammed.",
        },
        // Sentence 2
        {
          segments: [
            { word: "Mohammed" },
            { word: "has" },
            { word: "a" },
            { word: "beautiful" },
            { word: "daughter," },
            { word: "Tanza." },
          ],
          translation: "Mohammed tem uma filha linda, Tanza.",
        },
        // Sentence 3
        {
          segments: [
            { word: "“What" },
            { word: "can" },
            { word: "we" },
            { word: "do?”" },
            { word: "the" },
            { word: "people" },
            { word: "ask" },
            { word: "Mohammed." },
          ],
          translation: "“O que podemos fazer?”, perguntam as pessoas a Mohammed.",
        },
        // Sentence 4
        {
          segments: [
            { word: "“The" },
            { word: "leopard" },
            { word: "is" },
            { word: "very" },
            { word: "hungry" },
            { word: "and" },
            { word: "can" },
            { word: "kill" },
            { word: "our" },
            { word: "children." },
            { word: "We" },
            { word: "must" },
            { word: "catch" },
            { word: "him." },
            { word: "But" },
            { word: "how?”" },
            { word: "Mohammed" },
            { word: "thinks." },
          ],
          translation: "“O leopardo está com muita fome e pode matar nossas crianças. Precisamos pegá-lo. Mas como?”, pensa Mohammed.",
        },
        // Sentence 5
        {
          segments: [
            { word: "Then" },
            { word: "he" },
            { word: "says," },
            { word: "“Let" },
            { word: "the" },
            { word: "men" },
            { word: "of" },
            { word: "Sindi" },
            { word: "have" },
            { word: "a" },
            { word: "competition." },
            { word: "The" },
            { word: "competition" },
            { word: "is" },
            { word: "to" },
            { word: "kill" },
            { word: "the" },
            { word: "leopard." },
            { word: "The" },
            { word: "winner" },
            { word: "can" },
            { word: "marry" },
            { word: "Tanza.”" },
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
      prose: `Many men in Sindi are in love with Tanza. One man is called Ahmed. Ahmed has a big house and lots of animals, but he is old and Tanza does not like him. Ahmed has a gun. He brings the gun to the lighthouse. The leopard is high up on the walls of the lighthouse. Ahmed fires the gun. Bang! But the leopard does not fall off the wall. Tanza is very happy.`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-9", [
        // Sentence 1
        {
          segments: [
            { word: "Many" },
            { word: "men" },
            { word: "in" },
            { word: "Sindi" },
            { word: "are" },
            { word: "in" },
            { word: "love" },
            { word: "with" },
            { word: "Tanza." },
          ],
          translation: "Muitos homens em Sindi estão apaixonados por Tanza.",
        },
        // Sentence 2
        {
          segments: [
            { word: "One" },
            { word: "man" },
            { word: "is" },
            { word: "called" },
            { word: "Ahmed." },
          ],
          translation: "Um homem se chama Ahmed.",
        },
        // Sentence 3
        {
          segments: [
            { word: "Ahmed" },
            { word: "has" },
            { word: "a" },
            { word: "big" },
            { word: "house" },
            { word: "and" },
            { word: "lots" },
            { word: "of" },
            { word: "animals," },
            { word: "but" },
            { word: "he" },
            { word: "is" },
            { word: "old" },
            { word: "and" },
            { word: "Tanza" },
            { word: "does" },
            { word: "not" },
            { word: "like" },
            { word: "him." },
          ],
          translation: "Ahmed tem uma casa grande e muitos animais, mas é velho, e Tanza não gosta dele.",
        },
        // Sentence 4
        {
          segments: [
            { word: "Ahmed" },
            { word: "has" },
            { word: "a" },
            { word: "gun." },
          ],
          translation: "Ahmed tem uma arma.",
        },
        // Sentence 5
        {
          segments: [
            { word: "He" },
            { word: "brings" },
            { word: "the" },
            { word: "gun" },
            { word: "to" },
            { word: "the" },
            { word: "lighthouse." },
          ],
          translation: "Ele leva a arma até o farol.",
        },
        // Sentence 6
        {
          segments: [
            { word: "The" },
            { word: "leopard" },
            { word: "is" },
            { word: "high" },
            { word: "up" },
            { word: "on" },
            { word: "the" },
            { word: "walls" },
            { word: "of" },
            { word: "the" },
            { word: "lighthouse." },
          ],
          translation: "O leopardo está bem lá no alto, nas paredes do farol.",
        },
        // Sentence 7
        {
          segments: [
            { word: "Ahmed" },
            { word: "fires" },
            { word: "the" },
            { word: "gun." },
          ],
          translation: "Ahmed dispara a arma.",
        },
        // Sentence 8
        {
          segments: [
            { word: "Bang!" },
          ],
          translation: "Bang!",
        },
        // Sentence 9
        {
          segments: [
            { word: "But" },
            { word: "the" },
            { word: "leopard" },
            { word: "does" },
            { word: "not" },
            { word: "fall" },
            { word: "off" },
            { word: "the" },
            { word: "wall." },
          ],
          translation: "Mas o leopardo não cai da parede.",
        },
        // Sentence 10
        {
          segments: [
            { word: "Tanza" },
            { word: "is" },
            { word: "very" },
            { word: "happy." },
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
      prose: `There is a young man called Jamal. Jamal is big and strong. But he talks a lot and Tanza does not like him. Now Jamal says, “I can kill the leopard. I can kill him with my knife.” He brings a goat and some rope to the lighthouse. The leopard is at the top of the lighthouse. Jamal ties the goat to the bottom of the stairs. Then he waits.`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-10", [
        // Sentence 1
        {
          segments: [
            { word: "There" },
            { word: "is" },
            { word: "a" },
            { word: "young" },
            { word: "man" },
            { word: "called" },
            { word: "Jamal." },
          ],
          translation: "Há um jovem chamado Jamal.",
        },
        // Sentence 2
        {
          segments: [
            { word: "Jamal" },
            { word: "is" },
            { word: "big" },
            { word: "and" },
            { word: "strong." },
          ],
          translation: "Jamal é grande e forte.",
        },
        // Sentence 3
        {
          segments: [
            { word: "But" },
            { word: "he" },
            { word: "talks" },
            { word: "a" },
            { word: "lot" },
            { word: "and" },
            { word: "Tanza" },
            { word: "does" },
            { word: "not" },
            { word: "like" },
            { word: "him." },
          ],
          translation: "Mas ele fala demais, e Tanza não gosta dele.",
        },
        // Sentence 4
        {
          segments: [
            { word: "Now" },
            { word: "Jamal" },
            { word: "says," },
            { word: "“I" },
            { word: "can" },
            { word: "kill" },
            { word: "the" },
            { word: "leopard." },
            { word: "I" },
            { word: "can" },
            { word: "kill" },
            { word: "him" },
            { word: "with" },
            { word: "my" },
            { word: "knife.”" },
          ],
          translation: "Agora Jamal diz: “Eu posso matar o leopardo. Posso matá-lo com a minha faca.”",
        },
        // Sentence 5
        {
          segments: [
            { word: "He" },
            { word: "brings" },
            { word: "a" },
            { word: "goat" },
            { word: "and" },
            { word: "some" },
            { word: "rope" },
            { word: "to" },
            { word: "the" },
            { word: "lighthouse." },
          ],
          translation: "Ele leva uma cabra e uma corda até o farol.",
        },
        // Sentence 6
        {
          segments: [
            { word: "The" },
            { word: "leopard" },
            { word: "is" },
            { word: "at" },
            { word: "the" },
            { word: "top" },
            { word: "of" },
            { word: "the" },
            { word: "lighthouse." },
          ],
          translation: "O leopardo está no topo do farol.",
        },
        // Sentence 7
        {
          segments: [
            { word: "Jamal" },
            { word: "ties" },
            { word: "the" },
            { word: "goat" },
            { word: "to" },
            { word: "the" },
            { word: "bottom" },
            { word: "of" },
            { word: "the" },
            { word: "stairs." },
          ],
          translation: "Jamal amarra a cabra no pé da escada.",
        },
        // Sentence 8
        {
          segments: [
            { word: "Then" },
            { word: "he" },
            { word: "waits." },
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
      prose: `The leopard is very hungry. He can smell the goat. It smells good. At last, the leopard comes down the stairs. He sees the goat but he does not see Jamal. Now the goat can see the leopard. He pulls and pulls at the rope. The rope breaks and the goat runs away. The leopard turns and runs back up the stairs. Jamal is very angry but Tanza is happy.`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-11", [
        // Sentence 1
        {
          segments: [
            { word: "The" },
            { word: "leopard" },
            { word: "is" },
            { word: "very" },
            { word: "hungry." },
          ],
          translation: "O leopardo está com muita fome.",
        },
        // Sentence 2
        {
          segments: [
            { word: "He" },
            { word: "can" },
            { word: "smell" },
            { word: "the" },
            { word: "goat." },
          ],
          translation: "Ele sente o cheiro da cabra.",
        },
        // Sentence 3
        {
          segments: [
            { word: "It" },
            { word: "smells" },
            { word: "good." },
          ],
          translation: "Cheira bem.",
        },
        // Sentence 4
        {
          segments: [
            { word: "At" },
            { word: "last," },
            { word: "the" },
            { word: "leopard" },
            { word: "comes" },
            { word: "down" },
            { word: "the" },
            { word: "stairs." },
          ],
          translation: "Por fim, o leopardo desce a escada.",
        },
        // Sentence 5
        {
          segments: [
            { word: "He" },
            { word: "sees" },
            { word: "the" },
            { word: "goat" },
            { word: "but" },
            { word: "he" },
            { word: "does" },
            { word: "not" },
            { word: "see" },
            { word: "Jamal." },
          ],
          translation: "Ele vê a cabra, mas não vê Jamal.",
        },
        // Sentence 6
        {
          segments: [
            { word: "Now" },
            { word: "the" },
            { word: "goat" },
            { word: "can" },
            { word: "see" },
            { word: "the" },
            { word: "leopard." },
          ],
          translation: "Agora, a cabra consegue ver o leopardo.",
        },
        // Sentence 7
        {
          segments: [
            { word: "He" },
            { word: "pulls" },
            { word: "and" },
            { word: "pulls" },
            { word: "at" },
            { word: "the" },
            { word: "rope." },
          ],
          translation: "Ela puxa e puxa a corda.",
        },
        // Sentence 8
        {
          segments: [
            { word: "The" },
            { word: "rope" },
            { word: "breaks" },
            { word: "and" },
            { word: "the" },
            { word: "goat" },
            { word: "runs" },
            { word: "away." },
          ],
          translation: "A corda arrebenta, e a cabra foge.",
        },
        // Sentence 9
        {
          segments: [
            { word: "The" },
            { word: "leopard" },
            { word: "turns" },
            { word: "and" },
            { word: "runs" },
            { word: "back" },
            { word: "up" },
            { word: "the" },
            { word: "stairs." },
          ],
          translation: "O leopardo vira e volta a subir a escada correndo.",
        },
        // Sentence 10
        {
          segments: [
            { word: "Jamal" },
            { word: "is" },
            { word: "very" },
            { word: "angry" },
            { word: "but" },
            { word: "Tanza" },
            { word: "is" },
            { word: "happy." },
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
      prose: `“What now?” asks Mohammed. “Perhaps I can help,” says a quiet young man. He has a gun but it is not like Ahmed's gun. He also has something in his hand. “What's that?” asks Mohammed. “It's a dart,” says the young man. “I can shoot the dart into the leopard with the gun.” “And then what happens?” asks Mohammed. “Watch,” says the young man. He puts the dart into the gun.`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-12", [
        // Sentence 1
        {
          segments: [
            { word: "“What" },
            { word: "now?”" },
            { word: "asks" },
            { word: "Mohammed." },
          ],
          translation: "“E agora?”, pergunta Mohammed.",
        },
        // Sentence 2
        {
          segments: [
            { word: "“Perhaps" },
            { word: "I" },
            { word: "can" },
            { word: "help,”" },
            { word: "says" },
            { word: "a" },
            { word: "quiet" },
            { word: "young" },
            { word: "man." },
          ],
          translation: "“Talvez eu possa ajudar”, diz um jovem calado.",
        },
        // Sentence 3
        {
          segments: [
            { word: "He" },
            { word: "has" },
            { word: "a" },
            { word: "gun" },
            { word: "but" },
            { word: "it" },
            { word: "is" },
            { word: "not" },
            { word: "like" },
            { word: "Ahmed’s" },
            { word: "gun." },
          ],
          translation: "Ele tem uma arma, mas ela não é como a de Ahmed.",
        },
        // Sentence 4
        {
          segments: [
            { word: "He" },
            { word: "also" },
            { word: "has" },
            { word: "something" },
            { word: "in" },
            { word: "his" },
            { word: "hand." },
          ],
          translation: "Ele também tem algo na mão.",
        },
        // Sentence 5
        {
          segments: [
            { word: "“What’s" },
            { word: "that?”" },
            { word: "asks" },
            { word: "Mohammed." },
          ],
          translation: "“O que é isso?”, pergunta Mohammed.",
        },
        // Sentence 6
        {
          segments: [
            { word: "“It’s" },
            { word: "a" },
            { word: "dart,”" },
            { word: "says" },
            { word: "the" },
            { word: "young" },
            { word: "man." },
          ],
          translation: "“É um dardo”, diz o jovem.",
        },
        // Sentence 7
        {
          segments: [
            { word: "“I" },
            { word: "can" },
            { word: "shoot" },
            { word: "the" },
            { word: "dart" },
            { word: "into" },
            { word: "the" },
            { word: "leopard" },
            { word: "with" },
            { word: "the" },
            { word: "gun.”" },
          ],
          translation: "“Consigo disparar o dardo contra o leopardo com a arma.”",
        },
        // Sentence 8
        {
          segments: [
            { word: "“And" },
            { word: "then" },
            { word: "what" },
            { word: "happens?”" },
            { word: "asks" },
            { word: "Mohammed." },
          ],
          translation: "“E depois, o que acontece?”, pergunta Mohammed.",
        },
        // Sentence 9
        {
          segments: [
            { word: "“Watch,”" },
            { word: "says" },
            { word: "the" },
            { word: "young" },
            { word: "man." },
          ],
          translation: "“Preste atenção”, diz o jovem.",
        },
        // Sentence 10
        {
          segments: [
            { word: "He" },
            { word: "puts" },
            { word: "the" },
            { word: "dart" },
            { word: "into" },
            { word: "the" },
            { word: "gun." },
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
      prose: `Tanza looks at the young man. He has nice eyes and a kind face. “What's your name?” she asks. “Saied,” says the young man. He smiles at her. Tanza smiles, too. She likes him. The leopard is on the lighthouse wall. Saied holds his gun and fires. Pop! But nothing happens. The leopard does not fall off the wall. Ahmed and Jamal are laughing. “Wait,” says Saied. Fifteen minutes pass.`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-13", [
        // Sentence 1
        {
          segments: [
            { word: "Tanza" },
            { word: "looks" },
            { word: "at" },
            { word: "the" },
            { word: "young" },
            { word: "man." },
          ],
          translation: "Tanza olha para o jovem.",
        },
        // Sentence 2
        {
          segments: [
            { word: "He" },
            { word: "has" },
            { word: "nice" },
            { word: "eyes" },
            { word: "and" },
            { word: "a" },
            { word: "kind" },
            { word: "face." },
          ],
          translation: "Ele tem olhos bonitos e um rosto gentil.",
        },
        // Sentence 3
        {
          segments: [
            { word: "“What’s" },
            { word: "your" },
            { word: "name?”" },
            { word: "she" },
            { word: "asks." },
          ],
          translation: "“Qual é o seu nome?”, pergunta ela.",
        },
        // Sentence 4
        {
          segments: [
            { word: "“Saied,”" },
            { word: "says" },
            { word: "the" },
            { word: "young" },
            { word: "man." },
          ],
          translation: "“Saied”, diz o jovem.",
        },
        // Sentence 5
        {
          segments: [
            { word: "He" },
            { word: "smiles" },
            { word: "at" },
            { word: "her." },
          ],
          translation: "Ele sorri para ela.",
        },
        // Sentence 6
        {
          segments: [
            { word: "Tanza" },
            { word: "smiles," },
            { word: "too." },
          ],
          translation: "Tanza também sorri.",
        },
        // Sentence 7
        {
          segments: [
            { word: "She" },
            { word: "likes" },
            { word: "him." },
          ],
          translation: "Ela gosta dele.",
        },
        // Sentence 8
        {
          segments: [
            { word: "The" },
            { word: "leopard" },
            { word: "is" },
            { word: "on" },
            { word: "the" },
            { word: "lighthouse" },
            { word: "wall." },
          ],
          translation: "O leopardo está na parede do farol.",
        },
        // Sentence 9
        {
          segments: [
            { word: "Saied" },
            { word: "holds" },
            { word: "his" },
            { word: "gun" },
            { word: "and" },
            { word: "fires." },
          ],
          translation: "Saied segura a arma e dispara.",
        },
        // Sentence 10
        {
          segments: [
            { word: "Pop!" },
          ],
          translation: "Pop!",
        },
        // Sentence 11
        {
          segments: [
            { word: "But" },
            { word: "nothing" },
            { word: "happens." },
          ],
          translation: "Mas nada acontece.",
        },
        // Sentence 12
        {
          segments: [
            { word: "The" },
            { word: "leopard" },
            { word: "does" },
            { word: "not" },
            { word: "fall" },
            { word: "off" },
            { word: "the" },
            { word: "wall." },
          ],
          translation: "O leopardo não cai da parede.",
        },
        // Sentence 13
        {
          segments: [
            { word: "Ahmed" },
            { word: "and" },
            { word: "Jamal" },
            { word: "are" },
            { word: "laughing." },
          ],
          translation: "Ahmed e Jamal estão rindo.",
        },
        // Sentence 14
        {
          segments: [
            { word: "“Wait,”" },
            { word: "says" },
            { word: "Saied." },
          ],
          translation: "“Espere”, diz Saied.",
        },
        // Sentence 15
        {
          segments: [
            { word: "Fifteen" },
            { word: "minutes" },
            { word: "pass." },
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
      prose: `“Look!” says Saied. “The leopard is falling. Come on!” He runs up the stairs and the people follow. “Is the leopard dead?” asks Tanza. “No,” says Saied. “My dart doesn't kill animals. He is only sleeping.” “Let's kill him now,” shout the people. “No,” says Saied. “The leopard is beautiful. Please give him to me.” “All right,” says Mohammed. “The leopard is yours, Saied.”`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-14", [
        // Sentence 1
        {
          segments: [
            { word: "“Look!”" },
            { word: "says" },
            { word: "Saied." },
          ],
          translation: "“Olhem!”, diz Saied.",
        },
        // Sentence 2
        {
          segments: [
            { word: "“The" },
            { word: "leopard" },
            { word: "is" },
            { word: "falling." },
            { word: "Come" },
            { word: "on!”" },
          ],
          translation: "“O leopardo está caindo. Vamos!”",
        },
        // Sentence 3
        {
          segments: [
            { word: "He" },
            { word: "runs" },
            { word: "up" },
            { word: "the" },
            { word: "stairs" },
            { word: "and" },
            { word: "the" },
            { word: "people" },
            { word: "follow." },
          ],
          translation: "Ele sobe a escada correndo, e as pessoas o seguem.",
        },
        // Sentence 4
        {
          segments: [
            { word: "“Is" },
            { word: "the" },
            { word: "leopard" },
            { word: "dead?”" },
            { word: "asks" },
            { word: "Tanza." },
          ],
          translation: "“O leopardo está morto?”, pergunta Tanza.",
        },
        // Sentence 5
        {
          segments: [
            { word: "“No,”" },
            { word: "says" },
            { word: "Saied." },
          ],
          translation: "“Não”, diz Saied.",
        },
        // Sentence 6
        {
          segments: [
            { word: "“My" },
            { word: "dart" },
            { word: "doesn’t" },
            { word: "kill" },
            { word: "animals." },
            { word: "He" },
            { word: "is" },
            { word: "only" },
            { word: "sleeping.”" },
          ],
          translation: "“Meu dardo não mata animais. Ele só está dormindo.”",
        },
        // Sentence 7
        {
          segments: [
            { word: "“Let’s" },
            { word: "kill" },
            { word: "him" },
            { word: "now,”" },
            { word: "shout" },
            { word: "the" },
            { word: "people." },
          ],
          translation: "“Vamos matá-lo agora!”, gritam as pessoas.",
        },
        // Sentence 8
        {
          segments: [
            { word: "“No,”" },
            { word: "says" },
            { word: "Saied." },
          ],
          translation: "“Não”, diz Saied.",
        },
        // Sentence 9
        {
          segments: [
            { word: "“The" },
            { word: "leopard" },
            { word: "is" },
            { word: "beautiful." },
            { word: "Please" },
            { word: "give" },
            { word: "him" },
            { word: "to" },
            { word: "me.”" },
          ],
          translation: "“O leopardo é lindo. Por favor, deixem que eu fique com ele.”",
        },
        // Sentence 10
        {
          segments: [
            { word: "“All" },
            { word: "right,”" },
            { word: "says" },
            { word: "Mohammed." },
          ],
          translation: "“Está bem”, diz Mohammed.",
        },
        // Sentence 11
        {
          segments: [
            { word: "“The" },
            { word: "leopard" },
            { word: "is" },
            { word: "yours," },
            { word: "Saied.”" },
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
      prose: `Saied takes the leopard to the Animal Park in Nairobi. Then he comes back to Sindi. Later, Tanza and Saied get married. Five years pass. They have children now—two boys and a girl. They are very happy. They often visit the Animal Park and sometimes the children see the leopard. “Tell us the story of the leopard and the lighthouse,” say the children. And Saied tells them the story.`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-15", [
        // Sentence 1
        {
          segments: [
            { word: "Saied" },
            { word: "takes" },
            { word: "the" },
            { word: "leopard" },
            { word: "to" },
            { word: "the" },
            { word: "Animal" },
            { word: "Park" },
            { word: "in" },
            { word: "Nairobi." },
          ],
          translation: "Saied leva o leopardo para o Parque dos Animais, em Nairobi.",
        },
        // Sentence 2
        {
          segments: [
            { word: "Then" },
            { word: "he" },
            { word: "comes" },
            { word: "back" },
            { word: "to" },
            { word: "Sindi." },
          ],
          translation: "Depois, ele volta para Sindi.",
        },
        // Sentence 3
        {
          segments: [
            { word: "Later," },
            { word: "Tanza" },
            { word: "and" },
            { word: "Saied" },
            { word: "get" },
            { word: "married." },
          ],
          translation: "Mais tarde, Tanza e Saied se casam.",
        },
        // Sentence 4
        {
          segments: [
            { word: "Five" },
            { word: "years" },
            { word: "pass." },
          ],
          translation: "Cinco anos se passam.",
        },
        // Sentence 5
        {
          segments: [
            { word: "They" },
            { word: "have" },
            { word: "children" },
            { word: "now—two" },
            { word: "boys" },
            { word: "and" },
            { word: "a" },
            { word: "girl." },
          ],
          translation: "Agora eles têm filhos: dois meninos e uma menina.",
        },
        // Sentence 6
        {
          segments: [
            { word: "They" },
            { word: "are" },
            { word: "very" },
            { word: "happy." },
          ],
          translation: "Eles são muito felizes.",
        },
        // Sentence 7
        {
          segments: [
            { word: "They" },
            { word: "often" },
            { word: "visit" },
            { word: "the" },
            { word: "Animal" },
            { word: "Park" },
            { word: "and" },
            { word: "sometimes" },
            { word: "the" },
            { word: "children" },
            { word: "see" },
            { word: "the" },
            { word: "leopard." },
          ],
          translation: "Eles visitam o Parque dos Animais com frequência, e às vezes as crianças veem o leopardo.",
        },
        // Sentence 8
        {
          segments: [
            { word: "“Tell" },
            { word: "us" },
            { word: "the" },
            { word: "story" },
            { word: "of" },
            { word: "the" },
            { word: "leopard" },
            { word: "and" },
            { word: "the" },
            { word: "lighthouse,”" },
            { word: "say" },
            { word: "the" },
            { word: "children." },
          ],
          translation: "“Conta pra gente a história do leopardo e do farol”, dizem as crianças.",
        },
        // Sentence 9
        {
          segments: [
            { word: "And" },
            { word: "Saied" },
            { word: "tells" },
            { word: "them" },
            { word: "the" },
            { word: "story." },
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
