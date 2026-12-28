import { createSentenceTracks } from "../sentence-tracks";
import type { AudiobookSection } from "./a-new-zealand-adventure";

const imageBase =
  "/media/images/skills/listening/audiobooks/starter/flying-home";
const localBase =
  "local-media/images/skills/listening/audiobooks/starter/flying-home";

const audioBase =
  "/media/audio/skills/listening/audiobooks/starter/flying-home";
const sentenceTracks = createSentenceTracks(audioBase);

export const flyingHome = {
  slug: "flying-home",
  title: "Flying Home",
  audio: "",
  sections: [
    {
      id: "summary",
      title: "Summary",
      // LISTEN
      localMedia: `${localBase}/cover.avif`,
      r2: `${imageBase}/cover.avif`,
      imageAlt: "Cover of Flying Home.",
      mediaPosition: "left",
      prose: "Felix is not a happy bird. He comes from Brazil but he doesn't live there. He lives in New York in a cage. Then one day his cage opens and Felix says goodbye to New York. Can he find his family in Brazil again? Let's find out.",
    },
    {
      id: "page-1",
      title: "Page 1",
      // LISTEN
      localMedia: `${localBase}/page-1.avif`,
      r2: `${imageBase}/page-1.avif`,
      imageAlt: "Felix in his cage high above New York City.",
      mediaPosition: "left",
      prose: `Felix is a blue and yellow bird from Brazil. He lives with the Baxter family in New York. His home is a big cage. It is on the fortieth floor of a tall building. Felix likes the Baxters, and the Baxters like him. They give him food. They talk to him and show him to all their friends. But Felix isn't happy. He wants to go home to Brazil.`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-1", [
        // Sentence 1
        {
          segments: [
            { text: "Felix is a", start: 0.36 },
            { text: "blue and yellow", start: 1.23 },
            { text: "bird", start: 2.63 },
            { text: "from Brazil.", start: 3.18 },
          ],
          translation: "Felix é um pássaro azul e amarelo do Brasil.",
        },
        // Sentence 2
        {
          segments: [
            { text: "He lives with", start: 0.23 },
            { text: "the Baxter family", start: 0.98 },
            { text: "in New York.", start: 2.01 },
          ],
          translation: "Ele mora com a família Baxter em Nova York.",
        },
        // Sentence 3
        {
          segments: [
            { text: "His home", start: 0.24 },
            { text: "is", start: 1.11 },
            { text: "a", start: 1.6 },
            { text: "big", start: 2.02 },
            { text: "cage.", start: 2.54 },
          ],
          translation: "A casa dele é uma gaiola grande.",
        },
        // Sentence 4
        {
          segments: [
            { text: "It is", start: 0.22 },
            { text: "on the", start: 1.08 },
            { text: "fortieth floor", start: 1.74 },
            { text: "of a", start: 2.43 },
            { text: "tall building.", start: 2.68 },
          ],
          translation: "Ela fica no quadragésimo andar de um prédio alto.",
        },
        // Sentence 5
        {
          segments: [
            { text: "Felix likes the", start: 0.32 },
            { text: "Baxters, and", start: 1.38 },
            { text: "the Baxters", start: 2.47 },
            { text: "like him.", start: 3.5 },
          ],
          translation: "Felix gosta dos Baxter, e os Baxter gostam dele.",
        },
        // Sentence 6
        {
          segments: [
            { text: "They give", start: 0.19 },
            { text: "him food.", start: 0.87 },
          ],
          translation: "Eles dão comida para ele.",
        },
        // Sentence 7
        {
          segments: [
            { text: "They talk to", start: 0.23 },
            { text: "him and", start: 1.55 },
            { text: "show him", start: 1.99 },
            { text: "to all", start: 2.73 },
            { text: "their friends.", start: 3.09 },
          ],
          translation: "Eles conversam com ele e o mostram para todos os seus amigos.",
        },
        // Sentence 8
        {
          segments: [
            { text: "But Felix", start: 0.2 },
            { text: "isn’t happy.", start: 1.43 },
          ],
          translation: "Mas Felix não está feliz.",
        },
        // Sentence 9
        {
          segments: [
            { text: "He wants to", start: 0.27 },
            { text: "go home to", start: 1.07 },
            { text: "Brazil.", start: 1.78 },
          ],
          translation: "Ele quer voltar para casa, no Brasil.",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "Where does Felix come from?",
          options: [
            { option: "He comes from New York." },
            { option: "He comes from Brazil.", isCorrect: true },
            { option: "He comes from Peru." },
          ],
        },
        {
          question: "Who does he live with?",
          options: [
            { option: "He lives with a family in the jungle." },
            {
              option: "He lives with the Baxter family in New York.",
              isCorrect: true,
            },
            { option: "He lives alone in a tall building." },
          ],
        },
        {
          question: "Why isn't he happy?",
          options: [
            { option: "He does not like the Baxters." },
            { option: "He has no food in his cage." },
            { option: "He wants to go home to Brazil.", isCorrect: true },
          ],
        },
      ],
    },
    {
      id: "page-2",
      title: "Page 2",
      timestamp: "0:36",
      // LISTEN
      localMedia: `${localBase}/page-2.avif`,
      r2: `${imageBase}/page-2.avif`,
      imageAlt: "Felix looking at the moon from his cage at night.",
      mediaPosition: "left",
      prose: `Every night Felix looks up at the sky. He can see the whole city. It is big and exciting. It is home for the Baxters, but not for Felix. He remembers the big, yellow moon in Brazil. Then he remembers his last day in the jungle. The two men with white hats. The big box. The long plane journey. The shop — “Beautiful Birds” — in New York.`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-2", [
        // Sentence 1
        {
          segments: [
            { text: "Every night Felix", start: 0 },
            { text: "looks up at", start: 1.95 },
            { text: "the sky.", start: 3.54 },
          ],
          translation: "Todas as noites Felix olha para o céu.",
        },
        // Sentence 2
        {
          segments: [
            { text: "He can see", start: 0 },
            { text: "the whole city.", start: 1.53 },
          ],
          translation: "Ele consegue ver a cidade inteira.",
        },
        // Sentence 3
        {
          segments: [
            { text: "It is big", start: 0 },
            { text: "and exciting.", start: 1.47 },
          ],
          translation: "Ela é grande e empolgante.",
        },
        // Sentence 4
        {
          segments: [
            { text: "It is home", start: 0 },
            { text: "for the Baxters,", start: 1.53 },
            { text: "but not for", start: 3.76 },
            { text: "Felix.", start: 5.35 },
          ],
          translation: "Ela é a casa dos Baxter, mas não de Felix.",
        },
        // Sentence 5
        {
          segments: [
            { text: "He remembers the", start: 0 },
            { text: "big, yellow moon", start: 1.89 },
            { text: "in Brazil.", start: 3.72 },
          ],
          translation: "Ele se lembra da lua grande e amarela no Brasil.",
        },
        // Sentence 6
        {
          segments: [
            { text: "Then he remembers", start: 0 },
            { text: "his last day", start: 1.95 },
            { text: "in the jungle.", start: 3.6 },
          ],
          translation: "Depois ele se lembra do seu último dia na selva.",
        },
        // Sentence 7
        {
          segments: [
            { text: "The two men", start: 0 },
            { text: "with white hats.", start: 1.59 },
          ],
          translation: "Os dois homens com chapéus brancos.",
        },
        // Sentence 8
        {
          segments: [
            { text: "The big box.", start: 0 },
          ],
          translation: "A caixa grande.",
        },
        // Sentence 9
        {
          segments: [
            { text: "The long plane", start: 0 },
            { text: "journey.", start: 1.77 },
          ],
          translation: "A longa viagem de avião.",
        },
        // Sentence 10
        {
          segments: [
            { text: "The shop —", start: 0 },
            { text: "“Beautiful Birds” —", start: 1.47 },
            { text: "in New York.", start: 3.36 },
          ],
          translation: "A loja — “Pássaros Bonitos” — em Nova York.",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "What does Felix remember about Brazil?",
          options: [
            {
              option:
                "He remembers the big, yellow moon and his last day in the jungle.",
              isCorrect: true,
            },
            { option: "He remembers the snow in New York." },
            { option: "He remembers all the friends of the Baxters." },
          ],
        },
        {
          question: "How did he travel to New York?",
          options: [
            { option: "He travelled to New York by ship." },
            { option: "He travelled to New York by plane.", isCorrect: true },
            { option: "He travelled to New York by car." },
          ],
        },
      ],
    },
    {
      id: "page-3",
      title: "Page 3",
      timestamp: "1:10",
      // LISTEN
      localMedia: `${localBase}/page-3.avif`,
      r2: `${imageBase}/page-3.avif`,
      imageAlt: "Felix remembering his family in the Brazilian jungle.",
      mediaPosition: "left",
      prose: `Felix closes his eyes. Now he can't see the city and the snow. He can see other things. He can see the life he loves. “I want to be with my family again,” he thinks. “I want to fly home to the jungle. It's warm there and the trees are always green.” He puts his head under one wing. “One day,” he says. “One day.”`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-3", [
        // Sentence 1
        {
          segments: [
            { text: "Felix closes his", start: 0 },
            { text: "eyes.", start: 1.89 },
          ],
          translation: "Felix fecha os olhos.",
        },
        // Sentence 2
        {
          segments: [
            { text: "Now he can’t", start: 0 },
            { text: "see the city", start: 1.59 },
            { text: "and the snow.", start: 3.24 },
          ],
          translation: "Agora ele não consegue ver a cidade nem a neve.",
        },
        // Sentence 3
        {
          segments: [
            { text: "He can see", start: 0 },
            { text: "other things.", start: 1.53 },
          ],
          translation: "Ele consegue ver outras coisas.",
        },
        // Sentence 4
        {
          segments: [
            { text: "He can see", start: 0 },
            { text: "the life he", start: 1.53 },
            { text: "loves.", start: 3.12 },
          ],
          translation: "Ele consegue ver a vida que ama.",
        },
        // Sentence 5
        {
          segments: [
            { text: "“I want to", start: 0 },
            { text: "be with my", start: 1.47 },
            { text: "family again,” he", start: 3 },
            { text: "thinks.", start: 4.83 },
          ],
          translation: "“Quero ficar com a minha família de novo”, pensa ele.",
        },
        // Sentence 6
        {
          segments: [
            { text: "“I want to", start: 0 },
            { text: "fly home to", start: 1.47 },
            { text: "the jungle. It’s", start: 3.06 },
            { text: "warm there and", start: 4.83 },
            { text: "the trees are", start: 6.6 },
            { text: "always green.”", start: 8.31 },
          ],
          translation: "“Quero voar para casa, para a selva. Lá é quente e as árvores estão sempre verdes.”",
        },
        // Sentence 7
        {
          segments: [
            { text: "He puts his", start: 0 },
            { text: "head under one", start: 1.59 },
            { text: "wing.", start: 3.36 },
          ],
          translation: "Ele coloca a cabeça debaixo de uma asa.",
        },
        // Sentence 8
        {
          segments: [
            { text: "“One day,” he", start: 0 },
            { text: "says.", start: 1.53 },
          ],
          translation: "“Um dia”, diz ele.",
        },
        // Sentence 9
        {
          segments: [
            { text: "“One day.”", start: 0 },
          ],
          translation: "“Um dia.”",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "Who does Felix want to be with?",
          options: [
            { option: "He wants to be with the Baxters again." },
            {
              option: "He wants to be with his family again.",
              isCorrect: true,
            },
            { option: "He wants to be with the men in white hats." },
          ],
        },
        {
          question: "Where does he want to fly?",
          options: [
            {
              option: "He wants to fly home to the jungle in Brazil.",
              isCorrect: true,
            },
            { option: "He wants to fly back to the shop in New York." },
            { option: "He wants to fly across the Atlantic Ocean." },
          ],
        },
      ],
    },
    {
      id: "page-4",
      title: "Page 4",
      timestamp: "1:54",
      // LISTEN
      localMedia: `${localBase}/page-4.avif`,
      r2: `${imageBase}/page-4.avif`,
      imageAlt: "Mr Baxter leaving Felix's cage open.",
      mediaPosition: "left",
      prose: `“One day” comes two weeks later. Mr Baxter opens Felix's cage to give him some food. Then he hears the telephone. “Can you answer that, George?” asks Mrs Baxter, “I'm in the bath.” “OK,” says Mr Baxter. He goes to the phone, but forgets to shut Felix's cage. Felix can see an open window. “This is it!” he thinks.`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-4", [
        // Sentence 1
        {
          segments: [
            { text: "“One day” comes", start: 0 },
            { text: "two weeks later.", start: 1.71 },
          ],
          translation: "“Um dia” chega duas semanas depois.",
        },
        // Sentence 2
        {
          segments: [
            { text: "Mr Baxter opens", start: 0 },
            { text: "Felix’s cage to", start: 1.83 },
            { text: "give him some", start: 3.6 },
            { text: "food.", start: 5.31 },
          ],
          translation: "O Sr. Baxter abre a gaiola de Felix para lhe dar um pouco de comida.",
        },
        // Sentence 3
        {
          segments: [
            { text: "Then he hears", start: 0 },
            { text: "the telephone.", start: 1.71 },
          ],
          translation: "Então ele ouve o telefone tocar.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“Can you answer", start: 0 },
            { text: "that, George?” asks", start: 1.77 },
            { text: "Mrs Baxter, “I’m", start: 3.66 },
            { text: "in the bath.”", start: 5.37 },
          ],
          translation: "“Pode atender, George?”, pergunta a Sra. Baxter. “Estou no banho.”",
        },
        // Sentence 5
        {
          segments: [
            { text: "“OK,” says Mr", start: 0 },
            { text: "Baxter.", start: 1.53 },
          ],
          translation: "“Está bem”, diz o Sr. Baxter.",
        },
        // Sentence 6
        {
          segments: [
            { text: "He goes to", start: 0 },
            { text: "the phone, but", start: 1.53 },
            { text: "forgets to shut", start: 3.24 },
            { text: "Felix’s cage.", start: 5.07 },
          ],
          translation: "Ele vai até o telefone, mas esquece de fechar a gaiola de Felix.",
        },
        // Sentence 7
        {
          segments: [
            { text: "Felix can see", start: 0 },
            { text: "an open window.", start: 1.71 },
          ],
          translation: "Felix vê uma janela aberta.",
        },
        // Sentence 8
        {
          segments: [
            { text: "“This is it!”", start: 0 },
            { text: "he thinks.", start: 1.53 },
          ],
          translation: "“É agora!”, pensa ele.",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "Why does Mr Baxter leave the cage open?",
          options: [
            { option: "He wants Felix to fly away." },
            { option: "He is in the bath and cannot shut it." },
            {
              option: "He goes to answer the telephone and forgets to shut it.",
              isCorrect: true,
            },
          ],
        },
        {
          question: "What does Felix see?",
          options: [
            { option: "He sees a big box." },
            { option: "He sees an open window.", isCorrect: true },
            { option: "He sees the two men with white hats." },
          ],
        },
      ],
    },
    {
      id: "page-5",
      title: "Page 5",
      timestamp: "2:30",
      // LISTEN
      localMedia: `${localBase}/page-5.avif`,
      r2: `${imageBase}/page-5.avif`,
      imageAlt: "Felix flying through New York above a café.",
      mediaPosition: "left",
      prose: `He flies out of his cage and out of the window. The air under his wings is very cold. Behind him, he hears, “Hey! Felix!” But he doesn't go back. He looks down at the streets and buildings and flies through the city. A girl in a café with her mother sees him. “Look!” she says. Her mother does not hear. She is reading her newspaper.`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-5", [
        // Sentence 1
        {
          segments: [
            { text: "He flies out", start: 0 },
            { text: "of his cage", start: 1.65 },
            { text: "and out of", start: 3.24 },
            { text: "the window.", start: 4.77 },
          ],
          translation: "Ele sai voando da gaiola e atravessa a janela.",
        },
        // Sentence 2
        {
          segments: [
            { text: "The air under", start: 0 },
            { text: "his wings is", start: 1.71 },
            { text: "very cold.", start: 3.36 },
          ],
          translation: "O ar debaixo das suas asas é muito frio.",
        },
        // Sentence 3
        {
          segments: [
            { text: "Behind him, he", start: 0 },
            { text: "hears, “Hey! Felix!”", start: 1.71 },
          ],
          translation: "Ele ouve, atrás de si: “Ei! Felix!”",
        },
        // Sentence 4
        {
          segments: [
            { text: "But he doesn’t", start: 0 },
            { text: "go back.", start: 1.71 },
          ],
          translation: "Mas ele não volta.",
        },
        // Sentence 5
        {
          segments: [
            { text: "He looks down", start: 0 },
            { text: "at the streets", start: 1.71 },
            { text: "and buildings and", start: 3.48 },
            { text: "flies through the", start: 5.43 },
            { text: "city.", start: 7.38 },
          ],
          translation: "Ele olha para as ruas e os prédios lá embaixo e voa pela cidade.",
        },
        // Sentence 6
        {
          segments: [
            { text: "A girl in", start: 0 },
            { text: "a café with", start: 1.47 },
            { text: "her mother sees", start: 3 },
            { text: "him.", start: 4.83 },
          ],
          translation: "Uma menina num café com a mãe avista Felix.",
        },
        // Sentence 7
        {
          segments: [
            { text: "“Look!” she says.", start: 0 },
          ],
          translation: "“Olha!”, diz ela.",
        },
        // Sentence 8
        {
          segments: [
            { text: "Her mother does", start: 0 },
            { text: "not hear.", start: 1.83 },
          ],
          translation: "A mãe dela não ouve.",
        },
        // Sentence 9
        {
          segments: [
            { text: "She is reading", start: 0 },
            { text: "her newspaper.", start: 1.77 },
          ],
          translation: "Ela está lendo o jornal.",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "Where does Felix fly?",
          options: [
            {
              option: "He flies out of the cage and window, through the city.",
              isCorrect: true,
            },
            {
              option:
                "He flies down to the streets and walks through the city.",
            },
            { option: "He flies to the shop called “Beautiful Birds”." },
          ],
        },
        {
          question: "Who sees him from a café?",
          options: [
            { option: "A man reading his newspaper sees him." },
            { option: "The Baxter family sees him." },
            { option: "A girl with her mother sees him.", isCorrect: true },
          ],
        },
      ],
    },
    {
      id: "page-6",
      title: "Page 6",
      timestamp: "3:08",
      // LISTEN
      localMedia: `${localBase}/page-6.avif`,
      r2: `${imageBase}/page-6.avif`,
      imageAlt: "Felix resting on the Statue of Liberty.",
      mediaPosition: "left",
      prose: `After an hour Felix stops. He stands on the head of the Statue of Liberty. “Where are you from?” asks a small, grey and white bird beside him. “I'm from Brazil,” answers Felix. “And where are you going?” asks the bird. Felix flies up into the cold, blue sky again. “I'm going home,” he says. “Goodbye.”`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-6", [
        // Sentence 1
        {
          segments: [
            { text: "After an hour", start: 0 },
            { text: "Felix stops.", start: 1.71 },
          ],
          translation: "Depois de uma hora, Felix para.",
        },
        // Sentence 2
        {
          segments: [
            { text: "He stands on", start: 0 },
            { text: "the head of", start: 1.65 },
            { text: "the Statue of", start: 3.24 },
            { text: "Liberty.", start: 4.95 },
          ],
          translation: "Ele pousa na cabeça da Estátua da Liberdade.",
        },
        // Sentence 3
        {
          segments: [
            { text: "“Where are you", start: 0 },
            { text: "from?” asks a", start: 1.71 },
            { text: "small, grey and", start: 3.3 },
            { text: "white bird beside", start: 5.07 },
            { text: "him.", start: 7.02 },
          ],
          translation: "“De onde você é?”, pergunta um pássaro pequeno, cinza e branco ao seu lado.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“I’m from Brazil,”", start: 0 },
            { text: "answers Felix.", start: 1.77 },
          ],
          translation: "“Sou do Brasil”, responde Felix.",
        },
        // Sentence 5
        {
          segments: [
            { text: "“And where are", start: 0 },
            { text: "you going?” asks", start: 1.71 },
            { text: "the bird.", start: 3.48 },
          ],
          translation: "“E para onde você vai?”, pergunta o pássaro.",
        },
        // Sentence 6
        {
          segments: [
            { text: "Felix flies up", start: 0 },
            { text: "into the cold,", start: 1.77 },
            { text: "blue sky again.", start: 3.88 },
          ],
          translation: "Felix volta a voar para o céu azul e frio.",
        },
        // Sentence 7
        {
          segments: [
            { text: "“I’m going home,”", start: 0 },
            { text: "he says.", start: 1.71 },
          ],
          translation: "“Estou indo para casa”, diz ele.",
        },
        // Sentence 8
        {
          segments: [
            { text: "“Goodbye.”", start: 0 },
          ],
          translation: "“Tchau.”",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "Where does Felix stop?",
          options: [
            { option: "He stops in a café in the city." },
            {
              option: "He stops on the head of the Statue of Liberty.",
              isCorrect: true,
            },
            { option: "He stops in a tree in Brazil." },
          ],
        },
        {
          question: "Where does he say he is going?",
          options: [
            { option: "He says he is going home to Brazil.", isCorrect: true },
            { option: "He says he is going to Peru." },
            { option: "He says he is going back to the Baxters." },
          ],
        },
      ],
    },
    {
      id: "page-7",
      title: "Page 7",
      timestamp: "3:50",
      // LISTEN
      localMedia: `${localBase}/page-7.avif`,
      r2: `${imageBase}/page-7.avif`,
      imageAlt: "Felix flying south over the Atlantic at sunset.",
      mediaPosition: "left",
      prose: `Felix flies south. Soon he can't see New York. All he can see is the Atlantic Ocean. In the evening the sun starts to go down. Then the sky is red, yellow and blue. It is very beautiful. Felix is hungry, but he is happy, too. For the first time in two years, he is free. He wants to fly all night.`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-7", [
        // Sentence 1
        {
          segments: [
            { text: "Felix flies south.", start: 0 },
          ],
          translation: "Felix voa para o sul.",
        },
        // Sentence 2
        {
          segments: [
            { text: "Soon he can’t", start: 0 },
            { text: "see New York.", start: 1.65 },
          ],
          translation: "Logo ele não consegue mais ver Nova York.",
        },
        // Sentence 3
        {
          segments: [
            { text: "All he can", start: 0 },
            { text: "see is the", start: 1.53 },
            { text: "Atlantic Ocean.", start: 3.06 },
          ],
          translation: "Tudo o que ele consegue ver é o Atlantic Ocean.",
        },
        // Sentence 4
        {
          segments: [
            { text: "In the evening", start: 0 },
            { text: "the sun starts", start: 1.77 },
            { text: "to go down.", start: 3.54 },
          ],
          translation: "No fim da tarde, o sol começa a se pôr.",
        },
        // Sentence 5
        {
          segments: [
            { text: "Then the sky", start: 0 },
            { text: "is red, yellow", start: 1.65 },
            { text: "and blue.", start: 3.36 },
          ],
          translation: "Então o céu fica vermelho, amarelo e azul.",
        },
        // Sentence 6
        {
          segments: [
            { text: "It is very", start: 0 },
            { text: "beautiful.", start: 1.53 },
          ],
          translation: "É muito bonito.",
        },
        // Sentence 7
        {
          segments: [
            { text: "Felix is hungry,", start: 0 },
            { text: "but he is", start: 2.23 },
            { text: "happy, too.", start: 3.7 },
          ],
          translation: "Felix está com fome, mas também está feliz.",
        },
        // Sentence 8
        {
          segments: [
            { text: "For the first", start: 0 },
            { text: "time in two", start: 1.71 },
            { text: "years, he is", start: 3.3 },
            { text: "free.", start: 4.89 },
          ],
          translation: "Pela primeira vez em dois anos, ele está livre.",
        },
        // Sentence 9
        {
          segments: [
            { text: "He wants to", start: 0 },
            { text: "fly all night.", start: 1.59 },
          ],
          translation: "Ele quer voar a noite inteira.",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "Which direction does Felix fly?",
          options: [
            { option: "He flies north." },
            { option: "He flies east." },
            { option: "He flies south.", isCorrect: true },
          ],
        },
        {
          question: "Why is he happy?",
          options: [
            { option: "He is happy because he has a lot of food." },
            {
              option: "He is free for the first time in two years.",
              isCorrect: true,
            },
            { option: "He is happy because he is back in his cage." },
          ],
        },
      ],
    },
    {
      id: "page-8",
      title: "Page 8",
      timestamp: "4:26",
      // LISTEN
      localMedia: `${localBase}/page-8.avif`,
      r2: `${imageBase}/page-8.avif`,
      imageAlt: "Felix spotting a ship during a storm.",
      mediaPosition: "left",
      prose: `Two hours later it starts to rain. Now the sky is black. Soon, Felix can't see the moon or the stars. “Where am I?” he thinks. He remembers his warm cage. “Am I doing the right thing?” He looks down at the cold sea. Then he sees something. Is it a star in the black water? No, it can't be a star. He looks again. It is a ship!`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-8", [
        // Sentence 1
        {
          segments: [
            { text: "Two hours later", start: 0 },
            { text: "it starts to", start: 1.83 },
            { text: "rain.", start: 3.48 },
          ],
          translation: "Duas horas depois, começa a chover.",
        },
        // Sentence 2
        {
          segments: [
            { text: "Now the sky", start: 0 },
            { text: "is black.", start: 1.59 },
          ],
          translation: "Agora o céu está preto.",
        },
        // Sentence 3
        {
          segments: [
            { text: "Soon, Felix can’t", start: 0 },
            { text: "see the moon", start: 1.83 },
            { text: "or the stars.", start: 3.48 },
          ],
          translation: "Logo Felix não consegue mais ver a lua nem as estrelas.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“Where am I?”", start: 0 },
            { text: "he thinks.", start: 1.53 },
          ],
          translation: "“Onde estou?”, pensa ele.",
        },
        // Sentence 5
        {
          segments: [
            { text: "He remembers his", start: 0 },
            { text: "warm cage.", start: 1.89 },
          ],
          translation: "Ele se lembra da sua gaiola quentinha.",
        },
        // Sentence 6
        {
          segments: [
            { text: "“Am I doing", start: 0 },
            { text: "the right thing?”", start: 1.53 },
          ],
          translation: "“Será que estou fazendo a coisa certa?”",
        },
        // Sentence 7
        {
          segments: [
            { text: "He looks down", start: 0 },
            { text: "at the cold", start: 1.71 },
            { text: "sea.", start: 3.3 },
          ],
          translation: "Ele olha para o mar frio lá embaixo.",
        },
        // Sentence 8
        {
          segments: [
            { text: "Then he sees", start: 0 },
            { text: "something.", start: 1.65 },
          ],
          translation: "Então ele vê algo.",
        },
        // Sentence 9
        {
          segments: [
            { text: "Is it a", start: 0 },
            { text: "star in the", start: 1.35 },
            { text: "black water?", start: 2.94 },
          ],
          translation: "Será que é uma estrela na água escura?",
        },
        // Sentence 10
        {
          segments: [
            { text: "No, it can’t", start: 0 },
            { text: "be a star.", start: 1.53 },
          ],
          translation: "Não, não pode ser uma estrela.",
        },
        // Sentence 11
        {
          segments: [
            { text: "He looks again.", start: 0 },
          ],
          translation: "Ele olha de novo.",
        },
        // Sentence 12
        {
          segments: [
            { text: "It is a", start: 0 },
            { text: "ship!", start: 1.35 },
          ],
          translation: "É um navio!",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "How does the weather change?",
          options: [
            {
              option: "It starts to rain and the sky becomes black.",
              isCorrect: true,
            },
            { option: "The sun comes out and the sky becomes red." },
            { option: "It starts to snow and the sky becomes white." },
          ],
        },
        {
          question: "What does Felix see in the water?",
          options: [
            { option: "He sees a star in the black water." },
            { option: "He sees a ship.", isCorrect: true },
            { option: "He sees the moon in the black water." },
          ],
        },
        {
          question: "Is he sure about continuing his journey?",
          options: [
            { option: "Yes, he is sure about his journey." },
            { option: "Yes, he is sure he can find Brazil." },
            {
              option: "No, he wonders if he is doing the right thing.",
              isCorrect: true,
            },
          ],
        },
      ],
    },
    {
      id: "page-9",
      title: "Page 9",
      timestamp: "5:16",
      // LISTEN
      localMedia: `${localBase}/page-9.avif`,
      r2: `${imageBase}/page-9.avif`,
      imageAlt: "Felix leaving a fishing boat after resting.",
      mediaPosition: "left",
      prose: `Felix flies down to the ship. There are hundreds of fish on it. He eats twenty in five minutes, then he sleeps. In the morning a man on the ship sees him. “Oh no!” thinks Felix, but it is all right. The man only wants to take a photograph of him. Felix flies into the sky again. “Good,” he thinks. “It's not raining now, and I'm not hungry.”`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-9", [
        // Sentence 1
        {
          segments: [
            { text: "Felix flies down", start: 0 },
            { text: "to the ship.", start: 1.89 },
          ],
          translation: "Felix desce voando até o navio.",
        },
        // Sentence 2
        {
          segments: [
            { text: "There are hundreds", start: 0 },
            { text: "of fish on", start: 2.01 },
            { text: "it.", start: 3.54 },
          ],
          translation: "Há centenas de peixes nele.",
        },
        // Sentence 3
        {
          segments: [
            { text: "He eats twenty", start: 0 },
            { text: "in five minutes,", start: 1.77 },
            { text: "then he sleeps.", start: 4 },
          ],
          translation: "Ele come vinte em cinco minutos e depois dorme.",
        },
        // Sentence 4
        {
          segments: [
            { text: "In the morning", start: 0 },
            { text: "a man on", start: 1.77 },
            { text: "the ship sees", start: 3.18 },
            { text: "him.", start: 4.89 },
          ],
          translation: "De manhã, um homem no navio vê Felix.",
        },
        // Sentence 5
        {
          segments: [
            { text: "“Oh no!” thinks", start: 0 },
            { text: "Felix, but it", start: 1.65 },
            { text: "is all right.", start: 3.3 },
          ],
          translation: "“Ah, não!”, pensa Felix, mas está tudo bem.",
        },
        // Sentence 6
        {
          segments: [
            { text: "The man only", start: 0 },
            { text: "wants to take", start: 1.65 },
            { text: "a photograph of", start: 3.36 },
            { text: "him.", start: 5.19 },
          ],
          translation: "O homem só quer tirar uma foto dele.",
        },
        // Sentence 7
        {
          segments: [
            { text: "Felix flies into", start: 0 },
            { text: "the sky again.", start: 1.89 },
          ],
          translation: "Felix volta a voar para o céu.",
        },
        // Sentence 8
        {
          segments: [
            { text: "“Good,” he thinks.", start: 0 },
          ],
          translation: "“Ótimo”, pensa ele.",
        },
        // Sentence 9
        {
          segments: [
            { text: "“It’s not raining", start: 0 },
            { text: "now, and I’m", start: 1.83 },
            { text: "not hungry.”", start: 3.36 },
          ],
          translation: "“Agora não está chovendo e eu não estou com fome.”",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "Where does Felix land?",
          options: [
            { option: "He lands on the Statue of Liberty." },
            { option: "He lands on a ship.", isCorrect: true },
            { option: "He lands in a tree in Peru." },
          ],
        },
        {
          question: "What does he eat?",
          options: [
            { option: "He eats fish.", isCorrect: true },
            { option: "He eats bread from the man on the ship." },
            { option: "He eats fruit from the jungle." },
          ],
        },
        {
          question: "Why doesn't he need to be afraid of the man?",
          options: [
            { option: "The man wants to catch him and sell him." },
            { option: "The man wants to give him to a boy." },
            {
              option: "The man only wants to take a photograph of him.",
              isCorrect: true,
            },
          ],
        },
      ],
    },
    {
      id: "page-10",
      title: "Page 10",
      timestamp: "5:56",
      // LISTEN
      localMedia: `${localBase}/page-10.avif`,
      r2: `${imageBase}/page-10.avif`,
      imageAlt: "Felix meeting a large bird above Machu Picchu.",
      mediaPosition: "left",
      prose: `Two days later Felix flies across Peru. He looks down and sees the Inca city of Machu Picchu. “Those old stone buildings look interesting,” he thinks. “I know — I can stop there tonight.” Felix starts to fly down to the buildings. Then he sees a big bird with beautiful black and white feathers. It is sitting on a stone.`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-10", [
        // Sentence 1
        {
          segments: [
            { text: "Two days later", start: 0 },
            { text: "Felix flies across", start: 1.77 },
            { text: "Peru.", start: 3.78 },
          ],
          translation: "Dois dias depois, Felix voa pelo Peru.",
        },
        // Sentence 2
        {
          segments: [
            { text: "He looks down", start: 0 },
            { text: "and sees the", start: 1.71 },
            { text: "Inca city of", start: 3.36 },
            { text: "Machu Picchu.", start: 5.01 },
          ],
          translation: "Ele olha para baixo e vê a cidade inca de Machu Picchu.",
        },
        // Sentence 3
        {
          segments: [
            { text: "“Those old stone", start: 0 },
            { text: "buildings look interesting,”", start: 1.83 },
            { text: "he thinks.", start: 4.32 },
          ],
          translation: "“Aquelas antigas construções de pedra parecem interessantes”, pensa ele.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“I know —", start: 0 },
            { text: "I can stop", start: 1.35 },
            { text: "there tonight.”", start: 2.88 },
          ],
          translation: "“Já sei — posso parar ali esta noite.”",
        },
        // Sentence 5
        {
          segments: [
            { text: "Felix starts to", start: 0 },
            { text: "fly down to", start: 1.83 },
            { text: "the buildings.", start: 3.42 },
          ],
          translation: "Felix começa a voar para baixo, em direção às construções.",
        },
        // Sentence 6
        {
          segments: [
            { text: "Then he sees", start: 0 },
            { text: "a big bird", start: 1.65 },
            { text: "with beautiful black", start: 3.18 },
            { text: "and white feathers.", start: 5.31 },
          ],
          translation: "Então ele vê um pássaro grande com lindas penas pretas e brancas.",
        },
        // Sentence 7
        {
          segments: [
            { text: "It is sitting", start: 0 },
            { text: "on a stone.", start: 1.71 },
          ],
          translation: "Ele está pousado numa pedra.",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "Which country is Felix flying across?",
          options: [
            { option: "He is flying across Peru.", isCorrect: true },
            { option: "He is flying across Brazil." },
            { option: "He is flying across New York." },
          ],
        },
        {
          question: "What city does he see?",
          options: [
            { option: "He sees the city of Rio." },
            { option: "He sees the city of New York." },
            {
              option: "He sees the Inca city of Machu Picchu.",
              isCorrect: true,
            },
          ],
        },
        {
          question: "What big bird does he meet?",
          options: [
            { option: "He meets a small grey and white bird." },
            {
              option: "He meets a big bird with black and white feathers.",
              isCorrect: true,
            },
            { option: "He meets a big bird with blue and yellow feathers." },
          ],
        },
      ],
    },
    {
      id: "page-11",
      title: "Page 11",
      timestamp: "6:30",
      // LISTEN
      localMedia: `${localBase}/page-11.avif`,
      r2: `${imageBase}/page-11.avif`,
      imageAlt: "Felix talking to a large Andean bird.",
      mediaPosition: "left",
      prose: `“Hello, you're not from Peru, are you?” says the bird. Felix tells his story. “Two years in a cage in New York?!” says the bird. “Yes,” answers Felix, “but now I'm going home. Can you tell me how to get there?” “I have a friend — Aca — in Rio,” says the bird. “He knows the jungle. Go there and ask him.”`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-11", [
        // Sentence 1
        {
          segments: [
            { text: "“Hello, you’re not", start: 0 },
            { text: "from Peru, are", start: 1.83 },
            { text: "you?” says the", start: 3.54 },
            { text: "bird.", start: 5.19 },
          ],
          translation: "“Olá, você não é do Peru, é?”, diz o pássaro.",
        },
        // Sentence 2
        {
          segments: [
            { text: "Felix tells his", start: 0 },
            { text: "story.", start: 1.83 },
          ],
          translation: "Felix conta a sua história.",
        },
        // Sentence 3
        {
          segments: [
            { text: "“Two years in", start: 0 },
            { text: "a cage in", start: 1.65 },
            { text: "New York?!” says", start: 3.12 },
            { text: "the bird.", start: 4.83 },
          ],
          translation: "“Dois anos numa gaiola em Nova York?!”, diz o pássaro.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“Yes,” answers Felix,", start: 0 },
            { text: "“but now I’m", start: 2.35 },
            { text: "going home. Can", start: 3.88 },
            { text: "you tell me", start: 5.65 },
            { text: "how to get", start: 7.24 },
            { text: "there?”", start: 8.77 },
          ],
          translation: "“Sim”, responde Felix, “mas agora estou indo para casa. Você pode me dizer como eu chego lá?”",
        },
        // Sentence 5
        {
          segments: [
            { text: "“I have a", start: 0 },
            { text: "friend — Aca", start: 1.41 },
            { text: "— in Rio,”", start: 3 },
            { text: "says the bird.", start: 4.35 },
          ],
          translation: "“Tenho um amigo — Aca — no Rio”, diz o pássaro.",
        },
        // Sentence 6
        {
          segments: [
            { text: "“He knows the", start: 0 },
            { text: "jungle. Go there", start: 1.65 },
            { text: "and ask him.”", start: 3.48 },
          ],
          translation: "“Ele conhece a selva. Vá até lá e pergunte a ele.”",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "What does Felix tell the bird?",
          options: [
            {
              option:
                "He tells his story about living in a cage and going home.",
              isCorrect: true,
            },
            { option: "He tells the bird about the ship and the fish." },
            { option: "He tells the bird where to find food in Peru." },
          ],
        },
        {
          question: "Who can help him in Rio?",
          options: [
            { option: "The small grey and white bird can help him." },
            { option: "The boy’s father can help him." },
            { option: "Aca can help him in Rio.", isCorrect: true },
          ],
        },
      ],
    },
    {
      id: "page-12",
      title: "Page 12",
      timestamp: "7:08",
      // LISTEN
      localMedia: `${localBase}/page-12.avif`,
      r2: `${imageBase}/page-12.avif`,
      imageAlt: "Felix flying over a colorful celebration in Rio.",
      mediaPosition: "left",
      prose: `Felix flies from Peru to Rio. There he sees a lot of people in the street. He can hear music and see some birds in a tree. Is one of them Aca? “Aca! Aca!” he says. “Yes, that's me,” answers one of the birds. Felix can't see him. Then a boy sees Felix. “Look at the bird,” he says to his father. “Can I have him? Can I? Please?”`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-12", [
        // Sentence 1
        {
          segments: [
            { text: "Felix flies from", start: 0 },
            { text: "Peru to Rio.", start: 1.89 },
          ],
          translation: "Felix voa do Peru para o Rio.",
        },
        // Sentence 2
        {
          segments: [
            { text: "There he sees", start: 0 },
            { text: "a lot of", start: 1.71 },
            { text: "people in the", start: 3.12 },
            { text: "street.", start: 4.83 },
          ],
          translation: "Lá ele vê muita gente na rua.",
        },
        // Sentence 3
        {
          segments: [
            { text: "He can hear", start: 0 },
            { text: "music and see", start: 1.59 },
            { text: "some birds in", start: 3.3 },
            { text: "a tree.", start: 5.01 },
          ],
          translation: "Ele consegue ouvir música e ver alguns pássaros numa árvore.",
        },
        // Sentence 4
        {
          segments: [
            { text: "Is one of", start: 0 },
            { text: "them Aca?", start: 1.47 },
          ],
          translation: "Será que um deles é Aca?",
        },
        // Sentence 5
        {
          segments: [
            { text: "“Aca! Aca!” he", start: 0 },
            { text: "says.", start: 1.53 },
          ],
          translation: "“Aca! Aca!”, diz ele.",
        },
        // Sentence 6
        {
          segments: [
            { text: "“Yes, that’s me,”", start: 0 },
            { text: "answers one of", start: 1.65 },
            { text: "the birds.", start: 3.42 },
          ],
          translation: "“Sim, sou eu”, responde um dos pássaros.",
        },
        // Sentence 7
        {
          segments: [
            { text: "Felix can’t see", start: 0 },
            { text: "him.", start: 1.77 },
          ],
          translation: "Felix não consegue vê-lo.",
        },
        // Sentence 8
        {
          segments: [
            { text: "Then a boy", start: 0 },
            { text: "sees Felix.", start: 1.53 },
          ],
          translation: "Então um menino vê Felix.",
        },
        // Sentence 9
        {
          segments: [
            { text: "“Look at the", start: 0 },
            { text: "bird,” he says", start: 1.59 },
            { text: "to his father.", start: 3.24 },
          ],
          translation: "“Olha o pássaro”, diz ele ao pai.",
        },
        // Sentence 10
        {
          segments: [
            { text: "“Can I have", start: 0 },
            { text: "him? Can I?", start: 1.53 },
            { text: "Please?”", start: 3.35 },
          ],
          translation: "“Posso ficar com ele? Posso? Por favor?”",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "Who is Felix looking for in Rio?",
          options: [
            { option: "He is looking for his family." },
            { option: "He is looking for Aca.", isCorrect: true },
            {
              option: "He is looking for the bird from the Statue of Liberty.",
            },
          ],
        },
        {
          question: "Why does the boy want Felix?",
          options: [
            { option: "He wants to have Felix as a pet.", isCorrect: true },
            { option: "He wants to take a photograph of Felix." },
            { option: "He wants to give Felix some food." },
          ],
        },
      ],
    },
    {
      id: "page-13",
      title: "Page 13",
      timestamp: "7:50",
      // LISTEN
      localMedia: `${localBase}/page-13.avif`,
      r2: `${imageBase}/page-13.avif`,
      imageAlt: "Aca rescuing Felix from a man in Rio.",
      mediaPosition: "left",
      prose: `At first, Felix doesn't see the boy or his father. He is looking at all the birds in the trees. “Aca! Aca!” says Felix. Then there is a warm hand on his neck. He fights with his wings and his feet. “Help! Help!” Aca helps him. “Aiiieee!!!” says the man. The two birds fly into the sky. “Thank you,” says Felix. Then he tells Aca his story.`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-13", [
        // Sentence 1
        {
          segments: [
            { text: "At first, Felix", start: 0 },
            { text: "doesn’t see the", start: 1.77 },
            { text: "boy or his", start: 3.54 },
            { text: "father.", start: 5.07 },
          ],
          translation: "A princípio, Felix não vê o menino nem o pai dele.",
        },
        // Sentence 2
        {
          segments: [
            { text: "He is looking", start: 0 },
            { text: "at all the", start: 1.71 },
            { text: "birds in the", start: 3.24 },
            { text: "trees.", start: 4.89 },
          ],
          translation: "Ele está olhando para todos os pássaros nas árvores.",
        },
        // Sentence 3
        {
          segments: [
            { text: "“Aca! Aca!” says", start: 0 },
            { text: "Felix.", start: 1.65 },
          ],
          translation: "“Aca! Aca!”, diz Felix.",
        },
        // Sentence 4
        {
          segments: [
            { text: "Then there is", start: 0 },
            { text: "a warm hand", start: 1.71 },
            { text: "on his neck.", start: 3.3 },
          ],
          translation: "Então ele sente uma mão quente em seu pescoço.",
        },
        // Sentence 5
        {
          segments: [
            { text: "He fights with", start: 0 },
            { text: "his wings and", start: 1.77 },
            { text: "his feet.", start: 3.48 },
          ],
          translation: "Ele se debate com as asas e os pés.",
        },
        // Sentence 6
        {
          segments: [
            { text: "“Help! Help!”", start: 0 },
          ],
          translation: "“Socorro! Socorro!”",
        },
        // Sentence 7
        {
          segments: [
            { text: "Aca helps him.", start: 0 },
          ],
          translation: "Aca o ajuda.",
        },
        // Sentence 8
        {
          segments: [
            { text: "“Aiiieee!!!” says the", start: 0 },
            { text: "man.", start: 1.89 },
          ],
          translation: "“Aiiieee!!!” grita o homem.",
        },
        // Sentence 9
        {
          segments: [
            { text: "The two birds", start: 0 },
            { text: "fly into the", start: 1.71 },
            { text: "sky.", start: 3.36 },
          ],
          translation: "Os dois pássaros voam para o céu.",
        },
        // Sentence 10
        {
          segments: [
            { text: "“Thank you,” says", start: 0 },
            { text: "Felix.", start: 1.77 },
          ],
          translation: "“Obrigado”, diz Felix.",
        },
        // Sentence 11
        {
          segments: [
            { text: "Then he tells", start: 0 },
            { text: "Aca his story.", start: 1.71 },
          ],
          translation: "Depois ele conta a Aca a sua história.",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "Who catches Felix?",
          options: [
            { option: "Aca catches him." },
            { option: "A boy in the street catches him." },
            { option: "The boy’s father catches him.", isCorrect: true },
          ],
        },
        {
          question: "Who helps him escape?",
          options: [
            { option: "The boy helps him escape." },
            { option: "Aca helps him escape.", isCorrect: true },
            {
              option: "The man with the warm hand helps him escape.",
            },
          ],
        },
        {
          question: "What does Felix do after he escapes?",
          options: [
            { option: "He tells Aca his story.", isCorrect: true },
            { option: "He flies back to New York." },
            { option: "He eats twenty fish on a ship." },
          ],
        },
      ],
    },
    {
      id: "page-14",
      title: "Page 14",
      timestamp: "8:34",
      // LISTEN
      localMedia: `${localBase}/page-14.avif`,
      r2: `${imageBase}/page-14.avif`,
      imageAlt: "Felix and Aca discovering road construction in the jungle.",
      mediaPosition: "left",
      prose: `Felix and Aca fly from Rio to the jungle. In the evening Felix says, “Yes, I remember that village. My home's very near here. It's only...” Then he stops. In front of them, there are a lot of men and machines. “Oh no, they're making a new road!” says Aca. “But... where's my home?” asks Felix. “And where's my family?”`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-14", [
        // Sentence 1
        {
          segments: [
            { text: "Felix and Aca", start: 0 },
            { text: "fly from Rio", start: 1.71 },
            { text: "to the jungle.", start: 3.36 },
          ],
          translation: "Felix e Aca voam do Rio até a selva.",
        },
        // Sentence 2
        {
          segments: [
            { text: "In the evening", start: 0 },
            { text: "Felix says, “Yes,", start: 1.77 },
            { text: "I remember that", start: 3.94 },
            { text: "village. My home’s", start: 5.77 },
            { text: "very near here.", start: 7.66 },
            { text: "It’s only...”", start: 9.78 },
          ],
          translation: "Ao anoitecer, Felix diz: “Sim, eu me lembro daquela vila. Minha casa é bem aqui perto. Fica só...”",
        },
        // Sentence 3
        {
          segments: [
            { text: "Then he stops.", start: 0 },
          ],
          translation: "Então ele para.",
        },
        // Sentence 4
        {
          segments: [
            { text: "In front of", start: 0 },
            { text: "them, there are", start: 1.59 },
            { text: "a lot of", start: 3.36 },
            { text: "men and machines.", start: 4.77 },
          ],
          translation: "À frente deles, há muitos homens e máquinas.",
        },
        // Sentence 5
        {
          segments: [
            { text: "“Oh no, they’re", start: 0 },
            { text: "making a new", start: 1.65 },
            { text: "road!” says Aca.", start: 3.3 },
          ],
          translation: "“Ah, não! Estão construindo uma estrada nova!”, diz Aca.",
        },
        // Sentence 6
        {
          segments: [
            { text: "“But... where’s my", start: 0 },
            { text: "home?” asks Felix.", start: 1.71 },
          ],
          translation: "“Mas... onde fica a minha casa?”, pergunta Felix.",
        },
        // Sentence 7
        {
          segments: [
            { text: "“And where’s my", start: 0 },
            { text: "family?”", start: 1.71 },
          ],
          translation: "“E onde está a minha família?”",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "What are the men building?",
          options: [
            { option: "They are building a new village." },
            { option: "They are building a new road.", isCorrect: true },
            { option: "They are building a new cage for Felix." },
          ],
        },
        {
          question: "Why is Felix worried?",
          options: [
            { option: "He is tired after the long journey." },
            { option: "He does not like the village." },
            {
              option: "He cannot see his home or his family.",
              isCorrect: true,
            },
          ],
        },
      ],
    },
    {
      id: "page-15",
      title: "Page 15",
      timestamp: "9:10",
      // LISTEN
      localMedia: `${localBase}/page-15.avif`,
      r2: `${imageBase}/page-15.avif`,
      imageAlt: "Felix reuniting with his family in the jungle.",
      mediaPosition: "left",
      prose: `The two birds fly over the new road, then they stop in a tree near the village. Felix is tired and sad. “I'm sorry,” says Aca. Then Felix sees a small blue and yellow feather in the air. He looks up. There, above the trees, are four birds. “It's them, Aca!” he says. “It's my family!” Then he flies into the sky. The birds see him. “Felix, is it you?” they ask. “Yes,” answers Felix. “I'm home!!!”`,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-15", [
        // Sentence 1
        {
          segments: [
            { text: "The two birds", start: 0 },
            { text: "fly over the", start: 1.71 },
            { text: "new road, then", start: 3.36 },
            { text: "they stop in", start: 5.07 },
            { text: "a tree near", start: 6.72 },
            { text: "the village.", start: 8.31 },
          ],
          translation: "Os dois pássaros voam sobre a estrada nova e depois param numa árvore perto da vila.",
        },
        // Sentence 2
        {
          segments: [
            { text: "Felix is tired", start: 0 },
            { text: "and sad.", start: 1.77 },
          ],
          translation: "Felix está cansado e triste.",
        },
        // Sentence 3
        {
          segments: [
            { text: "“I’m sorry,” says", start: 0 },
            { text: "Aca.", start: 1.71 },
          ],
          translation: "“Sinto muito”, diz Aca.",
        },
        // Sentence 4
        {
          segments: [
            { text: "Then Felix sees", start: 0 },
            { text: "a small blue", start: 1.83 },
            { text: "and yellow feather", start: 3.48 },
            { text: "in the air.", start: 5.49 },
          ],
          translation: "Então Felix vê uma pequena pena azul e amarela no ar.",
        },
        // Sentence 5
        {
          segments: [
            { text: "He looks up.", start: 0 },
          ],
          translation: "Ele olha para cima.",
        },
        // Sentence 6
        {
          segments: [
            { text: "There, above the", start: 0 },
            { text: "trees, are four", start: 1.83 },
            { text: "birds.", start: 3.6 },
          ],
          translation: "Lá, acima das árvores, estão quatro pássaros.",
        },
        // Sentence 7
        {
          segments: [
            { text: "“It’s them, Aca!”", start: 0 },
            { text: "he says.", start: 1.65 },
          ],
          translation: "“São eles, Aca!”, diz ele.",
        },
        // Sentence 8
        {
          segments: [
            { text: "“It’s my family!”", start: 0 },
          ],
          translation: "“É a minha família!”",
        },
        // Sentence 9
        {
          segments: [
            { text: "Then he flies", start: 0 },
            { text: "into the sky.", start: 1.71 },
          ],
          translation: "Então ele voa para o céu.",
        },
        // Sentence 10
        {
          segments: [
            { text: "The birds see", start: 0 },
            { text: "him.", start: 1.71 },
          ],
          translation: "Os pássaros o veem.",
        },
        // Sentence 11
        {
          segments: [
            { text: "“Felix, is it", start: 0 },
            { text: "you?” they ask.", start: 1.59 },
          ],
          translation: "“Felix, é você?”, perguntam eles.",
        },
        // Sentence 12
        {
          segments: [
            { text: "“Yes,” answers Felix.", start: 0 },
          ],
          translation: "“Sim”, responde Felix.",
        },
        // Sentence 13
        {
          segments: [
            { text: "“I’m home!!!”", start: 0 },
          ],
          translation: "“Cheguei em casa!!!”",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "What does Felix see above the trees?",
          options: [
            { option: "He sees four birds: his family.", isCorrect: true },
            { option: "He sees a lot of men and machines." },
            { option: "He sees a new road above the trees." },
          ],
        },
        {
          question: "Does he find his family?",
          options: [
            { option: "No, he does not." },
            { option: "Yes, he does.", isCorrect: true },
          ],
        },
        {
          question: "How does he feel at the end?",
          options: [
            { option: "He is sad because his home is gone." },
            { option: "He is angry with Aca." },
            { option: "He is happy to be home.", isCorrect: true },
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
            alt: "Felix in his cage high above New York City.",
            summary:
              "Felix lives in a cage in New York, but he wants to go home.",
          },
          {
            img: `${imageBase}/page-2.avif`,
            alt: "Felix looking at the moon from his cage at night.",
            summary:
              "Every night Felix remembers his old life in the Brazilian jungle.",
          },
          {
            img: `${imageBase}/page-3.avif`,
            alt: "Felix remembering his family in the Brazilian jungle.",
            summary:
              "Felix closes his eyes and dreams about his family in the jungle.",
          },
          {
            img: `${imageBase}/page-4.avif`,
            alt: "Mr Baxter leaving Felix's cage open.",
            summary:
              "Mr Baxter forgets to shut the cage, and Felix sees an open window.",
          },
          {
            img: `${imageBase}/page-5.avif`,
            alt: "Felix flying through New York above a café.",
            summary: "Felix flies out of the window and through the cold city.",
          },
          {
            img: `${imageBase}/page-6.avif`,
            alt: "Felix resting on the Statue of Liberty.",
            summary:
              "Felix stops on the Statue of Liberty and says he is going home.",
          },
          {
            img: `${imageBase}/page-7.avif`,
            alt: "Felix flying south over the Atlantic at sunset.",
            summary:
              "Felix flies south over the Atlantic Ocean and feels happy and free.",
          },
          {
            img: `${imageBase}/page-8.avif`,
            alt: "Felix spotting a ship during a storm.",
            summary:
              "It starts to rain, and Felix sees a ship in the dark sea.",
          },
          {
            img: `${imageBase}/page-9.avif`,
            alt: "Felix leaving a fishing boat after resting.",
            summary: "Felix lands on a ship and eats a lot of fish.",
          },
          {
            img: `${imageBase}/page-10.avif`,
            alt: "Felix meeting a large bird above Machu Picchu.",
            summary:
              "Felix flies across Peru and sees a big bird at Machu Picchu.",
          },
          {
            img: `${imageBase}/page-11.avif`,
            alt: "Felix talking to a large Andean bird.",
            summary: "A big bird tells Felix to find his friend Aca in Rio.",
          },
          {
            img: `${imageBase}/page-12.avif`,
            alt: "Felix flying over a colorful celebration in Rio.",
            summary: "Felix arrives in Rio and calls Aca, but a boy wants him.",
          },
          {
            img: `${imageBase}/page-13.avif`,
            alt: "Aca rescuing Felix from a man in Rio.",
            summary: "Aca helps Felix escape from a man in Rio.",
          },
          {
            img: `${imageBase}/page-14.avif`,
            alt: "Felix and Aca discovering road construction in the jungle.",
            summary:
              "Felix and Aca find men building a new road in the jungle.",
          },
          {
            img: `${imageBase}/page-15.avif`,
            alt: "Felix reuniting with his family in the jungle.",
            summary:
              "Felix looks up and sees his family in the sky above the trees.",
          },
        ],
      },
    },
  ] satisfies AudiobookSection[],
};
