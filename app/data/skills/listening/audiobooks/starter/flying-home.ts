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
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-1", [
        // Sentence 1
        {
          segments: [
            { text: "Felix" },
            { text: "is" },
            { text: "a" },
            { text: "blue" },
            { text: "and" },
            { text: "yellow" },
            { text: "bird" },
            { text: "from" },
            { text: "Brazil." },
          ],
          translation: "Felix é um pássaro azul e amarelo do Brasil.",
        },
        // Sentence 2
        {
          segments: [
            { text: "He" },
            { text: "lives" },
            { text: "with" },
            { text: "the" },
            { text: "Baxter" },
            { text: "family" },
            { text: "in" },
            { text: "New" },
            { text: "York." },
          ],
          translation: "Ele mora com a família Baxter em Nova York.",
        },
        // Sentence 3
        {
          segments: [
            { text: "His" },
            { text: "home" },
            { text: "is" },
            { text: "a" },
            { text: "big" },
            { text: "cage." },
          ],
          translation: "A casa dele é uma gaiola grande.",
        },
        // Sentence 4
        {
          segments: [
            { text: "It" },
            { text: "is" },
            { text: "on" },
            { text: "the" },
            { text: "fortieth" },
            { text: "floor" },
            { text: "of" },
            { text: "a" },
            { text: "tall" },
            { text: "building." },
          ],
          translation: "Ela fica no quadragésimo andar de um prédio alto.",
        },
        // Sentence 5
        {
          segments: [
            { text: "Felix" },
            { text: "likes" },
            { text: "the" },
            { text: "Baxters," },
            { text: "and" },
            { text: "the" },
            { text: "Baxters" },
            { text: "like" },
            { text: "him." },
          ],
          translation: "Felix gosta dos Baxter, e os Baxter gostam dele.",
        },
        // Sentence 6
        {
          segments: [
            { text: "They" },
            { text: "give" },
            { text: "him" },
            { text: "food." },
          ],
          translation: "Eles dão comida para ele.",
        },
        // Sentence 7
        {
          segments: [
            { text: "They" },
            { text: "talk" },
            { text: "to" },
            { text: "him" },
            { text: "and" },
            { text: "show" },
            { text: "him" },
            { text: "to" },
            { text: "all" },
            { text: "their" },
            { text: "friends." },
          ],
          translation: "Eles conversam com ele e o mostram para todos os seus amigos.",
        },
        // Sentence 8
        {
          segments: [
            { text: "But" },
            { text: "Felix" },
            { text: "isn’t" },
            { text: "happy." },
          ],
          translation: "Mas Felix não está feliz.",
        },
        // Sentence 9
        {
          segments: [
            { text: "He" },
            { text: "wants" },
            { text: "to" },
            { text: "go" },
            { text: "home" },
            { text: "to" },
            { text: "Brazil." },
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
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-2", [
        // Sentence 1
        {
          segments: [
            { text: "Every" },
            { text: "night" },
            { text: "Felix" },
            { text: "looks" },
            { text: "up" },
            { text: "at" },
            { text: "the" },
            { text: "sky." },
          ],
          translation: "Todas as noites Felix olha para o céu.",
        },
        // Sentence 2
        {
          segments: [
            { text: "He" },
            { text: "can" },
            { text: "see" },
            { text: "the" },
            { text: "whole" },
            { text: "city." },
          ],
          translation: "Ele consegue ver a cidade inteira.",
        },
        // Sentence 3
        {
          segments: [
            { text: "It" },
            { text: "is" },
            { text: "big" },
            { text: "and" },
            { text: "exciting." },
          ],
          translation: "Ela é grande e empolgante.",
        },
        // Sentence 4
        {
          segments: [
            { text: "It" },
            { text: "is" },
            { text: "home" },
            { text: "for" },
            { text: "the" },
            { text: "Baxters," },
            { text: "but" },
            { text: "not" },
            { text: "for" },
            { text: "Felix." },
          ],
          translation: "Ela é a casa dos Baxter, mas não de Felix.",
        },
        // Sentence 5
        {
          segments: [
            { text: "He" },
            { text: "remembers" },
            { text: "the" },
            { text: "big," },
            { text: "yellow" },
            { text: "moon" },
            { text: "in" },
            { text: "Brazil." },
          ],
          translation: "Ele se lembra da lua grande e amarela no Brasil.",
        },
        // Sentence 6
        {
          segments: [
            { text: "Then" },
            { text: "he" },
            { text: "remembers" },
            { text: "his" },
            { text: "last" },
            { text: "day" },
            { text: "in" },
            { text: "the" },
            { text: "jungle." },
          ],
          translation: "Depois ele se lembra do seu último dia na selva.",
        },
        // Sentence 7
        {
          segments: [
            { text: "The" },
            { text: "two" },
            { text: "men" },
            { text: "with" },
            { text: "white" },
            { text: "hats." },
          ],
          translation: "Os dois homens com chapéus brancos.",
        },
        // Sentence 8
        {
          segments: [
            { text: "The" },
            { text: "big" },
            { text: "box." },
          ],
          translation: "A caixa grande.",
        },
        // Sentence 9
        {
          segments: [
            { text: "The" },
            { text: "long" },
            { text: "plane" },
            { text: "journey." },
          ],
          translation: "A longa viagem de avião.",
        },
        // Sentence 10
        {
          segments: [
            { text: "The" },
            { text: "shop" },
            { text: "—" },
            { text: "“Beautiful" },
            { text: "Birds”" },
            { text: "—" },
            { text: "in" },
            { text: "New" },
            { text: "York." },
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
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-3", [
        // Sentence 1
        {
          segments: [
            { text: "Felix" },
            { text: "closes" },
            { text: "his" },
            { text: "eyes." },
          ],
          translation: "Felix fecha os olhos.",
        },
        // Sentence 2
        {
          segments: [
            { text: "Now" },
            { text: "he" },
            { text: "can’t" },
            { text: "see" },
            { text: "the" },
            { text: "city" },
            { text: "and" },
            { text: "the" },
            { text: "snow." },
          ],
          translation: "Agora ele não consegue ver a cidade nem a neve.",
        },
        // Sentence 3
        {
          segments: [
            { text: "He" },
            { text: "can" },
            { text: "see" },
            { text: "other" },
            { text: "things." },
          ],
          translation: "Ele consegue ver outras coisas.",
        },
        // Sentence 4
        {
          segments: [
            { text: "He" },
            { text: "can" },
            { text: "see" },
            { text: "the" },
            { text: "life" },
            { text: "he" },
            { text: "loves." },
          ],
          translation: "Ele consegue ver a vida que ama.",
        },
        // Sentence 5
        {
          segments: [
            { text: "“I" },
            { text: "want" },
            { text: "to" },
            { text: "be" },
            { text: "with" },
            { text: "my" },
            { text: "family" },
            { text: "again,”" },
            { text: "he" },
            { text: "thinks." },
          ],
          translation: "“Quero ficar com a minha família de novo”, pensa ele.",
        },
        // Sentence 6
        {
          segments: [
            { text: "“I" },
            { text: "want" },
            { text: "to" },
            { text: "fly" },
            { text: "home" },
            { text: "to" },
            { text: "the" },
            { text: "jungle." },
            { text: "It’s" },
            { text: "warm" },
            { text: "there" },
            { text: "and" },
            { text: "the" },
            { text: "trees" },
            { text: "are" },
            { text: "always" },
            { text: "green.”" },
          ],
          translation: "“Quero voar para casa, para a selva. Lá é quente e as árvores estão sempre verdes.”",
        },
        // Sentence 7
        {
          segments: [
            { text: "He" },
            { text: "puts" },
            { text: "his" },
            { text: "head" },
            { text: "under" },
            { text: "one" },
            { text: "wing." },
          ],
          translation: "Ele coloca a cabeça debaixo de uma asa.",
        },
        // Sentence 8
        {
          segments: [
            { text: "“One" },
            { text: "day,”" },
            { text: "he" },
            { text: "says." },
          ],
          translation: "“Um dia”, diz ele.",
        },
        // Sentence 9
        {
          segments: [
            { text: "“One" },
            { text: "day.”" },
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
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-4", [
        // Sentence 1
        {
          segments: [
            { text: "“One" },
            { text: "day”" },
            { text: "comes" },
            { text: "two" },
            { text: "weeks" },
            { text: "later." },
          ],
          translation: "“Um dia” chega duas semanas depois.",
        },
        // Sentence 2
        {
          segments: [
            { text: "Mr" },
            { text: "Baxter" },
            { text: "opens" },
            { text: "Felix’s" },
            { text: "cage" },
            { text: "to" },
            { text: "give" },
            { text: "him" },
            { text: "some" },
            { text: "food." },
          ],
          translation: "O Sr. Baxter abre a gaiola de Felix para lhe dar um pouco de comida.",
        },
        // Sentence 3
        {
          segments: [
            { text: "Then" },
            { text: "he" },
            { text: "hears" },
            { text: "the" },
            { text: "telephone." },
          ],
          translation: "Então ele ouve o telefone tocar.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“Can" },
            { text: "you" },
            { text: "answer" },
            { text: "that," },
            { text: "George?”" },
            { text: "asks" },
            { text: "Mrs" },
            { text: "Baxter," },
            { text: "“I’m" },
            { text: "in" },
            { text: "the" },
            { text: "bath.”" },
          ],
          translation: "“Pode atender, George?”, pergunta a Sra. Baxter. “Estou no banho.”",
        },
        // Sentence 5
        {
          segments: [
            { text: "“OK,”" },
            { text: "says" },
            { text: "Mr" },
            { text: "Baxter." },
          ],
          translation: "“Está bem”, diz o Sr. Baxter.",
        },
        // Sentence 6
        {
          segments: [
            { text: "He" },
            { text: "goes" },
            { text: "to" },
            { text: "the" },
            { text: "phone," },
            { text: "but" },
            { text: "forgets" },
            { text: "to" },
            { text: "shut" },
            { text: "Felix’s" },
            { text: "cage." },
          ],
          translation: "Ele vai até o telefone, mas esquece de fechar a gaiola de Felix.",
        },
        // Sentence 7
        {
          segments: [
            { text: "Felix" },
            { text: "can" },
            { text: "see" },
            { text: "an" },
            { text: "open" },
            { text: "window." },
          ],
          translation: "Felix vê uma janela aberta.",
        },
        // Sentence 8
        {
          segments: [
            { text: "“This" },
            { text: "is" },
            { text: "it!”" },
            { text: "he" },
            { text: "thinks." },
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
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-5", [
        // Sentence 1
        {
          segments: [
            { text: "He" },
            { text: "flies" },
            { text: "out" },
            { text: "of" },
            { text: "his" },
            { text: "cage" },
            { text: "and" },
            { text: "out" },
            { text: "of" },
            { text: "the" },
            { text: "window." },
          ],
          translation: "Ele sai voando da gaiola e atravessa a janela.",
        },
        // Sentence 2
        {
          segments: [
            { text: "The" },
            { text: "air" },
            { text: "under" },
            { text: "his" },
            { text: "wings" },
            { text: "is" },
            { text: "very" },
            { text: "cold." },
          ],
          translation: "O ar debaixo das suas asas é muito frio.",
        },
        // Sentence 3
        {
          segments: [
            { text: "Behind" },
            { text: "him," },
            { text: "he" },
            { text: "hears," },
            { text: "“Hey!" },
            { text: "Felix!”" },
          ],
          translation: "Ele ouve, atrás de si: “Ei! Felix!”",
        },
        // Sentence 4
        {
          segments: [
            { text: "But" },
            { text: "he" },
            { text: "doesn’t" },
            { text: "go" },
            { text: "back." },
          ],
          translation: "Mas ele não volta.",
        },
        // Sentence 5
        {
          segments: [
            { text: "He" },
            { text: "looks" },
            { text: "down" },
            { text: "at" },
            { text: "the" },
            { text: "streets" },
            { text: "and" },
            { text: "buildings" },
            { text: "and" },
            { text: "flies" },
            { text: "through" },
            { text: "the" },
            { text: "city." },
          ],
          translation: "Ele olha para as ruas e os prédios lá embaixo e voa pela cidade.",
        },
        // Sentence 6
        {
          segments: [
            { text: "A" },
            { text: "girl" },
            { text: "in" },
            { text: "a" },
            { text: "café" },
            { text: "with" },
            { text: "her" },
            { text: "mother" },
            { text: "sees" },
            { text: "him." },
          ],
          translation: "Uma menina num café com a mãe avista Felix.",
        },
        // Sentence 7
        {
          segments: [
            { text: "“Look!”" },
            { text: "she" },
            { text: "says." },
          ],
          translation: "“Olha!”, diz ela.",
        },
        // Sentence 8
        {
          segments: [
            { text: "Her" },
            { text: "mother" },
            { text: "does" },
            { text: "not" },
            { text: "hear." },
          ],
          translation: "A mãe dela não ouve.",
        },
        // Sentence 9
        {
          segments: [
            { text: "She" },
            { text: "is" },
            { text: "reading" },
            { text: "her" },
            { text: "newspaper." },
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
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-6", [
        // Sentence 1
        {
          segments: [
            { text: "After" },
            { text: "an" },
            { text: "hour" },
            { text: "Felix" },
            { text: "stops." },
          ],
          translation: "Depois de uma hora, Felix para.",
        },
        // Sentence 2
        {
          segments: [
            { text: "He" },
            { text: "stands" },
            { text: "on" },
            { text: "the" },
            { text: "head" },
            { text: "of" },
            { text: "the" },
            { text: "Statue" },
            { text: "of" },
            { text: "Liberty." },
          ],
          translation: "Ele pousa na cabeça da Estátua da Liberdade.",
        },
        // Sentence 3
        {
          segments: [
            { text: "“Where" },
            { text: "are" },
            { text: "you" },
            { text: "from?”" },
            { text: "asks" },
            { text: "a" },
            { text: "small," },
            { text: "grey" },
            { text: "and" },
            { text: "white" },
            { text: "bird" },
            { text: "beside" },
            { text: "him." },
          ],
          translation: "“De onde você é?”, pergunta um pássaro pequeno, cinza e branco ao seu lado.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“I’m" },
            { text: "from" },
            { text: "Brazil,”" },
            { text: "answers" },
            { text: "Felix." },
          ],
          translation: "“Sou do Brasil”, responde Felix.",
        },
        // Sentence 5
        {
          segments: [
            { text: "“And" },
            { text: "where" },
            { text: "are" },
            { text: "you" },
            { text: "going?”" },
            { text: "asks" },
            { text: "the" },
            { text: "bird." },
          ],
          translation: "“E para onde você vai?”, pergunta o pássaro.",
        },
        // Sentence 6
        {
          segments: [
            { text: "Felix" },
            { text: "flies" },
            { text: "up" },
            { text: "into" },
            { text: "the" },
            { text: "cold," },
            { text: "blue" },
            { text: "sky" },
            { text: "again." },
          ],
          translation: "Felix volta a voar para o céu azul e frio.",
        },
        // Sentence 7
        {
          segments: [
            { text: "“I’m" },
            { text: "going" },
            { text: "home,”" },
            { text: "he" },
            { text: "says." },
          ],
          translation: "“Estou indo para casa”, diz ele.",
        },
        // Sentence 8
        {
          segments: [
            { text: "“Goodbye.”" },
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
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-7", [
        // Sentence 1
        {
          segments: [
            { text: "Felix" },
            { text: "flies" },
            { text: "south." },
          ],
          translation: "Felix voa para o sul.",
        },
        // Sentence 2
        {
          segments: [
            { text: "Soon" },
            { text: "he" },
            { text: "can’t" },
            { text: "see" },
            { text: "New" },
            { text: "York." },
          ],
          translation: "Logo ele não consegue mais ver Nova York.",
        },
        // Sentence 3
        {
          segments: [
            { text: "All" },
            { text: "he" },
            { text: "can" },
            { text: "see" },
            { text: "is" },
            { text: "the" },
            { text: "Atlantic" },
            { text: "Ocean." },
          ],
          translation: "Tudo o que ele consegue ver é o Atlantic Ocean.",
        },
        // Sentence 4
        {
          segments: [
            { text: "In" },
            { text: "the" },
            { text: "evening" },
            { text: "the" },
            { text: "sun" },
            { text: "starts" },
            { text: "to" },
            { text: "go" },
            { text: "down." },
          ],
          translation: "No fim da tarde, o sol começa a se pôr.",
        },
        // Sentence 5
        {
          segments: [
            { text: "Then" },
            { text: "the" },
            { text: "sky" },
            { text: "is" },
            { text: "red," },
            { text: "yellow" },
            { text: "and" },
            { text: "blue." },
          ],
          translation: "Então o céu fica vermelho, amarelo e azul.",
        },
        // Sentence 6
        {
          segments: [
            { text: "It" },
            { text: "is" },
            { text: "very" },
            { text: "beautiful." },
          ],
          translation: "É muito bonito.",
        },
        // Sentence 7
        {
          segments: [
            { text: "Felix" },
            { text: "is" },
            { text: "hungry," },
            { text: "but" },
            { text: "he" },
            { text: "is" },
            { text: "happy," },
            { text: "too." },
          ],
          translation: "Felix está com fome, mas também está feliz.",
        },
        // Sentence 8
        {
          segments: [
            { text: "For" },
            { text: "the" },
            { text: "first" },
            { text: "time" },
            { text: "in" },
            { text: "two" },
            { text: "years," },
            { text: "he" },
            { text: "is" },
            { text: "free." },
          ],
          translation: "Pela primeira vez em dois anos, ele está livre.",
        },
        // Sentence 9
        {
          segments: [
            { text: "He" },
            { text: "wants" },
            { text: "to" },
            { text: "fly" },
            { text: "all" },
            { text: "night." },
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
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-8", [
        // Sentence 1
        {
          segments: [
            { text: "Two" },
            { text: "hours" },
            { text: "later" },
            { text: "it" },
            { text: "starts" },
            { text: "to" },
            { text: "rain." },
          ],
          translation: "Duas horas depois, começa a chover.",
        },
        // Sentence 2
        {
          segments: [
            { text: "Now" },
            { text: "the" },
            { text: "sky" },
            { text: "is" },
            { text: "black." },
          ],
          translation: "Agora o céu está preto.",
        },
        // Sentence 3
        {
          segments: [
            { text: "Soon," },
            { text: "Felix" },
            { text: "can’t" },
            { text: "see" },
            { text: "the" },
            { text: "moon" },
            { text: "or" },
            { text: "the" },
            { text: "stars." },
          ],
          translation: "Logo Felix não consegue mais ver a lua nem as estrelas.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“Where" },
            { text: "am" },
            { text: "I?”" },
            { text: "he" },
            { text: "thinks." },
          ],
          translation: "“Onde estou?”, pensa ele.",
        },
        // Sentence 5
        {
          segments: [
            { text: "He" },
            { text: "remembers" },
            { text: "his" },
            { text: "warm" },
            { text: "cage." },
          ],
          translation: "Ele se lembra da sua gaiola quentinha.",
        },
        // Sentence 6
        {
          segments: [
            { text: "“Am" },
            { text: "I" },
            { text: "doing" },
            { text: "the" },
            { text: "right" },
            { text: "thing?”" },
          ],
          translation: "“Será que estou fazendo a coisa certa?”",
        },
        // Sentence 7
        {
          segments: [
            { text: "He" },
            { text: "looks" },
            { text: "down" },
            { text: "at" },
            { text: "the" },
            { text: "cold" },
            { text: "sea." },
          ],
          translation: "Ele olha para o mar frio lá embaixo.",
        },
        // Sentence 8
        {
          segments: [
            { text: "Then" },
            { text: "he" },
            { text: "sees" },
            { text: "something." },
          ],
          translation: "Então ele vê algo.",
        },
        // Sentence 9
        {
          segments: [
            { text: "Is" },
            { text: "it" },
            { text: "a" },
            { text: "star" },
            { text: "in" },
            { text: "the" },
            { text: "black" },
            { text: "water?" },
          ],
          translation: "Será que é uma estrela na água escura?",
        },
        // Sentence 10
        {
          segments: [
            { text: "No," },
            { text: "it" },
            { text: "can’t" },
            { text: "be" },
            { text: "a" },
            { text: "star." },
          ],
          translation: "Não, não pode ser uma estrela.",
        },
        // Sentence 11
        {
          segments: [
            { text: "He" },
            { text: "looks" },
            { text: "again." },
          ],
          translation: "Ele olha de novo.",
        },
        // Sentence 12
        {
          segments: [
            { text: "It" },
            { text: "is" },
            { text: "a" },
            { text: "ship!" },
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
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-9", [
        // Sentence 1
        {
          segments: [
            { text: "Felix" },
            { text: "flies" },
            { text: "down" },
            { text: "to" },
            { text: "the" },
            { text: "ship." },
          ],
          translation: "Felix desce voando até o navio.",
        },
        // Sentence 2
        {
          segments: [
            { text: "There" },
            { text: "are" },
            { text: "hundreds" },
            { text: "of" },
            { text: "fish" },
            { text: "on" },
            { text: "it." },
          ],
          translation: "Há centenas de peixes nele.",
        },
        // Sentence 3
        {
          segments: [
            { text: "He" },
            { text: "eats" },
            { text: "twenty" },
            { text: "in" },
            { text: "five" },
            { text: "minutes," },
            { text: "then" },
            { text: "he" },
            { text: "sleeps." },
          ],
          translation: "Ele come vinte em cinco minutos e depois dorme.",
        },
        // Sentence 4
        {
          segments: [
            { text: "In" },
            { text: "the" },
            { text: "morning" },
            { text: "a" },
            { text: "man" },
            { text: "on" },
            { text: "the" },
            { text: "ship" },
            { text: "sees" },
            { text: "him." },
          ],
          translation: "De manhã, um homem no navio vê Felix.",
        },
        // Sentence 5
        {
          segments: [
            { text: "“Oh" },
            { text: "no!”" },
            { text: "thinks" },
            { text: "Felix," },
            { text: "but" },
            { text: "it" },
            { text: "is" },
            { text: "all" },
            { text: "right." },
          ],
          translation: "“Ah, não!”, pensa Felix, mas está tudo bem.",
        },
        // Sentence 6
        {
          segments: [
            { text: "The" },
            { text: "man" },
            { text: "only" },
            { text: "wants" },
            { text: "to" },
            { text: "take" },
            { text: "a" },
            { text: "photograph" },
            { text: "of" },
            { text: "him." },
          ],
          translation: "O homem só quer tirar uma foto dele.",
        },
        // Sentence 7
        {
          segments: [
            { text: "Felix" },
            { text: "flies" },
            { text: "into" },
            { text: "the" },
            { text: "sky" },
            { text: "again." },
          ],
          translation: "Felix volta a voar para o céu.",
        },
        // Sentence 8
        {
          segments: [
            { text: "“Good,”" },
            { text: "he" },
            { text: "thinks." },
          ],
          translation: "“Ótimo”, pensa ele.",
        },
        // Sentence 9
        {
          segments: [
            { text: "“It’s" },
            { text: "not" },
            { text: "raining" },
            { text: "now," },
            { text: "and" },
            { text: "I’m" },
            { text: "not" },
            { text: "hungry.”" },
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
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-10", [
        // Sentence 1
        {
          segments: [
            { text: "Two" },
            { text: "days" },
            { text: "later" },
            { text: "Felix" },
            { text: "flies" },
            { text: "across" },
            { text: "Peru." },
          ],
          translation: "Dois dias depois, Felix voa pelo Peru.",
        },
        // Sentence 2
        {
          segments: [
            { text: "He" },
            { text: "looks" },
            { text: "down" },
            { text: "and" },
            { text: "sees" },
            { text: "the" },
            { text: "Inca" },
            { text: "city" },
            { text: "of" },
            { text: "Machu" },
            { text: "Picchu." },
          ],
          translation: "Ele olha para baixo e vê a cidade inca de Machu Picchu.",
        },
        // Sentence 3
        {
          segments: [
            { text: "“Those" },
            { text: "old" },
            { text: "stone" },
            { text: "buildings" },
            { text: "look" },
            { text: "interesting,”" },
            { text: "he" },
            { text: "thinks." },
          ],
          translation: "“Aquelas antigas construções de pedra parecem interessantes”, pensa ele.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“I" },
            { text: "know" },
            { text: "—" },
            { text: "I" },
            { text: "can" },
            { text: "stop" },
            { text: "there" },
            { text: "tonight.”" },
          ],
          translation: "“Já sei — posso parar ali esta noite.”",
        },
        // Sentence 5
        {
          segments: [
            { text: "Felix" },
            { text: "starts" },
            { text: "to" },
            { text: "fly" },
            { text: "down" },
            { text: "to" },
            { text: "the" },
            { text: "buildings." },
          ],
          translation: "Felix começa a voar para baixo, em direção às construções.",
        },
        // Sentence 6
        {
          segments: [
            { text: "Then" },
            { text: "he" },
            { text: "sees" },
            { text: "a" },
            { text: "big" },
            { text: "bird" },
            { text: "with" },
            { text: "beautiful" },
            { text: "black" },
            { text: "and" },
            { text: "white" },
            { text: "feathers." },
          ],
          translation: "Então ele vê um pássaro grande com lindas penas pretas e brancas.",
        },
        // Sentence 7
        {
          segments: [
            { text: "It" },
            { text: "is" },
            { text: "sitting" },
            { text: "on" },
            { text: "a" },
            { text: "stone." },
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
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-11", [
        // Sentence 1
        {
          segments: [
            { text: "“Hello," },
            { text: "you’re" },
            { text: "not" },
            { text: "from" },
            { text: "Peru," },
            { text: "are" },
            { text: "you?”" },
            { text: "says" },
            { text: "the" },
            { text: "bird." },
          ],
          translation: "“Olá, você não é do Peru, é?”, diz o pássaro.",
        },
        // Sentence 2
        {
          segments: [
            { text: "Felix" },
            { text: "tells" },
            { text: "his" },
            { text: "story." },
          ],
          translation: "Felix conta a sua história.",
        },
        // Sentence 3
        {
          segments: [
            { text: "“Two" },
            { text: "years" },
            { text: "in" },
            { text: "a" },
            { text: "cage" },
            { text: "in" },
            { text: "New" },
            { text: "York?!”" },
            { text: "says" },
            { text: "the" },
            { text: "bird." },
          ],
          translation: "“Dois anos numa gaiola em Nova York?!”, diz o pássaro.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“Yes,”" },
            { text: "answers" },
            { text: "Felix," },
            { text: "“but" },
            { text: "now" },
            { text: "I’m" },
            { text: "going" },
            { text: "home." },
            { text: "Can" },
            { text: "you" },
            { text: "tell" },
            { text: "me" },
            { text: "how" },
            { text: "to" },
            { text: "get" },
            { text: "there?”" },
          ],
          translation: "“Sim”, responde Felix, “mas agora estou indo para casa. Você pode me dizer como eu chego lá?”",
        },
        // Sentence 5
        {
          segments: [
            { text: "“I" },
            { text: "have" },
            { text: "a" },
            { text: "friend" },
            { text: "—" },
            { text: "Aca" },
            { text: "—" },
            { text: "in" },
            { text: "Rio,”" },
            { text: "says" },
            { text: "the" },
            { text: "bird." },
          ],
          translation: "“Tenho um amigo — Aca — no Rio”, diz o pássaro.",
        },
        // Sentence 6
        {
          segments: [
            { text: "“He" },
            { text: "knows" },
            { text: "the" },
            { text: "jungle." },
            { text: "Go" },
            { text: "there" },
            { text: "and" },
            { text: "ask" },
            { text: "him.”" },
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
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-12", [
        // Sentence 1
        {
          segments: [
            { text: "Felix" },
            { text: "flies" },
            { text: "from" },
            { text: "Peru" },
            { text: "to" },
            { text: "Rio." },
          ],
          translation: "Felix voa do Peru para o Rio.",
        },
        // Sentence 2
        {
          segments: [
            { text: "There" },
            { text: "he" },
            { text: "sees" },
            { text: "a" },
            { text: "lot" },
            { text: "of" },
            { text: "people" },
            { text: "in" },
            { text: "the" },
            { text: "street." },
          ],
          translation: "Lá ele vê muita gente na rua.",
        },
        // Sentence 3
        {
          segments: [
            { text: "He" },
            { text: "can" },
            { text: "hear" },
            { text: "music" },
            { text: "and" },
            { text: "see" },
            { text: "some" },
            { text: "birds" },
            { text: "in" },
            { text: "a" },
            { text: "tree." },
          ],
          translation: "Ele consegue ouvir música e ver alguns pássaros numa árvore.",
        },
        // Sentence 4
        {
          segments: [
            { text: "Is" },
            { text: "one" },
            { text: "of" },
            { text: "them" },
            { text: "Aca?" },
          ],
          translation: "Será que um deles é Aca?",
        },
        // Sentence 5
        {
          segments: [
            { text: "“Aca!" },
            { text: "Aca!”" },
            { text: "he" },
            { text: "says." },
          ],
          translation: "“Aca! Aca!”, diz ele.",
        },
        // Sentence 6
        {
          segments: [
            { text: "“Yes," },
            { text: "that’s" },
            { text: "me,”" },
            { text: "answers" },
            { text: "one" },
            { text: "of" },
            { text: "the" },
            { text: "birds." },
          ],
          translation: "“Sim, sou eu”, responde um dos pássaros.",
        },
        // Sentence 7
        {
          segments: [
            { text: "Felix" },
            { text: "can’t" },
            { text: "see" },
            { text: "him." },
          ],
          translation: "Felix não consegue vê-lo.",
        },
        // Sentence 8
        {
          segments: [
            { text: "Then" },
            { text: "a" },
            { text: "boy" },
            { text: "sees" },
            { text: "Felix." },
          ],
          translation: "Então um menino vê Felix.",
        },
        // Sentence 9
        {
          segments: [
            { text: "“Look" },
            { text: "at" },
            { text: "the" },
            { text: "bird,”" },
            { text: "he" },
            { text: "says" },
            { text: "to" },
            { text: "his" },
            { text: "father." },
          ],
          translation: "“Olha o pássaro”, diz ele ao pai.",
        },
        // Sentence 10
        {
          segments: [
            { text: "“Can" },
            { text: "I" },
            { text: "have" },
            { text: "him?" },
            { text: "Can" },
            { text: "I?" },
            { text: "Please?”" },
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
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-13", [
        // Sentence 1
        {
          segments: [
            { text: "At" },
            { text: "first," },
            { text: "Felix" },
            { text: "doesn’t" },
            { text: "see" },
            { text: "the" },
            { text: "boy" },
            { text: "or" },
            { text: "his" },
            { text: "father." },
          ],
          translation: "A princípio, Felix não vê o menino nem o pai dele.",
        },
        // Sentence 2
        {
          segments: [
            { text: "He" },
            { text: "is" },
            { text: "looking" },
            { text: "at" },
            { text: "all" },
            { text: "the" },
            { text: "birds" },
            { text: "in" },
            { text: "the" },
            { text: "trees." },
          ],
          translation: "Ele está olhando para todos os pássaros nas árvores.",
        },
        // Sentence 3
        {
          segments: [
            { text: "“Aca!" },
            { text: "Aca!”" },
            { text: "says" },
            { text: "Felix." },
          ],
          translation: "“Aca! Aca!”, diz Felix.",
        },
        // Sentence 4
        {
          segments: [
            { text: "Then" },
            { text: "there" },
            { text: "is" },
            { text: "a" },
            { text: "warm" },
            { text: "hand" },
            { text: "on" },
            { text: "his" },
            { text: "neck." },
          ],
          translation: "Então ele sente uma mão quente em seu pescoço.",
        },
        // Sentence 5
        {
          segments: [
            { text: "He" },
            { text: "fights" },
            { text: "with" },
            { text: "his" },
            { text: "wings" },
            { text: "and" },
            { text: "his" },
            { text: "feet." },
          ],
          translation: "Ele se debate com as asas e os pés.",
        },
        // Sentence 6
        {
          segments: [
            { text: "“Help!" },
            { text: "Help!”" },
          ],
          translation: "“Socorro! Socorro!”",
        },
        // Sentence 7
        {
          segments: [
            { text: "Aca" },
            { text: "helps" },
            { text: "him." },
          ],
          translation: "Aca o ajuda.",
        },
        // Sentence 8
        {
          segments: [
            { text: "“Aiiieee!!!”" },
            { text: "says" },
            { text: "the" },
            { text: "man." },
          ],
          translation: "“Aiiieee!!!” grita o homem.",
        },
        // Sentence 9
        {
          segments: [
            { text: "The" },
            { text: "two" },
            { text: "birds" },
            { text: "fly" },
            { text: "into" },
            { text: "the" },
            { text: "sky." },
          ],
          translation: "Os dois pássaros voam para o céu.",
        },
        // Sentence 10
        {
          segments: [
            { text: "“Thank" },
            { text: "you,”" },
            { text: "says" },
            { text: "Felix." },
          ],
          translation: "“Obrigado”, diz Felix.",
        },
        // Sentence 11
        {
          segments: [
            { text: "Then" },
            { text: "he" },
            { text: "tells" },
            { text: "Aca" },
            { text: "his" },
            { text: "story." },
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
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-14", [
        // Sentence 1
        {
          segments: [
            { text: "Felix" },
            { text: "and" },
            { text: "Aca" },
            { text: "fly" },
            { text: "from" },
            { text: "Rio" },
            { text: "to" },
            { text: "the" },
            { text: "jungle." },
          ],
          translation: "Felix e Aca voam do Rio até a selva.",
        },
        // Sentence 2
        {
          segments: [
            { text: "In" },
            { text: "the" },
            { text: "evening" },
            { text: "Felix" },
            { text: "says," },
            { text: "“Yes," },
            { text: "I" },
            { text: "remember" },
            { text: "that" },
            { text: "village." },
            { text: "My" },
            { text: "home’s" },
            { text: "very" },
            { text: "near" },
            { text: "here." },
            { text: "It’s" },
            { text: "only...”" },
          ],
          translation: "Ao anoitecer, Felix diz: “Sim, eu me lembro daquela vila. Minha casa é bem aqui perto. Fica só...”",
        },
        // Sentence 3
        {
          segments: [
            { text: "Then" },
            { text: "he" },
            { text: "stops." },
          ],
          translation: "Então ele para.",
        },
        // Sentence 4
        {
          segments: [
            { text: "In" },
            { text: "front" },
            { text: "of" },
            { text: "them," },
            { text: "there" },
            { text: "are" },
            { text: "a" },
            { text: "lot" },
            { text: "of" },
            { text: "men" },
            { text: "and" },
            { text: "machines." },
          ],
          translation: "À frente deles, há muitos homens e máquinas.",
        },
        // Sentence 5
        {
          segments: [
            { text: "“Oh" },
            { text: "no," },
            { text: "they’re" },
            { text: "making" },
            { text: "a" },
            { text: "new" },
            { text: "road!”" },
            { text: "says" },
            { text: "Aca." },
          ],
          translation: "“Ah, não! Estão construindo uma estrada nova!”, diz Aca.",
        },
        // Sentence 6
        {
          segments: [
            { text: "“But..." },
            { text: "where’s" },
            { text: "my" },
            { text: "home?”" },
            { text: "asks" },
            { text: "Felix." },
          ],
          translation: "“Mas... onde fica a minha casa?”, pergunta Felix.",
        },
        // Sentence 7
        {
          segments: [
            { text: "“And" },
            { text: "where’s" },
            { text: "my" },
            { text: "family?”" },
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
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-15", [
        // Sentence 1
        {
          segments: [
            { text: "The" },
            { text: "two" },
            { text: "birds" },
            { text: "fly" },
            { text: "over" },
            { text: "the" },
            { text: "new" },
            { text: "road," },
            { text: "then" },
            { text: "they" },
            { text: "stop" },
            { text: "in" },
            { text: "a" },
            { text: "tree" },
            { text: "near" },
            { text: "the" },
            { text: "village." },
          ],
          translation: "Os dois pássaros voam sobre a estrada nova e depois param numa árvore perto da vila.",
        },
        // Sentence 2
        {
          segments: [
            { text: "Felix" },
            { text: "is" },
            { text: "tired" },
            { text: "and" },
            { text: "sad." },
          ],
          translation: "Felix está cansado e triste.",
        },
        // Sentence 3
        {
          segments: [
            { text: "“I’m" },
            { text: "sorry,”" },
            { text: "says" },
            { text: "Aca." },
          ],
          translation: "“Sinto muito”, diz Aca.",
        },
        // Sentence 4
        {
          segments: [
            { text: "Then" },
            { text: "Felix" },
            { text: "sees" },
            { text: "a" },
            { text: "small" },
            { text: "blue" },
            { text: "and" },
            { text: "yellow" },
            { text: "feather" },
            { text: "in" },
            { text: "the" },
            { text: "air." },
          ],
          translation: "Então Felix vê uma pequena pena azul e amarela no ar.",
        },
        // Sentence 5
        {
          segments: [
            { text: "He" },
            { text: "looks" },
            { text: "up." },
          ],
          translation: "Ele olha para cima.",
        },
        // Sentence 6
        {
          segments: [
            { text: "There," },
            { text: "above" },
            { text: "the" },
            { text: "trees," },
            { text: "are" },
            { text: "four" },
            { text: "birds." },
          ],
          translation: "Lá, acima das árvores, estão quatro pássaros.",
        },
        // Sentence 7
        {
          segments: [
            { text: "“It’s" },
            { text: "them," },
            { text: "Aca!”" },
            { text: "he" },
            { text: "says." },
          ],
          translation: "“São eles, Aca!”, diz ele.",
        },
        // Sentence 8
        {
          segments: [
            { text: "“It’s" },
            { text: "my" },
            { text: "family!”" },
          ],
          translation: "“É a minha família!”",
        },
        // Sentence 9
        {
          segments: [
            { text: "Then" },
            { text: "he" },
            { text: "flies" },
            { text: "into" },
            { text: "the" },
            { text: "sky." },
          ],
          translation: "Então ele voa para o céu.",
        },
        // Sentence 10
        {
          segments: [
            { text: "The" },
            { text: "birds" },
            { text: "see" },
            { text: "him." },
          ],
          translation: "Os pássaros o veem.",
        },
        // Sentence 11
        {
          segments: [
            { text: "“Felix," },
            { text: "is" },
            { text: "it" },
            { text: "you?”" },
            { text: "they" },
            { text: "ask." },
          ],
          translation: "“Felix, é você?”, perguntam eles.",
        },
        // Sentence 12
        {
          segments: [
            { text: "“Yes,”" },
            { text: "answers" },
            { text: "Felix." },
          ],
          translation: "“Sim”, responde Felix.",
        },
        // Sentence 13
        {
          segments: [
            { text: "“I’m" },
            { text: "home!!!”" },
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
