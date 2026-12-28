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
            { text: "Sindi is an", start: 0 },
            { text: "island in East", start: 1.59 },
            { text: "Africa.", start: 3.36 },
          ],
          translation: "Sindi é uma ilha na África Oriental.",
        },
        // Sentence 2
        {
          segments: [
            { text: "It has beautiful", start: 0 },
            { text: "beaches with white", start: 1.89 },
            { text: "sand.", start: 3.9 },
          ],
          translation: "Tem praias lindas de areia branca.",
        },
        // Sentence 3
        {
          segments: [
            { text: "The sea is", start: 0 },
            { text: "clear and blue.", start: 1.53 },
          ],
          translation: "O mar é cristalino e azul.",
        },
        // Sentence 4
        {
          segments: [
            { text: "There are lovely", start: 0 },
            { text: "trees and flowers", start: 1.89 },
            { text: "in Sindi.", start: 3.84 },
          ],
          translation: "Em Sindi, há árvores e flores encantadoras.",
        },
        // Sentence 5
        {
          segments: [
            { text: "There is also", start: 0 },
            { text: "a small village", start: 1.71 },
            { text: "with white houses.", start: 3.54 },
          ],
          translation: "Há também uma pequena vila com casas brancas.",
        },
        // Sentence 6
        {
          segments: [
            { text: "An old lighthouse", start: 0 },
            { text: "stands near the", start: 1.95 },
            { text: "village on the", start: 3.78 },
            { text: "rocks by the", start: 5.55 },
            { text: "sea.", start: 7.2 },
          ],
          translation: "Um farol antigo fica perto da vila, sobre as rochas à beira-mar.",
        },
        // Sentence 7
        {
          segments: [
            { text: "This lighthouse is", start: 0 },
            { text: "empty now.", start: 2.01 },
          ],
          translation: "Esse farol está vazio agora.",
        },
        // Sentence 8
        {
          segments: [
            { text: "Sometimes children from", start: 0 },
            { text: "the village play", start: 2.31 },
            { text: "in the lighthouse.", start: 4.2 },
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
            { text: "Sindi lies about", start: 0 },
            { text: "five hundred metres", start: 1.89 },
            { text: "from the mainland", start: 3.96 },
            { text: "of Africa.", start: 5.91 },
          ],
          translation: "Sindi fica a cerca de quinhentos metros do continente africano.",
        },
        // Sentence 2
        {
          segments: [
            { text: "A lot of", start: 0 },
            { text: "animals live on", start: 1.41 },
            { text: "the mainland—monkeys, elephants,", start: 3.24 },
            { text: "and leopards.", start: 6.31 },
          ],
          translation: "Muitos animais vivem no continente: macacos, elefantes e leopardos.",
        },
        // Sentence 3
        {
          segments: [
            { text: "One day a", start: 0 },
            { text: "leopard swims across", start: 1.47 },
            { text: "the sea to", start: 3.6 },
            { text: "Sindi.", start: 5.13 },
          ],
          translation: "Um dia, um leopardo atravessa o mar a nado até Sindi.",
        },
        // Sentence 4
        {
          segments: [
            { text: "The leopard is", start: 0 },
            { text: "very hungry and", start: 1.77 },
            { text: "he is looking", start: 3.6 },
            { text: "for food.", start: 5.31 },
          ],
          translation: "O leopardo está com muita fome e procura comida.",
        },
        // Sentence 5
        {
          segments: [
            { text: "He swims quickly.", start: 0 },
          ],
          translation: "Ele nada rápido.",
        },
        // Sentence 6
        {
          segments: [
            { text: "He comes to", start: 0 },
            { text: "the beach and", start: 1.59 },
            { text: "gets out of", start: 3.3 },
            { text: "the water.", start: 4.89 },
          ],
          translation: "Ele chega à praia e sai da água.",
        },
        // Sentence 7
        {
          segments: [
            { text: "Then he walks", start: 0 },
            { text: "along the road", start: 1.71 },
            { text: "to the village.", start: 3.48 },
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
            { text: "There is a", start: 0 },
            { text: "marketplace in the", start: 1.53 },
            { text: "village.", start: 3.54 },
          ],
          translation: "Há uma feira na vila.",
        },
        // Sentence 2
        {
          segments: [
            { text: "Many people with", start: 0 },
            { text: "small children are", start: 1.89 },
            { text: "shopping in the", start: 3.9 },
            { text: "market.", start: 5.73 },
          ],
          translation: "Muitas pessoas com crianças pequenas fazem compras na feira.",
        },
        // Sentence 3
        {
          segments: [
            { text: "They are buying", start: 0 },
            { text: "meat, vegetables, and", start: 1.83 },
            { text: "fruit.", start: 3.9 },
          ],
          translation: "Estão comprando carne, legumes e frutas.",
        },
        // Sentence 4
        {
          segments: [
            { text: "Suddenly, the hungry", start: 0 },
            { text: "leopard runs into", start: 2.07 },
            { text: "the marketplace.", start: 4.02 },
          ],
          translation: "De repente, o leopardo faminto entra correndo na feira.",
        },
        // Sentence 5
        {
          segments: [
            { text: "The people see", start: 0 },
            { text: "him.", start: 1.77 },
          ],
          translation: "As pessoas o veem.",
        },
        // Sentence 6
        {
          segments: [
            { text: "Children cry and", start: 0 },
            { text: "men throw stones.", start: 1.89 },
          ],
          translation: "As crianças choram e os homens atiram pedras.",
        },
        // Sentence 7
        {
          segments: [
            { text: "Some of the", start: 0 },
            { text: "stones hit the", start: 1.59 },
            { text: "leopard.", start: 3.36 },
          ],
          translation: "Algumas pedras atingem o leopardo.",
        },
        // Sentence 8
        {
          segments: [
            { text: "He runs out", start: 0 },
            { text: "of the market.", start: 1.59 },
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
            { text: "The leopard runs", start: 0 },
            { text: "through the streets", start: 1.89 },
            { text: "of the village.", start: 3.96 },
          ],
          translation: "O leopardo corre pelas ruas da vila.",
        },
        // Sentence 2
        {
          segments: [
            { text: "Behind him, the", start: 0 },
            { text: "people are following", start: 1.77 },
            { text: "and throwing stones.", start: 3.9 },
          ],
          translation: "Atrás dele, as pessoas o seguem e atiram pedras.",
        },
        // Sentence 3
        {
          segments: [
            { text: "They are very", start: 0 },
            { text: "angry.", start: 1.71 },
          ],
          translation: "Todos estão muito furiosos.",
        },
        // Sentence 4
        {
          segments: [
            { text: "They do not", start: 0 },
            { text: "want a leopard", start: 1.59 },
            { text: "in their village.", start: 3.36 },
          ],
          translation: "Não querem um leopardo na vila deles.",
        },
        // Sentence 5
        {
          segments: [
            { text: "The leopard is", start: 0 },
            { text: "very tired now.", start: 1.77 },
          ],
          translation: "O leopardo está exausto agora.",
        },
        // Sentence 6
        {
          segments: [
            { text: "But where can", start: 0 },
            { text: "he run?", start: 1.71 },
          ],
          translation: "Mas para onde ele pode correr?",
        },
        // Sentence 7
        {
          segments: [
            { text: "He sees a", start: 0 },
            { text: "small road between", start: 1.47 },
            { text: "two high walls.", start: 3.48 },
          ],
          translation: "Ele vê um caminho estreito entre dois muros altos.",
        },
        // Sentence 8
        {
          segments: [
            { text: "He turns and", start: 0 },
            { text: "runs along this", start: 1.65 },
            { text: "road.", start: 3.48 },
          ],
          translation: "Ele vira e corre por esse caminho.",
        },
        // Sentence 9
        {
          segments: [
            { text: "The people follow", start: 0 },
            { text: "him.", start: 1.95 },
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
            { text: "The leopard runs", start: 0 },
            { text: "quickly along the", start: 1.89 },
            { text: "road.", start: 3.84 },
          ],
          translation: "O leopardo corre rápido pelo caminho.",
        },
        // Sentence 2
        {
          segments: [
            { text: "He cannot see", start: 0 },
            { text: "over the walls.", start: 1.71 },
          ],
          translation: "Não consegue enxergar por cima dos muros.",
        },
        // Sentence 3
        {
          segments: [
            { text: "He cannot go", start: 0 },
            { text: "back and there", start: 1.65 },
            { text: "is no way", start: 3.42 },
            { text: "out.", start: 4.89 },
          ],
          translation: "Não pode voltar e não há saída.",
        },
        // Sentence 4
        {
          segments: [
            { text: "Suddenly, he sees", start: 0 },
            { text: "a tall building.", start: 1.89 },
          ],
          translation: "De repente, ele vê um prédio alto.",
        },
        // Sentence 5
        {
          segments: [
            { text: "The door of", start: 0 },
            { text: "this building is", start: 1.59 },
            { text: "open.", start: 3.48 },
          ],
          translation: "A porta desse prédio está aberta.",
        },
        // Sentence 6
        {
          segments: [
            { text: "He runs through", start: 0 },
            { text: "the door.", start: 1.83 },
          ],
          translation: "Ele entra correndo pela porta.",
        },
        // Sentence 7
        {
          segments: [
            { text: "Then he stops.", start: 0 },
          ],
          translation: "Então, ele para.",
        },
        // Sentence 8
        {
          segments: [
            { text: "What now?", start: 0 },
          ],
          translation: "E agora?",
        },
        // Sentence 9
        {
          segments: [
            { text: "The people are", start: 0 },
            { text: "coming.", start: 1.77 },
          ],
          translation: "As pessoas estão vindo.",
        },
        // Sentence 10
        {
          segments: [
            { text: "He sees some", start: 0 },
            { text: "stairs.", start: 1.65 },
          ],
          translation: "Ele vê uma escada.",
        },
        // Sentence 11
        {
          segments: [
            { text: "He runs up", start: 0 },
            { text: "the stairs—up into", start: 1.53 },
            { text: "the building.", start: 3.48 },
          ],
          translation: "Ele sobe a escada correndo, para dentro do prédio.",
        },
        // Sentence 12
        {
          segments: [
            { text: "The building is", start: 0 },
            { text: "the old lighthouse.", start: 1.83 },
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
            { text: "Then the people", start: 0 },
            { text: "stop running.", start: 1.83 },
          ],
          translation: "Então, as pessoas param de correr.",
        },
        // Sentence 2
        {
          segments: [
            { text: "“What’s happening?” they", start: 0 },
            { text: "ask.", start: 2.13 },
          ],
          translation: "“O que está acontecendo?”, perguntam.",
        },
        // Sentence 3
        {
          segments: [
            { text: "“Where is the", start: 0 },
            { text: "leopard?”", start: 1.65 },
          ],
          translation: "“Onde está o leopardo?”",
        },
        // Sentence 4
        {
          segments: [
            { text: "Then one man", start: 0 },
            { text: "looks up at", start: 1.65 },
            { text: "the lighthouse.", start: 3.24 },
          ],
          translation: "Então, um homem olha para o alto do farol.",
        },
        // Sentence 5
        {
          segments: [
            { text: "“Look!” he says.", start: 0 },
          ],
          translation: "“Olhem!”, diz ele.",
        },
        // Sentence 6
        {
          segments: [
            { text: "“The leopard is", start: 0 },
            { text: "in the lighthouse!”", start: 1.77 },
          ],
          translation: "“O leopardo está no farol!”",
        },
        // Sentence 7
        {
          segments: [
            { text: "The people look", start: 0 },
            { text: "up.", start: 1.83 },
          ],
          translation: "As pessoas olham para cima.",
        },
        // Sentence 8
        {
          segments: [
            { text: "They can see", start: 0 },
            { text: "the leopard high", start: 1.65 },
            { text: "up on the", start: 3.54 },
            { text: "wall at the", start: 5.01 },
            { text: "top of the", start: 6.6 },
            { text: "lighthouse.", start: 8.13 },
          ],
          translation: "Conseguem ver o leopardo lá no alto, na parede do topo do farol.",
        },
        // Sentence 9
        {
          segments: [
            { text: "The leopard looks", start: 0 },
            { text: "down at the", start: 1.95 },
            { text: "people.", start: 3.54 },
          ],
          translation: "O leopardo olha para as pessoas lá embaixo.",
        },
        // Sentence 10
        {
          segments: [
            { text: "The people look", start: 0 },
            { text: "up at the", start: 1.83 },
            { text: "leopard.", start: 3.3 },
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
            { text: "The leopard stays", start: 0 },
            { text: "in the lighthouse", start: 1.95 },
            { text: "for three days", start: 3.9 },
            { text: "and nights.", start: 5.67 },
          ],
          translation: "O leopardo fica no farol por três dias e três noites.",
        },
        // Sentence 2
        {
          segments: [
            { text: "He has no", start: 0 },
            { text: "food or water,", start: 1.47 },
            { text: "but he does", start: 3.58 },
            { text: "not come down", start: 5.17 },
            { text: "the stairs.", start: 6.88 },
          ],
          translation: "Ele não tem comida nem água, mas não desce a escada.",
        },
        // Sentence 3
        {
          segments: [
            { text: "“What now?” ask", start: 0 },
            { text: "the people.", start: 1.65 },
          ],
          translation: "“E agora?”, perguntam as pessoas.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“How can we", start: 0 },
            { text: "get the leopard", start: 1.53 },
            { text: "out of the", start: 3.36 },
            { text: "lighthouse?”", start: 4.89 },
          ],
          translation: "“Como vamos tirar o leopardo do farol?”",
        },
        // Sentence 5
        {
          segments: [
            { text: "They talk and", start: 0 },
            { text: "talk.", start: 1.71 },
          ],
          translation: "Eles conversam e conversam.",
        },
        // Sentence 6
        {
          segments: [
            { text: "But they do", start: 0 },
            { text: "not go into", start: 1.59 },
            { text: "the lighthouse.", start: 3.18 },
          ],
          translation: "Mas não entram no farol.",
        },
        // Sentence 7
        {
          segments: [
            { text: "The people watch", start: 0 },
            { text: "the leopard.", start: 1.89 },
          ],
          translation: "As pessoas observam o leopardo.",
        },
        // Sentence 8
        {
          segments: [
            { text: "The leopard watches", start: 0 },
            { text: "the people.", start: 2.07 },
          ],
          translation: "O leopardo observa as pessoas.",
        },
        // Sentence 9
        {
          segments: [
            { text: "The people wait", start: 0 },
            { text: "and the leopard", start: 1.83 },
            { text: "waits.", start: 3.66 },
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
            { text: "The Head Man", start: 0 },
            { text: "of Sindi is", start: 1.65 },
            { text: "called Mohammed.", start: 3.24 },
          ],
          translation: "O chefe de Sindi se chama Mohammed.",
        },
        // Sentence 2
        {
          segments: [
            { text: "Mohammed has a", start: 0 },
            { text: "beautiful daughter, Tanza.", start: 1.77 },
          ],
          translation: "Mohammed tem uma filha linda, Tanza.",
        },
        // Sentence 3
        {
          segments: [
            { text: "“What can we", start: 0 },
            { text: "do?” the people", start: 1.59 },
            { text: "ask Mohammed.", start: 3.3 },
          ],
          translation: "“O que podemos fazer?”, perguntam as pessoas a Mohammed.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“The leopard is", start: 0 },
            { text: "very hungry and", start: 1.77 },
            { text: "can kill our", start: 3.6 },
            { text: "children. We must", start: 5.25 },
            { text: "catch him. But", start: 7.14 },
            { text: "how?” Mohammed thinks.", start: 8.85 },
          ],
          translation: "“O leopardo está com muita fome e pode matar nossas crianças. Precisamos pegá-lo. Mas como?”, pensa Mohammed.",
        },
        // Sentence 5
        {
          segments: [
            { text: "Then he says,", start: 0 },
            { text: "“Let the men", start: 2.05 },
            { text: "of Sindi have", start: 3.64 },
            { text: "a competition. The", start: 5.35 },
            { text: "competition is to", start: 7.3 },
            { text: "kill the leopard.", start: 9.25 },
            { text: "The winner can", start: 11.49 },
            { text: "marry Tanza.”", start: 13.26 },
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
            { text: "Many men in", start: 0 },
            { text: "Sindi are in", start: 1.59 },
            { text: "love with Tanza.", start: 3.24 },
          ],
          translation: "Muitos homens em Sindi estão apaixonados por Tanza.",
        },
        // Sentence 2
        {
          segments: [
            { text: "One man is", start: 0 },
            { text: "called Ahmed.", start: 1.53 },
          ],
          translation: "Um homem se chama Ahmed.",
        },
        // Sentence 3
        {
          segments: [
            { text: "Ahmed has a", start: 0 },
            { text: "big house and", start: 1.59 },
            { text: "lots of animals,", start: 3.3 },
            { text: "but he is", start: 5.53 },
            { text: "old and Tanza", start: 7 },
            { text: "does not like", start: 8.71 },
            { text: "him.", start: 10.42 },
          ],
          translation: "Ahmed tem uma casa grande e muitos animais, mas é velho, e Tanza não gosta dele.",
        },
        // Sentence 4
        {
          segments: [
            { text: "Ahmed has a", start: 0 },
            { text: "gun.", start: 1.59 },
          ],
          translation: "Ahmed tem uma arma.",
        },
        // Sentence 5
        {
          segments: [
            { text: "He brings the", start: 0 },
            { text: "gun to the", start: 1.71 },
            { text: "lighthouse.", start: 3.24 },
          ],
          translation: "Ele leva a arma até o farol.",
        },
        // Sentence 6
        {
          segments: [
            { text: "The leopard is", start: 0 },
            { text: "high up on", start: 1.77 },
            { text: "the walls of", start: 3.3 },
            { text: "the lighthouse.", start: 4.95 },
          ],
          translation: "O leopardo está bem lá no alto, nas paredes do farol.",
        },
        // Sentence 7
        {
          segments: [
            { text: "Ahmed fires the", start: 0 },
            { text: "gun.", start: 1.83 },
          ],
          translation: "Ahmed dispara a arma.",
        },
        // Sentence 8
        {
          segments: [
            { text: "Bang!", start: 0 },
          ],
          translation: "Bang!",
        },
        // Sentence 9
        {
          segments: [
            { text: "But the leopard", start: 0 },
            { text: "does not fall", start: 1.83 },
            { text: "off the wall.", start: 3.54 },
          ],
          translation: "Mas o leopardo não cai da parede.",
        },
        // Sentence 10
        {
          segments: [
            { text: "Tanza is very", start: 0 },
            { text: "happy.", start: 1.71 },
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
            { text: "There is a", start: 0 },
            { text: "young man called", start: 1.53 },
            { text: "Jamal.", start: 3.42 },
          ],
          translation: "Há um jovem chamado Jamal.",
        },
        // Sentence 2
        {
          segments: [
            { text: "Jamal is big", start: 0 },
            { text: "and strong.", start: 1.65 },
          ],
          translation: "Jamal é grande e forte.",
        },
        // Sentence 3
        {
          segments: [
            { text: "But he talks", start: 0 },
            { text: "a lot and", start: 1.65 },
            { text: "Tanza does not", start: 3.12 },
            { text: "like him.", start: 4.89 },
          ],
          translation: "Mas ele fala demais, e Tanza não gosta dele.",
        },
        // Sentence 4
        {
          segments: [
            { text: "Now Jamal says,", start: 0 },
            { text: "“I can kill", start: 2.17 },
            { text: "the leopard. I", start: 3.7 },
            { text: "can kill him", start: 5.41 },
            { text: "with my knife.”", start: 7.06 },
          ],
          translation: "Agora Jamal diz: “Eu posso matar o leopardo. Posso matá-lo com a minha faca.”",
        },
        // Sentence 5
        {
          segments: [
            { text: "He brings a", start: 0 },
            { text: "goat and some", start: 1.59 },
            { text: "rope to the", start: 3.3 },
            { text: "lighthouse.", start: 4.89 },
          ],
          translation: "Ele leva uma cabra e uma corda até o farol.",
        },
        // Sentence 6
        {
          segments: [
            { text: "The leopard is", start: 0 },
            { text: "at the top", start: 1.77 },
            { text: "of the lighthouse.", start: 3.3 },
          ],
          translation: "O leopardo está no topo do farol.",
        },
        // Sentence 7
        {
          segments: [
            { text: "Jamal ties the", start: 0 },
            { text: "goat to the", start: 1.77 },
            { text: "bottom of the", start: 3.36 },
            { text: "stairs.", start: 5.07 },
          ],
          translation: "Jamal amarra a cabra no pé da escada.",
        },
        // Sentence 8
        {
          segments: [
            { text: "Then he waits.", start: 0 },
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
            { text: "The leopard is", start: 0 },
            { text: "very hungry.", start: 1.77 },
          ],
          translation: "O leopardo está com muita fome.",
        },
        // Sentence 2
        {
          segments: [
            { text: "He can smell", start: 0 },
            { text: "the goat.", start: 1.65 },
          ],
          translation: "Ele sente o cheiro da cabra.",
        },
        // Sentence 3
        {
          segments: [
            { text: "It smells good.", start: 0 },
          ],
          translation: "Cheira bem.",
        },
        // Sentence 4
        {
          segments: [
            { text: "At last, the", start: 0 },
            { text: "leopard comes down", start: 1.59 },
            { text: "the stairs.", start: 3.6 },
          ],
          translation: "Por fim, o leopardo desce a escada.",
        },
        // Sentence 5
        {
          segments: [
            { text: "He sees the", start: 0 },
            { text: "goat but he", start: 1.59 },
            { text: "does not see", start: 3.18 },
            { text: "Jamal.", start: 4.83 },
          ],
          translation: "Ele vê a cabra, mas não vê Jamal.",
        },
        // Sentence 6
        {
          segments: [
            { text: "Now the goat", start: 0 },
            { text: "can see the", start: 1.65 },
            { text: "leopard.", start: 3.24 },
          ],
          translation: "Agora, a cabra consegue ver o leopardo.",
        },
        // Sentence 7
        {
          segments: [
            { text: "He pulls and", start: 0 },
            { text: "pulls at the", start: 1.65 },
            { text: "rope.", start: 3.3 },
          ],
          translation: "Ela puxa e puxa a corda.",
        },
        // Sentence 8
        {
          segments: [
            { text: "The rope breaks", start: 0 },
            { text: "and the goat", start: 1.83 },
            { text: "runs away.", start: 3.48 },
          ],
          translation: "A corda arrebenta, e a cabra foge.",
        },
        // Sentence 9
        {
          segments: [
            { text: "The leopard turns", start: 0 },
            { text: "and runs back", start: 1.95 },
            { text: "up the stairs.", start: 3.66 },
          ],
          translation: "O leopardo vira e volta a subir a escada correndo.",
        },
        // Sentence 10
        {
          segments: [
            { text: "Jamal is very", start: 0 },
            { text: "angry but Tanza", start: 1.71 },
            { text: "is happy.", start: 3.54 },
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
            { text: "“What now?” asks", start: 0 },
            { text: "Mohammed.", start: 1.71 },
          ],
          translation: "“E agora?”, pergunta Mohammed.",
        },
        // Sentence 2
        {
          segments: [
            { text: "“Perhaps I can", start: 0 },
            { text: "help,” says a", start: 1.71 },
            { text: "quiet young man.", start: 3.3 },
          ],
          translation: "“Talvez eu possa ajudar”, diz um jovem calado.",
        },
        // Sentence 3
        {
          segments: [
            { text: "He has a", start: 0 },
            { text: "gun but it", start: 1.41 },
            { text: "is not like", start: 2.94 },
            { text: "Ahmed’s gun.", start: 4.53 },
          ],
          translation: "Ele tem uma arma, mas ela não é como a de Ahmed.",
        },
        // Sentence 4
        {
          segments: [
            { text: "He also has", start: 0 },
            { text: "something in his", start: 1.59 },
            { text: "hand.", start: 3.48 },
          ],
          translation: "Ele também tem algo na mão.",
        },
        // Sentence 5
        {
          segments: [
            { text: "“What’s that?” asks", start: 0 },
            { text: "Mohammed.", start: 1.83 },
          ],
          translation: "“O que é isso?”, pergunta Mohammed.",
        },
        // Sentence 6
        {
          segments: [
            { text: "“It’s a dart,”", start: 0 },
            { text: "says the young", start: 1.53 },
            { text: "man.", start: 3.3 },
          ],
          translation: "“É um dardo”, diz o jovem.",
        },
        // Sentence 7
        {
          segments: [
            { text: "“I can shoot", start: 0 },
            { text: "the dart into", start: 1.59 },
            { text: "the leopard with", start: 3.3 },
            { text: "the gun.”", start: 5.19 },
          ],
          translation: "“Consigo disparar o dardo contra o leopardo com a arma.”",
        },
        // Sentence 8
        {
          segments: [
            { text: "“And then what", start: 0 },
            { text: "happens?” asks Mohammed.", start: 1.71 },
          ],
          translation: "“E depois, o que acontece?”, pergunta Mohammed.",
        },
        // Sentence 9
        {
          segments: [
            { text: "“Watch,” says the", start: 0 },
            { text: "young man.", start: 1.77 },
          ],
          translation: "“Preste atenção”, diz o jovem.",
        },
        // Sentence 10
        {
          segments: [
            { text: "He puts the", start: 0 },
            { text: "dart into the", start: 1.59 },
            { text: "gun.", start: 3.3 },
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
            { text: "Tanza looks at", start: 0 },
            { text: "the young man.", start: 1.77 },
          ],
          translation: "Tanza olha para o jovem.",
        },
        // Sentence 2
        {
          segments: [
            { text: "He has nice", start: 0 },
            { text: "eyes and a", start: 1.59 },
            { text: "kind face.", start: 3.12 },
          ],
          translation: "Ele tem olhos bonitos e um rosto gentil.",
        },
        // Sentence 3
        {
          segments: [
            { text: "“What’s your name?”", start: 0 },
            { text: "she asks.", start: 1.83 },
          ],
          translation: "“Qual é o seu nome?”, pergunta ela.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“Saied,” says the", start: 0 },
            { text: "young man.", start: 1.77 },
          ],
          translation: "“Saied”, diz o jovem.",
        },
        // Sentence 5
        {
          segments: [
            { text: "He smiles at", start: 0 },
            { text: "her.", start: 1.65 },
          ],
          translation: "Ele sorri para ela.",
        },
        // Sentence 6
        {
          segments: [
            { text: "Tanza smiles, too.", start: 0 },
          ],
          translation: "Tanza também sorri.",
        },
        // Sentence 7
        {
          segments: [
            { text: "She likes him.", start: 0 },
          ],
          translation: "Ela gosta dele.",
        },
        // Sentence 8
        {
          segments: [
            { text: "The leopard is", start: 0 },
            { text: "on the lighthouse", start: 1.77 },
            { text: "wall.", start: 3.72 },
          ],
          translation: "O leopardo está na parede do farol.",
        },
        // Sentence 9
        {
          segments: [
            { text: "Saied holds his", start: 0 },
            { text: "gun and fires.", start: 1.83 },
          ],
          translation: "Saied segura a arma e dispara.",
        },
        // Sentence 10
        {
          segments: [
            { text: "Pop!", start: 0 },
          ],
          translation: "Pop!",
        },
        // Sentence 11
        {
          segments: [
            { text: "But nothing happens.", start: 0 },
          ],
          translation: "Mas nada acontece.",
        },
        // Sentence 12
        {
          segments: [
            { text: "The leopard does", start: 0 },
            { text: "not fall off", start: 1.89 },
            { text: "the wall.", start: 3.54 },
          ],
          translation: "O leopardo não cai da parede.",
        },
        // Sentence 13
        {
          segments: [
            { text: "Ahmed and Jamal", start: 0 },
            { text: "are laughing.", start: 1.83 },
          ],
          translation: "Ahmed e Jamal estão rindo.",
        },
        // Sentence 14
        {
          segments: [
            { text: "“Wait,” says Saied.", start: 0 },
          ],
          translation: "“Espere”, diz Saied.",
        },
        // Sentence 15
        {
          segments: [
            { text: "Fifteen minutes pass.", start: 0 },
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
            { text: "“Look!” says Saied.", start: 0 },
          ],
          translation: "“Olhem!”, diz Saied.",
        },
        // Sentence 2
        {
          segments: [
            { text: "“The leopard is", start: 0 },
            { text: "falling. Come on!”", start: 1.77 },
          ],
          translation: "“O leopardo está caindo. Vamos!”",
        },
        // Sentence 3
        {
          segments: [
            { text: "He runs up", start: 0 },
            { text: "the stairs and", start: 1.53 },
            { text: "the people follow.", start: 3.3 },
          ],
          translation: "Ele sobe a escada correndo, e as pessoas o seguem.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“Is the leopard", start: 0 },
            { text: "dead?” asks Tanza.", start: 1.77 },
          ],
          translation: "“O leopardo está morto?”, pergunta Tanza.",
        },
        // Sentence 5
        {
          segments: [
            { text: "“No,” says Saied.", start: 0 },
          ],
          translation: "“Não”, diz Saied.",
        },
        // Sentence 6
        {
          segments: [
            { text: "“My dart doesn’t", start: 0 },
            { text: "kill animals. He", start: 1.77 },
            { text: "is only sleeping.”", start: 3.6 },
          ],
          translation: "“Meu dardo não mata animais. Ele só está dormindo.”",
        },
        // Sentence 7
        {
          segments: [
            { text: "“Let’s kill him", start: 0 },
            { text: "now,” shout the", start: 1.71 },
            { text: "people.", start: 3.42 },
          ],
          translation: "“Vamos matá-lo agora!”, gritam as pessoas.",
        },
        // Sentence 8
        {
          segments: [
            { text: "“No,” says Saied.", start: 0 },
          ],
          translation: "“Não”, diz Saied.",
        },
        // Sentence 9
        {
          segments: [
            { text: "“The leopard is", start: 0 },
            { text: "beautiful. Please give", start: 1.77 },
            { text: "him to me.”", start: 3.96 },
          ],
          translation: "“O leopardo é lindo. Por favor, deixem que eu fique com ele.”",
        },
        // Sentence 10
        {
          segments: [
            { text: "“All right,” says", start: 0 },
            { text: "Mohammed.", start: 1.77 },
          ],
          translation: "“Está bem”, diz Mohammed.",
        },
        // Sentence 11
        {
          segments: [
            { text: "“The leopard is", start: 0 },
            { text: "yours, Saied.”", start: 1.77 },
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
            { text: "Saied takes the", start: 0 },
            { text: "leopard to the", start: 1.83 },
            { text: "Animal Park in", start: 3.6 },
            { text: "Nairobi.", start: 5.37 },
          ],
          translation: "Saied leva o leopardo para o Parque dos Animais, em Nairobi.",
        },
        // Sentence 2
        {
          segments: [
            { text: "Then he comes", start: 0 },
            { text: "back to Sindi.", start: 1.71 },
          ],
          translation: "Depois, ele volta para Sindi.",
        },
        // Sentence 3
        {
          segments: [
            { text: "Later, Tanza and", start: 0 },
            { text: "Saied get married.", start: 1.83 },
          ],
          translation: "Mais tarde, Tanza e Saied se casam.",
        },
        // Sentence 4
        {
          segments: [
            { text: "Five years pass.", start: 0 },
          ],
          translation: "Cinco anos se passam.",
        },
        // Sentence 5
        {
          segments: [
            { text: "They have children", start: 0 },
            { text: "now—two boys and", start: 2.01 },
            { text: "a girl.", start: 3.84 },
          ],
          translation: "Agora eles têm filhos: dois meninos e uma menina.",
        },
        // Sentence 6
        {
          segments: [
            { text: "They are very", start: 0 },
            { text: "happy.", start: 1.71 },
          ],
          translation: "Eles são muito felizes.",
        },
        // Sentence 7
        {
          segments: [
            { text: "They often visit", start: 0 },
            { text: "the Animal Park", start: 1.89 },
            { text: "and sometimes the", start: 3.72 },
            { text: "children see the", start: 5.67 },
            { text: "leopard.", start: 7.56 },
          ],
          translation: "Eles visitam o Parque dos Animais com frequência, e às vezes as crianças veem o leopardo.",
        },
        // Sentence 8
        {
          segments: [
            { text: "“Tell us the", start: 0 },
            { text: "story of the", start: 1.59 },
            { text: "leopard and the", start: 3.24 },
            { text: "lighthouse,” say the", start: 5.07 },
            { text: "children.", start: 7.08 },
          ],
          translation: "“Conta pra gente a história do leopardo e do farol”, dizem as crianças.",
        },
        // Sentence 9
        {
          segments: [
            { text: "And Saied tells", start: 0 },
            { text: "them the story.", start: 1.83 },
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
