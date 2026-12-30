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
            { word: "Felix" },
            { word: "is" },
            { word: "a" },
            { word: "blue" },
            { word: "and" },
            { word: "yellow" },
            { word: "bird" },
            { word: "from" },
            { word: "Brazil." },
          ],
          translation: "Felix é um pássaro azul e amarelo do Brasil.",
        },
        // Sentence 2
        {
          segments: [
            { word: "He" },
            { word: "lives" },
            { word: "with" },
            { word: "the" },
            { word: "Baxter" },
            { word: "family" },
            { word: "in" },
            { word: "New" },
            { word: "York." },
          ],
          translation: "Ele mora com a família Baxter em Nova York.",
        },
        // Sentence 3
        {
          segments: [
            { word: "His" },
            { word: "home" },
            { word: "is" },
            { word: "a" },
            { word: "big" },
            { word: "cage." },
          ],
          translation: "A casa dele é uma gaiola grande.",
        },
        // Sentence 4
        {
          segments: [
            { word: "It" },
            { word: "is" },
            { word: "on" },
            { word: "the" },
            { word: "fortieth" },
            { word: "floor" },
            { word: "of" },
            { word: "a" },
            { word: "tall" },
            { word: "building." },
          ],
          translation: "Ela fica no quadragésimo andar de um prédio alto.",
        },
        // Sentence 5
        {
          segments: [
            { word: "Felix" },
            { word: "likes" },
            { word: "the" },
            { word: "Baxters," },
            { word: "and" },
            { word: "the" },
            { word: "Baxters" },
            { word: "like" },
            { word: "him." },
          ],
          translation: "Felix gosta dos Baxter, e os Baxter gostam dele.",
        },
        // Sentence 6
        {
          segments: [
            { word: "They" },
            { word: "give" },
            { word: "him" },
            { word: "food." },
          ],
          translation: "Eles dão comida para ele.",
        },
        // Sentence 7
        {
          segments: [
            { word: "They" },
            { word: "talk" },
            { word: "to" },
            { word: "him" },
            { word: "and" },
            { word: "show" },
            { word: "him" },
            { word: "to" },
            { word: "all" },
            { word: "their" },
            { word: "friends." },
          ],
          translation: "Eles conversam com ele e o mostram para todos os seus amigos.",
        },
        // Sentence 8
        {
          segments: [
            { word: "But" },
            { word: "Felix" },
            { word: "isn’t" },
            { word: "happy." },
          ],
          translation: "Mas Felix não está feliz.",
        },
        // Sentence 9
        {
          segments: [
            { word: "He" },
            { word: "wants" },
            { word: "to" },
            { word: "go" },
            { word: "home" },
            { word: "to" },
            { word: "Brazil." },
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
            { word: "Every" },
            { word: "night" },
            { word: "Felix" },
            { word: "looks" },
            { word: "up" },
            { word: "at" },
            { word: "the" },
            { word: "sky." },
          ],
          translation: "Todas as noites Felix olha para o céu.",
        },
        // Sentence 2
        {
          segments: [
            { word: "He" },
            { word: "can" },
            { word: "see" },
            { word: "the" },
            { word: "whole" },
            { word: "city." },
          ],
          translation: "Ele consegue ver a cidade inteira.",
        },
        // Sentence 3
        {
          segments: [
            { word: "It" },
            { word: "is" },
            { word: "big" },
            { word: "and" },
            { word: "exciting." },
          ],
          translation: "Ela é grande e empolgante.",
        },
        // Sentence 4
        {
          segments: [
            { word: "It" },
            { word: "is" },
            { word: "home" },
            { word: "for" },
            { word: "the" },
            { word: "Baxters," },
            { word: "but" },
            { word: "not" },
            { word: "for" },
            { word: "Felix." },
          ],
          translation: "Ela é a casa dos Baxter, mas não de Felix.",
        },
        // Sentence 5
        {
          segments: [
            { word: "He" },
            { word: "remembers" },
            { word: "the" },
            { word: "big," },
            { word: "yellow" },
            { word: "moon" },
            { word: "in" },
            { word: "Brazil." },
          ],
          translation: "Ele se lembra da lua grande e amarela no Brasil.",
        },
        // Sentence 6
        {
          segments: [
            { word: "Then" },
            { word: "he" },
            { word: "remembers" },
            { word: "his" },
            { word: "last" },
            { word: "day" },
            { word: "in" },
            { word: "the" },
            { word: "jungle." },
          ],
          translation: "Depois ele se lembra do seu último dia na selva.",
        },
        // Sentence 7
        {
          segments: [
            { word: "The" },
            { word: "two" },
            { word: "men" },
            { word: "with" },
            { word: "white" },
            { word: "hats." },
          ],
          translation: "Os dois homens com chapéus brancos.",
        },
        // Sentence 8
        {
          segments: [
            { word: "The" },
            { word: "big" },
            { word: "box." },
          ],
          translation: "A caixa grande.",
        },
        // Sentence 9
        {
          segments: [
            { word: "The" },
            { word: "long" },
            { word: "plane" },
            { word: "journey." },
          ],
          translation: "A longa viagem de avião.",
        },
        // Sentence 10
        {
          segments: [
            { word: "The" },
            { word: "shop" },
            { word: "—" },
            { word: "“Beautiful" },
            { word: "Birds”" },
            { word: "—" },
            { word: "in" },
            { word: "New" },
            { word: "York." },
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
            { word: "Felix" },
            { word: "closes" },
            { word: "his" },
            { word: "eyes." },
          ],
          translation: "Felix fecha os olhos.",
        },
        // Sentence 2
        {
          segments: [
            { word: "Now" },
            { word: "he" },
            { word: "can’t" },
            { word: "see" },
            { word: "the" },
            { word: "city" },
            { word: "and" },
            { word: "the" },
            { word: "snow." },
          ],
          translation: "Agora ele não consegue ver a cidade nem a neve.",
        },
        // Sentence 3
        {
          segments: [
            { word: "He" },
            { word: "can" },
            { word: "see" },
            { word: "other" },
            { word: "things." },
          ],
          translation: "Ele consegue ver outras coisas.",
        },
        // Sentence 4
        {
          segments: [
            { word: "He" },
            { word: "can" },
            { word: "see" },
            { word: "the" },
            { word: "life" },
            { word: "he" },
            { word: "loves." },
          ],
          translation: "Ele consegue ver a vida que ama.",
        },
        // Sentence 5
        {
          segments: [
            { word: "“I" },
            { word: "want" },
            { word: "to" },
            { word: "be" },
            { word: "with" },
            { word: "my" },
            { word: "family" },
            { word: "again,”" },
            { word: "he" },
            { word: "thinks." },
          ],
          translation: "“Quero ficar com a minha família de novo”, pensa ele.",
        },
        // Sentence 6
        {
          segments: [
            { word: "“I" },
            { word: "want" },
            { word: "to" },
            { word: "fly" },
            { word: "home" },
            { word: "to" },
            { word: "the" },
            { word: "jungle." },
            { word: "It’s" },
            { word: "warm" },
            { word: "there" },
            { word: "and" },
            { word: "the" },
            { word: "trees" },
            { word: "are" },
            { word: "always" },
            { word: "green.”" },
          ],
          translation: "“Quero voar para casa, para a selva. Lá é quente e as árvores estão sempre verdes.”",
        },
        // Sentence 7
        {
          segments: [
            { word: "He" },
            { word: "puts" },
            { word: "his" },
            { word: "head" },
            { word: "under" },
            { word: "one" },
            { word: "wing." },
          ],
          translation: "Ele coloca a cabeça debaixo de uma asa.",
        },
        // Sentence 8
        {
          segments: [
            { word: "“One" },
            { word: "day,”" },
            { word: "he" },
            { word: "says." },
          ],
          translation: "“Um dia”, diz ele.",
        },
        // Sentence 9
        {
          segments: [
            { word: "“One" },
            { word: "day.”" },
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
            { word: "“One" },
            { word: "day”" },
            { word: "comes" },
            { word: "two" },
            { word: "weeks" },
            { word: "later." },
          ],
          translation: "“Um dia” chega duas semanas depois.",
        },
        // Sentence 2
        {
          segments: [
            { word: "Mr" },
            { word: "Baxter" },
            { word: "opens" },
            { word: "Felix’s" },
            { word: "cage" },
            { word: "to" },
            { word: "give" },
            { word: "him" },
            { word: "some" },
            { word: "food." },
          ],
          translation: "O Sr. Baxter abre a gaiola de Felix para lhe dar um pouco de comida.",
        },
        // Sentence 3
        {
          segments: [
            { word: "Then" },
            { word: "he" },
            { word: "hears" },
            { word: "the" },
            { word: "telephone." },
          ],
          translation: "Então ele ouve o telefone tocar.",
        },
        // Sentence 4
        {
          segments: [
            { word: "“Can" },
            { word: "you" },
            { word: "answer" },
            { word: "that," },
            { word: "George?”" },
            { word: "asks" },
            { word: "Mrs" },
            { word: "Baxter," },
            { word: "“I’m" },
            { word: "in" },
            { word: "the" },
            { word: "bath.”" },
          ],
          translation: "“Pode atender, George?”, pergunta a Sra. Baxter. “Estou no banho.”",
        },
        // Sentence 5
        {
          segments: [
            { word: "“OK,”" },
            { word: "says" },
            { word: "Mr" },
            { word: "Baxter." },
          ],
          translation: "“Está bem”, diz o Sr. Baxter.",
        },
        // Sentence 6
        {
          segments: [
            { word: "He" },
            { word: "goes" },
            { word: "to" },
            { word: "the" },
            { word: "phone," },
            { word: "but" },
            { word: "forgets" },
            { word: "to" },
            { word: "shut" },
            { word: "Felix’s" },
            { word: "cage." },
          ],
          translation: "Ele vai até o telefone, mas esquece de fechar a gaiola de Felix.",
        },
        // Sentence 7
        {
          segments: [
            { word: "Felix" },
            { word: "can" },
            { word: "see" },
            { word: "an" },
            { word: "open" },
            { word: "window." },
          ],
          translation: "Felix vê uma janela aberta.",
        },
        // Sentence 8
        {
          segments: [
            { word: "“This" },
            { word: "is" },
            { word: "it!”" },
            { word: "he" },
            { word: "thinks." },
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
            { word: "He" },
            { word: "flies" },
            { word: "out" },
            { word: "of" },
            { word: "his" },
            { word: "cage" },
            { word: "and" },
            { word: "out" },
            { word: "of" },
            { word: "the" },
            { word: "window." },
          ],
          translation: "Ele sai voando da gaiola e atravessa a janela.",
        },
        // Sentence 2
        {
          segments: [
            { word: "The" },
            { word: "air" },
            { word: "under" },
            { word: "his" },
            { word: "wings" },
            { word: "is" },
            { word: "very" },
            { word: "cold." },
          ],
          translation: "O ar debaixo das suas asas é muito frio.",
        },
        // Sentence 3
        {
          segments: [
            { word: "Behind" },
            { word: "him," },
            { word: "he" },
            { word: "hears," },
            { word: "“Hey!" },
            { word: "Felix!”" },
          ],
          translation: "Ele ouve, atrás de si: “Ei! Felix!”",
        },
        // Sentence 4
        {
          segments: [
            { word: "But" },
            { word: "he" },
            { word: "doesn’t" },
            { word: "go" },
            { word: "back." },
          ],
          translation: "Mas ele não volta.",
        },
        // Sentence 5
        {
          segments: [
            { word: "He" },
            { word: "looks" },
            { word: "down" },
            { word: "at" },
            { word: "the" },
            { word: "streets" },
            { word: "and" },
            { word: "buildings" },
            { word: "and" },
            { word: "flies" },
            { word: "through" },
            { word: "the" },
            { word: "city." },
          ],
          translation: "Ele olha para as ruas e os prédios lá embaixo e voa pela cidade.",
        },
        // Sentence 6
        {
          segments: [
            { word: "A" },
            { word: "girl" },
            { word: "in" },
            { word: "a" },
            { word: "café" },
            { word: "with" },
            { word: "her" },
            { word: "mother" },
            { word: "sees" },
            { word: "him." },
          ],
          translation: "Uma menina num café com a mãe avista Felix.",
        },
        // Sentence 7
        {
          segments: [
            { word: "“Look!”" },
            { word: "she" },
            { word: "says." },
          ],
          translation: "“Olha!”, diz ela.",
        },
        // Sentence 8
        {
          segments: [
            { word: "Her" },
            { word: "mother" },
            { word: "does" },
            { word: "not" },
            { word: "hear." },
          ],
          translation: "A mãe dela não ouve.",
        },
        // Sentence 9
        {
          segments: [
            { word: "She" },
            { word: "is" },
            { word: "reading" },
            { word: "her" },
            { word: "newspaper." },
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
            { word: "After" },
            { word: "an" },
            { word: "hour" },
            { word: "Felix" },
            { word: "stops." },
          ],
          translation: "Depois de uma hora, Felix para.",
        },
        // Sentence 2
        {
          segments: [
            { word: "He" },
            { word: "stands" },
            { word: "on" },
            { word: "the" },
            { word: "head" },
            { word: "of" },
            { word: "the" },
            { word: "Statue" },
            { word: "of" },
            { word: "Liberty." },
          ],
          translation: "Ele pousa na cabeça da Estátua da Liberdade.",
        },
        // Sentence 3
        {
          segments: [
            { word: "“Where" },
            { word: "are" },
            { word: "you" },
            { word: "from?”" },
            { word: "asks" },
            { word: "a" },
            { word: "small," },
            { word: "grey" },
            { word: "and" },
            { word: "white" },
            { word: "bird" },
            { word: "beside" },
            { word: "him." },
          ],
          translation: "“De onde você é?”, pergunta um pássaro pequeno, cinza e branco ao seu lado.",
        },
        // Sentence 4
        {
          segments: [
            { word: "“I’m" },
            { word: "from" },
            { word: "Brazil,”" },
            { word: "answers" },
            { word: "Felix." },
          ],
          translation: "“Sou do Brasil”, responde Felix.",
        },
        // Sentence 5
        {
          segments: [
            { word: "“And" },
            { word: "where" },
            { word: "are" },
            { word: "you" },
            { word: "going?”" },
            { word: "asks" },
            { word: "the" },
            { word: "bird." },
          ],
          translation: "“E para onde você vai?”, pergunta o pássaro.",
        },
        // Sentence 6
        {
          segments: [
            { word: "Felix" },
            { word: "flies" },
            { word: "up" },
            { word: "into" },
            { word: "the" },
            { word: "cold," },
            { word: "blue" },
            { word: "sky" },
            { word: "again." },
          ],
          translation: "Felix volta a voar para o céu azul e frio.",
        },
        // Sentence 7
        {
          segments: [
            { word: "“I’m" },
            { word: "going" },
            { word: "home,”" },
            { word: "he" },
            { word: "says." },
          ],
          translation: "“Estou indo para casa”, diz ele.",
        },
        // Sentence 8
        {
          segments: [
            { word: "“Goodbye.”" },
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
            { word: "Felix" },
            { word: "flies" },
            { word: "south." },
          ],
          translation: "Felix voa para o sul.",
        },
        // Sentence 2
        {
          segments: [
            { word: "Soon" },
            { word: "he" },
            { word: "can’t" },
            { word: "see" },
            { word: "New" },
            { word: "York." },
          ],
          translation: "Logo ele não consegue mais ver Nova York.",
        },
        // Sentence 3
        {
          segments: [
            { word: "All" },
            { word: "he" },
            { word: "can" },
            { word: "see" },
            { word: "is" },
            { word: "the" },
            { word: "Atlantic" },
            { word: "Ocean." },
          ],
          translation: "Tudo o que ele consegue ver é o Atlantic Ocean.",
        },
        // Sentence 4
        {
          segments: [
            { word: "In" },
            { word: "the" },
            { word: "evening" },
            { word: "the" },
            { word: "sun" },
            { word: "starts" },
            { word: "to" },
            { word: "go" },
            { word: "down." },
          ],
          translation: "No fim da tarde, o sol começa a se pôr.",
        },
        // Sentence 5
        {
          segments: [
            { word: "Then" },
            { word: "the" },
            { word: "sky" },
            { word: "is" },
            { word: "red," },
            { word: "yellow" },
            { word: "and" },
            { word: "blue." },
          ],
          translation: "Então o céu fica vermelho, amarelo e azul.",
        },
        // Sentence 6
        {
          segments: [
            { word: "It" },
            { word: "is" },
            { word: "very" },
            { word: "beautiful." },
          ],
          translation: "É muito bonito.",
        },
        // Sentence 7
        {
          segments: [
            { word: "Felix" },
            { word: "is" },
            { word: "hungry," },
            { word: "but" },
            { word: "he" },
            { word: "is" },
            { word: "happy," },
            { word: "too." },
          ],
          translation: "Felix está com fome, mas também está feliz.",
        },
        // Sentence 8
        {
          segments: [
            { word: "For" },
            { word: "the" },
            { word: "first" },
            { word: "time" },
            { word: "in" },
            { word: "two" },
            { word: "years," },
            { word: "he" },
            { word: "is" },
            { word: "free." },
          ],
          translation: "Pela primeira vez em dois anos, ele está livre.",
        },
        // Sentence 9
        {
          segments: [
            { word: "He" },
            { word: "wants" },
            { word: "to" },
            { word: "fly" },
            { word: "all" },
            { word: "night." },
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
            { word: "Two" },
            { word: "hours" },
            { word: "later" },
            { word: "it" },
            { word: "starts" },
            { word: "to" },
            { word: "rain." },
          ],
          translation: "Duas horas depois, começa a chover.",
        },
        // Sentence 2
        {
          segments: [
            { word: "Now" },
            { word: "the" },
            { word: "sky" },
            { word: "is" },
            { word: "black." },
          ],
          translation: "Agora o céu está preto.",
        },
        // Sentence 3
        {
          segments: [
            { word: "Soon," },
            { word: "Felix" },
            { word: "can’t" },
            { word: "see" },
            { word: "the" },
            { word: "moon" },
            { word: "or" },
            { word: "the" },
            { word: "stars." },
          ],
          translation: "Logo Felix não consegue mais ver a lua nem as estrelas.",
        },
        // Sentence 4
        {
          segments: [
            { word: "“Where" },
            { word: "am" },
            { word: "I?”" },
            { word: "he" },
            { word: "thinks." },
          ],
          translation: "“Onde estou?”, pensa ele.",
        },
        // Sentence 5
        {
          segments: [
            { word: "He" },
            { word: "remembers" },
            { word: "his" },
            { word: "warm" },
            { word: "cage." },
          ],
          translation: "Ele se lembra da sua gaiola quentinha.",
        },
        // Sentence 6
        {
          segments: [
            { word: "“Am" },
            { word: "I" },
            { word: "doing" },
            { word: "the" },
            { word: "right" },
            { word: "thing?”" },
          ],
          translation: "“Será que estou fazendo a coisa certa?”",
        },
        // Sentence 7
        {
          segments: [
            { word: "He" },
            { word: "looks" },
            { word: "down" },
            { word: "at" },
            { word: "the" },
            { word: "cold" },
            { word: "sea." },
          ],
          translation: "Ele olha para o mar frio lá embaixo.",
        },
        // Sentence 8
        {
          segments: [
            { word: "Then" },
            { word: "he" },
            { word: "sees" },
            { word: "something." },
          ],
          translation: "Então ele vê algo.",
        },
        // Sentence 9
        {
          segments: [
            { word: "Is" },
            { word: "it" },
            { word: "a" },
            { word: "star" },
            { word: "in" },
            { word: "the" },
            { word: "black" },
            { word: "water?" },
          ],
          translation: "Será que é uma estrela na água escura?",
        },
        // Sentence 10
        {
          segments: [
            { word: "No," },
            { word: "it" },
            { word: "can’t" },
            { word: "be" },
            { word: "a" },
            { word: "star." },
          ],
          translation: "Não, não pode ser uma estrela.",
        },
        // Sentence 11
        {
          segments: [
            { word: "He" },
            { word: "looks" },
            { word: "again." },
          ],
          translation: "Ele olha de novo.",
        },
        // Sentence 12
        {
          segments: [
            { word: "It" },
            { word: "is" },
            { word: "a" },
            { word: "ship!" },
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
            { word: "Felix" },
            { word: "flies" },
            { word: "down" },
            { word: "to" },
            { word: "the" },
            { word: "ship." },
          ],
          translation: "Felix desce voando até o navio.",
        },
        // Sentence 2
        {
          segments: [
            { word: "There" },
            { word: "are" },
            { word: "hundreds" },
            { word: "of" },
            { word: "fish" },
            { word: "on" },
            { word: "it." },
          ],
          translation: "Há centenas de peixes nele.",
        },
        // Sentence 3
        {
          segments: [
            { word: "He" },
            { word: "eats" },
            { word: "twenty" },
            { word: "in" },
            { word: "five" },
            { word: "minutes," },
            { word: "then" },
            { word: "he" },
            { word: "sleeps." },
          ],
          translation: "Ele come vinte em cinco minutos e depois dorme.",
        },
        // Sentence 4
        {
          segments: [
            { word: "In" },
            { word: "the" },
            { word: "morning" },
            { word: "a" },
            { word: "man" },
            { word: "on" },
            { word: "the" },
            { word: "ship" },
            { word: "sees" },
            { word: "him." },
          ],
          translation: "De manhã, um homem no navio vê Felix.",
        },
        // Sentence 5
        {
          segments: [
            { word: "“Oh" },
            { word: "no!”" },
            { word: "thinks" },
            { word: "Felix," },
            { word: "but" },
            { word: "it" },
            { word: "is" },
            { word: "all" },
            { word: "right." },
          ],
          translation: "“Ah, não!”, pensa Felix, mas está tudo bem.",
        },
        // Sentence 6
        {
          segments: [
            { word: "The" },
            { word: "man" },
            { word: "only" },
            { word: "wants" },
            { word: "to" },
            { word: "take" },
            { word: "a" },
            { word: "photograph" },
            { word: "of" },
            { word: "him." },
          ],
          translation: "O homem só quer tirar uma foto dele.",
        },
        // Sentence 7
        {
          segments: [
            { word: "Felix" },
            { word: "flies" },
            { word: "into" },
            { word: "the" },
            { word: "sky" },
            { word: "again." },
          ],
          translation: "Felix volta a voar para o céu.",
        },
        // Sentence 8
        {
          segments: [
            { word: "“Good,”" },
            { word: "he" },
            { word: "thinks." },
          ],
          translation: "“Ótimo”, pensa ele.",
        },
        // Sentence 9
        {
          segments: [
            { word: "“It’s" },
            { word: "not" },
            { word: "raining" },
            { word: "now," },
            { word: "and" },
            { word: "I’m" },
            { word: "not" },
            { word: "hungry.”" },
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
            { word: "Two" },
            { word: "days" },
            { word: "later" },
            { word: "Felix" },
            { word: "flies" },
            { word: "across" },
            { word: "Peru." },
          ],
          translation: "Dois dias depois, Felix voa pelo Peru.",
        },
        // Sentence 2
        {
          segments: [
            { word: "He" },
            { word: "looks" },
            { word: "down" },
            { word: "and" },
            { word: "sees" },
            { word: "the" },
            { word: "Inca" },
            { word: "city" },
            { word: "of" },
            { word: "Machu" },
            { word: "Picchu." },
          ],
          translation: "Ele olha para baixo e vê a cidade inca de Machu Picchu.",
        },
        // Sentence 3
        {
          segments: [
            { word: "“Those" },
            { word: "old" },
            { word: "stone" },
            { word: "buildings" },
            { word: "look" },
            { word: "interesting,”" },
            { word: "he" },
            { word: "thinks." },
          ],
          translation: "“Aquelas antigas construções de pedra parecem interessantes”, pensa ele.",
        },
        // Sentence 4
        {
          segments: [
            { word: "“I" },
            { word: "know" },
            { word: "—" },
            { word: "I" },
            { word: "can" },
            { word: "stop" },
            { word: "there" },
            { word: "tonight.”" },
          ],
          translation: "“Já sei — posso parar ali esta noite.”",
        },
        // Sentence 5
        {
          segments: [
            { word: "Felix" },
            { word: "starts" },
            { word: "to" },
            { word: "fly" },
            { word: "down" },
            { word: "to" },
            { word: "the" },
            { word: "buildings." },
          ],
          translation: "Felix começa a voar para baixo, em direção às construções.",
        },
        // Sentence 6
        {
          segments: [
            { word: "Then" },
            { word: "he" },
            { word: "sees" },
            { word: "a" },
            { word: "big" },
            { word: "bird" },
            { word: "with" },
            { word: "beautiful" },
            { word: "black" },
            { word: "and" },
            { word: "white" },
            { word: "feathers." },
          ],
          translation: "Então ele vê um pássaro grande com lindas penas pretas e brancas.",
        },
        // Sentence 7
        {
          segments: [
            { word: "It" },
            { word: "is" },
            { word: "sitting" },
            { word: "on" },
            { word: "a" },
            { word: "stone." },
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
            { word: "“Hello," },
            { word: "you’re" },
            { word: "not" },
            { word: "from" },
            { word: "Peru," },
            { word: "are" },
            { word: "you?”" },
            { word: "says" },
            { word: "the" },
            { word: "bird." },
          ],
          translation: "“Olá, você não é do Peru, é?”, diz o pássaro.",
        },
        // Sentence 2
        {
          segments: [
            { word: "Felix" },
            { word: "tells" },
            { word: "his" },
            { word: "story." },
          ],
          translation: "Felix conta a sua história.",
        },
        // Sentence 3
        {
          segments: [
            { word: "“Two" },
            { word: "years" },
            { word: "in" },
            { word: "a" },
            { word: "cage" },
            { word: "in" },
            { word: "New" },
            { word: "York?!”" },
            { word: "says" },
            { word: "the" },
            { word: "bird." },
          ],
          translation: "“Dois anos numa gaiola em Nova York?!”, diz o pássaro.",
        },
        // Sentence 4
        {
          segments: [
            { word: "“Yes,”" },
            { word: "answers" },
            { word: "Felix," },
            { word: "“but" },
            { word: "now" },
            { word: "I’m" },
            { word: "going" },
            { word: "home." },
            { word: "Can" },
            { word: "you" },
            { word: "tell" },
            { word: "me" },
            { word: "how" },
            { word: "to" },
            { word: "get" },
            { word: "there?”" },
          ],
          translation: "“Sim”, responde Felix, “mas agora estou indo para casa. Você pode me dizer como eu chego lá?”",
        },
        // Sentence 5
        {
          segments: [
            { word: "“I" },
            { word: "have" },
            { word: "a" },
            { word: "friend" },
            { word: "—" },
            { word: "Aca" },
            { word: "—" },
            { word: "in" },
            { word: "Rio,”" },
            { word: "says" },
            { word: "the" },
            { word: "bird." },
          ],
          translation: "“Tenho um amigo — Aca — no Rio”, diz o pássaro.",
        },
        // Sentence 6
        {
          segments: [
            { word: "“He" },
            { word: "knows" },
            { word: "the" },
            { word: "jungle." },
            { word: "Go" },
            { word: "there" },
            { word: "and" },
            { word: "ask" },
            { word: "him.”" },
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
            { word: "Felix" },
            { word: "flies" },
            { word: "from" },
            { word: "Peru" },
            { word: "to" },
            { word: "Rio." },
          ],
          translation: "Felix voa do Peru para o Rio.",
        },
        // Sentence 2
        {
          segments: [
            { word: "There" },
            { word: "he" },
            { word: "sees" },
            { word: "a" },
            { word: "lot" },
            { word: "of" },
            { word: "people" },
            { word: "in" },
            { word: "the" },
            { word: "street." },
          ],
          translation: "Lá ele vê muita gente na rua.",
        },
        // Sentence 3
        {
          segments: [
            { word: "He" },
            { word: "can" },
            { word: "hear" },
            { word: "music" },
            { word: "and" },
            { word: "see" },
            { word: "some" },
            { word: "birds" },
            { word: "in" },
            { word: "a" },
            { word: "tree." },
          ],
          translation: "Ele consegue ouvir música e ver alguns pássaros numa árvore.",
        },
        // Sentence 4
        {
          segments: [
            { word: "Is" },
            { word: "one" },
            { word: "of" },
            { word: "them" },
            { word: "Aca?" },
          ],
          translation: "Será que um deles é Aca?",
        },
        // Sentence 5
        {
          segments: [
            { word: "“Aca!" },
            { word: "Aca!”" },
            { word: "he" },
            { word: "says." },
          ],
          translation: "“Aca! Aca!”, diz ele.",
        },
        // Sentence 6
        {
          segments: [
            { word: "“Yes," },
            { word: "that’s" },
            { word: "me,”" },
            { word: "answers" },
            { word: "one" },
            { word: "of" },
            { word: "the" },
            { word: "birds." },
          ],
          translation: "“Sim, sou eu”, responde um dos pássaros.",
        },
        // Sentence 7
        {
          segments: [
            { word: "Felix" },
            { word: "can’t" },
            { word: "see" },
            { word: "him." },
          ],
          translation: "Felix não consegue vê-lo.",
        },
        // Sentence 8
        {
          segments: [
            { word: "Then" },
            { word: "a" },
            { word: "boy" },
            { word: "sees" },
            { word: "Felix." },
          ],
          translation: "Então um menino vê Felix.",
        },
        // Sentence 9
        {
          segments: [
            { word: "“Look" },
            { word: "at" },
            { word: "the" },
            { word: "bird,”" },
            { word: "he" },
            { word: "says" },
            { word: "to" },
            { word: "his" },
            { word: "father." },
          ],
          translation: "“Olha o pássaro”, diz ele ao pai.",
        },
        // Sentence 10
        {
          segments: [
            { word: "“Can" },
            { word: "I" },
            { word: "have" },
            { word: "him?" },
            { word: "Can" },
            { word: "I?" },
            { word: "Please?”" },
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
            { word: "At" },
            { word: "first," },
            { word: "Felix" },
            { word: "doesn’t" },
            { word: "see" },
            { word: "the" },
            { word: "boy" },
            { word: "or" },
            { word: "his" },
            { word: "father." },
          ],
          translation: "A princípio, Felix não vê o menino nem o pai dele.",
        },
        // Sentence 2
        {
          segments: [
            { word: "He" },
            { word: "is" },
            { word: "looking" },
            { word: "at" },
            { word: "all" },
            { word: "the" },
            { word: "birds" },
            { word: "in" },
            { word: "the" },
            { word: "trees." },
          ],
          translation: "Ele está olhando para todos os pássaros nas árvores.",
        },
        // Sentence 3
        {
          segments: [
            { word: "“Aca!" },
            { word: "Aca!”" },
            { word: "says" },
            { word: "Felix." },
          ],
          translation: "“Aca! Aca!”, diz Felix.",
        },
        // Sentence 4
        {
          segments: [
            { word: "Then" },
            { word: "there" },
            { word: "is" },
            { word: "a" },
            { word: "warm" },
            { word: "hand" },
            { word: "on" },
            { word: "his" },
            { word: "neck." },
          ],
          translation: "Então ele sente uma mão quente em seu pescoço.",
        },
        // Sentence 5
        {
          segments: [
            { word: "He" },
            { word: "fights" },
            { word: "with" },
            { word: "his" },
            { word: "wings" },
            { word: "and" },
            { word: "his" },
            { word: "feet." },
          ],
          translation: "Ele se debate com as asas e os pés.",
        },
        // Sentence 6
        {
          segments: [
            { word: "“Help!" },
            { word: "Help!”" },
          ],
          translation: "“Socorro! Socorro!”",
        },
        // Sentence 7
        {
          segments: [
            { word: "Aca" },
            { word: "helps" },
            { word: "him." },
          ],
          translation: "Aca o ajuda.",
        },
        // Sentence 8
        {
          segments: [
            { word: "“Aiiieee!!!”" },
            { word: "says" },
            { word: "the" },
            { word: "man." },
          ],
          translation: "“Aiiieee!!!” grita o homem.",
        },
        // Sentence 9
        {
          segments: [
            { word: "The" },
            { word: "two" },
            { word: "birds" },
            { word: "fly" },
            { word: "into" },
            { word: "the" },
            { word: "sky." },
          ],
          translation: "Os dois pássaros voam para o céu.",
        },
        // Sentence 10
        {
          segments: [
            { word: "“Thank" },
            { word: "you,”" },
            { word: "says" },
            { word: "Felix." },
          ],
          translation: "“Obrigado”, diz Felix.",
        },
        // Sentence 11
        {
          segments: [
            { word: "Then" },
            { word: "he" },
            { word: "tells" },
            { word: "Aca" },
            { word: "his" },
            { word: "story." },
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
            { word: "Felix" },
            { word: "and" },
            { word: "Aca" },
            { word: "fly" },
            { word: "from" },
            { word: "Rio" },
            { word: "to" },
            { word: "the" },
            { word: "jungle." },
          ],
          translation: "Felix e Aca voam do Rio até a selva.",
        },
        // Sentence 2
        {
          segments: [
            { word: "In" },
            { word: "the" },
            { word: "evening" },
            { word: "Felix" },
            { word: "says," },
            { word: "“Yes," },
            { word: "I" },
            { word: "remember" },
            { word: "that" },
            { word: "village." },
            { word: "My" },
            { word: "home’s" },
            { word: "very" },
            { word: "near" },
            { word: "here." },
            { word: "It’s" },
            { word: "only...”" },
          ],
          translation: "Ao anoitecer, Felix diz: “Sim, eu me lembro daquela vila. Minha casa é bem aqui perto. Fica só...”",
        },
        // Sentence 3
        {
          segments: [
            { word: "Then" },
            { word: "he" },
            { word: "stops." },
          ],
          translation: "Então ele para.",
        },
        // Sentence 4
        {
          segments: [
            { word: "In" },
            { word: "front" },
            { word: "of" },
            { word: "them," },
            { word: "there" },
            { word: "are" },
            { word: "a" },
            { word: "lot" },
            { word: "of" },
            { word: "men" },
            { word: "and" },
            { word: "machines." },
          ],
          translation: "À frente deles, há muitos homens e máquinas.",
        },
        // Sentence 5
        {
          segments: [
            { word: "“Oh" },
            { word: "no," },
            { word: "they’re" },
            { word: "making" },
            { word: "a" },
            { word: "new" },
            { word: "road!”" },
            { word: "says" },
            { word: "Aca." },
          ],
          translation: "“Ah, não! Estão construindo uma estrada nova!”, diz Aca.",
        },
        // Sentence 6
        {
          segments: [
            { word: "“But..." },
            { word: "where’s" },
            { word: "my" },
            { word: "home?”" },
            { word: "asks" },
            { word: "Felix." },
          ],
          translation: "“Mas... onde fica a minha casa?”, pergunta Felix.",
        },
        // Sentence 7
        {
          segments: [
            { word: "“And" },
            { word: "where’s" },
            { word: "my" },
            { word: "family?”" },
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
            { word: "The" },
            { word: "two" },
            { word: "birds" },
            { word: "fly" },
            { word: "over" },
            { word: "the" },
            { word: "new" },
            { word: "road," },
            { word: "then" },
            { word: "they" },
            { word: "stop" },
            { word: "in" },
            { word: "a" },
            { word: "tree" },
            { word: "near" },
            { word: "the" },
            { word: "village." },
          ],
          translation: "Os dois pássaros voam sobre a estrada nova e depois param numa árvore perto da vila.",
        },
        // Sentence 2
        {
          segments: [
            { word: "Felix" },
            { word: "is" },
            { word: "tired" },
            { word: "and" },
            { word: "sad." },
          ],
          translation: "Felix está cansado e triste.",
        },
        // Sentence 3
        {
          segments: [
            { word: "“I’m" },
            { word: "sorry,”" },
            { word: "says" },
            { word: "Aca." },
          ],
          translation: "“Sinto muito”, diz Aca.",
        },
        // Sentence 4
        {
          segments: [
            { word: "Then" },
            { word: "Felix" },
            { word: "sees" },
            { word: "a" },
            { word: "small" },
            { word: "blue" },
            { word: "and" },
            { word: "yellow" },
            { word: "feather" },
            { word: "in" },
            { word: "the" },
            { word: "air." },
          ],
          translation: "Então Felix vê uma pequena pena azul e amarela no ar.",
        },
        // Sentence 5
        {
          segments: [
            { word: "He" },
            { word: "looks" },
            { word: "up." },
          ],
          translation: "Ele olha para cima.",
        },
        // Sentence 6
        {
          segments: [
            { word: "There," },
            { word: "above" },
            { word: "the" },
            { word: "trees," },
            { word: "are" },
            { word: "four" },
            { word: "birds." },
          ],
          translation: "Lá, acima das árvores, estão quatro pássaros.",
        },
        // Sentence 7
        {
          segments: [
            { word: "“It’s" },
            { word: "them," },
            { word: "Aca!”" },
            { word: "he" },
            { word: "says." },
          ],
          translation: "“São eles, Aca!”, diz ele.",
        },
        // Sentence 8
        {
          segments: [
            { word: "“It’s" },
            { word: "my" },
            { word: "family!”" },
          ],
          translation: "“É a minha família!”",
        },
        // Sentence 9
        {
          segments: [
            { word: "Then" },
            { word: "he" },
            { word: "flies" },
            { word: "into" },
            { word: "the" },
            { word: "sky." },
          ],
          translation: "Então ele voa para o céu.",
        },
        // Sentence 10
        {
          segments: [
            { word: "The" },
            { word: "birds" },
            { word: "see" },
            { word: "him." },
          ],
          translation: "Os pássaros o veem.",
        },
        // Sentence 11
        {
          segments: [
            { word: "“Felix," },
            { word: "is" },
            { word: "it" },
            { word: "you?”" },
            { word: "they" },
            { word: "ask." },
          ],
          translation: "“Felix, é você?”, perguntam eles.",
        },
        // Sentence 12
        {
          segments: [
            { word: "“Yes,”" },
            { word: "answers" },
            { word: "Felix." },
          ],
          translation: "“Sim”, responde Felix.",
        },
        // Sentence 13
        {
          segments: [
            { word: "“I’m" },
            { word: "home!!!”" },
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
