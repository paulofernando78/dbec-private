import { italic } from "@/helpers/content";

import { createSentenceTracks } from "../sentence-tracks";
import type { AudiobookSection } from "../index";

const imageBase =
  "/media/images/skills/listening/audiobooks/starter/tinkers-island";

const audioBase =
  "/media/audio/skills/listening/audiobooks/starter/tinkers-island";
const sentenceTracks = createSentenceTracks(audioBase);

export const tinkersIsland = {
  slug: "tinkers-island",
  title: "Tinkers Island",
  audio: "",
  sections: [
    {
      id: "summary",
      title: "Summary",
      // LISTEN
      localMedia: `local-media/images/skills/listening/audiobooks/starter/tinkers-island/cover.avif`,
      r2: `${imageBase}/cover.avif`,
      imageAlt: "Cover of Tinkers Island.",
      mediaPosition: "left",
      prose: "The year is 1798, and Jenny and her father, Sam Tinker, are working in the market. Sam gets mistaken for a thief and finds himself on a ship full of criminals. They are on their way to Australia. Jenny has her own plans to rescue him.",
    },
    {
      id: "page-1",
      title: "Page 1",
      // LISTEN
      localMedia: `local-media/images/skills/listening/audiobooks/starter/tinkers-island/page-1.avif`,
      r2: `${imageBase}/page-1.avif`,
      imageAlt:
        "Jenny and her father Sam selling fruit and vegetables in Covent Garden market.",
      mediaPosition: "left",
      prose: [
        { text: italic("London, November 1798") },
        {
          text: "Jenny Tinker is fourteen. She and her father, Sam, work in Covent Garden market. They sell fruit and vegetables. The Tinkers get up early every morning and work very hard.",
        },
        {
          text: "One day after work Jenny sees a man. He is running and he has got a watch in his hand.",
        },
      ],
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-1", [
        // Sentence 1
        {
          segments: [
            { word: "London," },
            { word: "November" },
            { word: "1798" },
          ],
          translation: "Londres, novembro de 1798",
        },
        // Sentence 2
        {
          segments: [
            { word: "Jenny" },
            { word: "Tinker" },
            { word: "is" },
            { word: "fourteen." },
          ],
          translation: "Jenny Tinker tem catorze anos.",
        },
        // Sentence 3
        {
          segments: [
            { word: "She" },
            { word: "and" },
            { word: "her" },
            { word: "father," },
            { word: "Sam," },
            { word: "work" },
            { word: "in" },
            { word: "Covent" },
            { word: "Garden" },
            { word: "market." },
          ],
          translation: "Ela e seu pai, Sam, trabalham no mercado de Covent Garden.",
        },
        // Sentence 4
        {
          segments: [
            { word: "They" },
            { word: "sell" },
            { word: "fruit" },
            { word: "and" },
            { word: "vegetables." },
          ],
          translation: "Eles vendem frutas e legumes.",
        },
        // Sentence 5
        {
          segments: [
            { word: "The" },
            { word: "Tinkers" },
            { word: "get" },
            { word: "up" },
            { word: "early" },
            { word: "every" },
            { word: "morning" },
            { word: "and" },
            { word: "work" },
            { word: "very" },
            { word: "hard." },
          ],
          translation: "Os Tinker acordam cedo todas as manhãs e trabalham muito.",
        },
        // Sentence 6
        {
          segments: [
            { word: "One" },
            { word: "day" },
            { word: "after" },
            { word: "work" },
            { word: "Jenny" },
            { word: "sees" },
            { word: "a" },
            { word: "man." },
          ],
          translation: "Um dia, depois do trabalho, Jenny vê um homem.",
        },
        // Sentence 7
        {
          segments: [
            { word: "He" },
            { word: "is" },
            { word: "running" },
            { word: "and" },
            { word: "he" },
            { word: "has" },
            { word: "got" },
            { word: "a" },
            { word: "watch" },
            { word: "in" },
            { word: "his" },
            { word: "hand." },
          ],
          translation: "Ele está correndo e tem um relógio na mão.",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "How old is Jenny?",
          options: [
            { option: "She is twelve years old." },
            { option: "She is fourteen years old.", isCorrect: true },
            { option: "She is sixteen years old." },
          ],
        },
        {
          question: "Where do Jenny and Sam work?",
          options: [
            {
              option:
                "They work in Covent Garden market, selling fruit and vegetables.",
              isCorrect: true,
            },
            { option: "They work on the River Thames, near the ships." },
            { option: "They work in a small shop near their house." },
          ],
        },
        {
          question: "What has the running man got in his hand?",
          options: [
            { option: "He has got a bag in his hand." },
            { option: "He has got some money in his hand." },
            { option: "He has got a watch in his hand.", isCorrect: true },
          ],
        },
      ],
    },
    {
      id: "page-2",
      title: "Page 2",
      // LISTEN
      localMedia: `local-media/images/skills/listening/audiobooks/starter/tinkers-island/page-2.avif`,
      r2: `${imageBase}/page-2.avif`,
      imageAlt:
        "Angry people running down the street after Sam while two policemen hold his arms.",
      mediaPosition: "left",
      prose: "“Here – take this,” he says, and gives Sam the watch. Five seconds later a lot of angry people run down the street after Sam. “There’s the thief! He’s got my watch – stop him!” says an old man. “You’re coming with us,” two policemen say to Sam. They do not listen to Jenny’s story.",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-2", [
        // Sentence 1
        {
          segments: [
            { word: "“Here" },
            { word: "–" },
            { word: "take" },
            { word: "this,”" },
            { word: "he" },
            { word: "says," },
            { word: "and" },
            { word: "gives" },
            { word: "Sam" },
            { word: "the" },
            { word: "watch." },
          ],
          translation: "“Aqui — pega isto”, ele diz, e entrega o relógio a Sam.",
        },
        // Sentence 2
        {
          segments: [
            { word: "Five" },
            { word: "seconds" },
            { word: "later" },
            { word: "a" },
            { word: "lot" },
            { word: "of" },
            { word: "angry" },
            { word: "people" },
            { word: "run" },
            { word: "down" },
            { word: "the" },
            { word: "street" },
            { word: "after" },
            { word: "Sam." },
          ],
          translation: "Cinco segundos depois, um monte de gente furiosa corre pela rua atrás de Sam.",
        },
        // Sentence 3
        {
          segments: [
            { word: "“There’s" },
            { word: "the" },
            { word: "thief!" },
            { word: "He’s" },
            { word: "got" },
            { word: "my" },
            { word: "watch" },
            { word: "–" },
            { word: "stop" },
            { word: "him!”" },
            { word: "says" },
            { word: "an" },
            { word: "old" },
            { word: "man." },
          ],
          translation: "“Ali está o ladrão! Ele está com o meu relógio — peguem-no!” diz um velho.",
        },
        // Sentence 4
        {
          segments: [
            { word: "“You’re" },
            { word: "coming" },
            { word: "with" },
            { word: "us,”" },
            { word: "two" },
            { word: "policemen" },
            { word: "say" },
            { word: "to" },
            { word: "Sam." },
          ],
          translation: "“Vocês vêm conosco”, dizem dois policiais a Sam.",
        },
        // Sentence 5
        {
          segments: [
            { word: "They" },
            { word: "do" },
            { word: "not" },
            { word: "listen" },
            { word: "to" },
            { word: "Jenny’s" },
            { word: "story." },
          ],
          translation: "Eles não dão ouvidos à história de Jenny.",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "What does the man give Sam?",
          options: [
            { option: "He gives Sam a watch.", isCorrect: true },
            { option: "He gives Sam a bag." },
            { option: "He gives Sam a coat." },
          ],
        },
        {
          question: "Why do the people run after Sam?",
          options: [
            { option: "They run after him because he has got their money." },
            { option: "They run after him because he is a policeman." },
            {
              option: "They run after him because they think he is a thief.",
              isCorrect: true,
            },
          ],
        },
        {
          question: "Do the policemen listen to Jenny?",
          options: [
            { option: "Yes, they listen to her carefully." },
            { option: "No, they do not listen to her story.", isCorrect: true },
            { option: "Yes, they listen to her and let Sam go." },
          ],
        },
      ],
    },
    {
      id: "page-3",
      title: "Page 3",
      // LISTEN
      localMedia: `local-media/images/skills/listening/audiobooks/starter/tinkers-island/page-3.avif`,
      r2: `${imageBase}/page-3.avif`,
      imageAlt:
        "Jenny talking to Peter Stone, with the Black Star waiting on the River Thames.",
      mediaPosition: "left",
      prose: [
        {
          text: "Jenny does not have a mother or any brothers and sisters. Who can she talk to? She goes to Peter Stone’s house. Peter works in the market.",
        },
        {
          text: "“What’s going to happen?” asks Jenny. Peter looks sad. “They send thieves to Australia,” he says. Peter is right.",
        },
        {
          text: [
            "A week later Jenny watches a big ship – the ",
            italic("Black Star"),
            " – on the River Thames. One of the men on it is her father.",
          ],
        },
      ],
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-3", [
        // Sentence 1
        {
          segments: [
            { word: "Jenny" },
            { word: "does" },
            { word: "not" },
            { word: "have" },
            { word: "a" },
            { word: "mother" },
            { word: "or" },
            { word: "any" },
            { word: "brothers" },
            { word: "and" },
            { word: "sisters." },
          ],
          translation: "Jenny não tem mãe nem irmãos.",
        },
        // Sentence 2
        {
          segments: [
            { word: "Who" },
            { word: "can" },
            { word: "she" },
            { word: "talk" },
            { word: "to?" },
          ],
          translation: "Com quem ela pode falar?",
        },
        // Sentence 3
        {
          segments: [
            { word: "She" },
            { word: "goes" },
            { word: "to" },
            { word: "Peter" },
            { word: "Stone’s" },
            { word: "house." },
          ],
          translation: "Ela vai até a casa de Peter Stone.",
        },
        // Sentence 4
        {
          segments: [
            { word: "Peter" },
            { word: "works" },
            { word: "in" },
            { word: "the" },
            { word: "market." },
          ],
          translation: "Peter trabalha no mercado.",
        },
        // Sentence 5
        {
          segments: [
            { word: "“What’s" },
            { word: "going" },
            { word: "to" },
            { word: "happen?”" },
            { word: "asks" },
            { word: "Jenny." },
          ],
          translation: "“O que vai acontecer?”, pergunta Jenny.",
        },
        // Sentence 6
        {
          segments: [
            { word: "Peter" },
            { word: "looks" },
            { word: "sad." },
          ],
          translation: "Peter parece triste.",
        },
        // Sentence 7
        {
          segments: [
            { word: "“They" },
            { word: "send" },
            { word: "thieves" },
            { word: "to" },
            { word: "Australia,”" },
            { word: "he" },
            { word: "says." },
          ],
          translation: "“Mandam os ladrões para a Austrália”, ele diz.",
        },
        // Sentence 8
        {
          segments: [
            { word: "Peter" },
            { word: "is" },
            { word: "right." },
          ],
          translation: "Peter tem razão.",
        },
        // Sentence 9
        {
          segments: [
            { word: "A" },
            { word: "week" },
            { word: "later" },
            { word: "Jenny" },
            { word: "watches" },
            { word: "a" },
            { word: "big" },
            { word: "ship" },
            { word: "–" },
            { word: "the" },
            { word: "Black" },
            { word: "Star" },
            { word: "–" },
            { word: "on" },
            { word: "the" },
            { word: "River" },
            { word: "Thames." },
          ],
          translation: "Uma semana depois, Jenny observa um grande navio — o Black Star — no rio Tâmisa.",
        },
        // Sentence 10
        {
          segments: [
            { word: "One" },
            { word: "of" },
            { word: "the" },
            { word: "men" },
            { word: "on" },
            { word: "it" },
            { word: "is" },
            { word: "her" },
            { word: "father." },
          ],
          translation: "Um dos homens a bordo é seu pai.",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "Who does Jenny go to for help?",
          options: [
            { option: "She goes to her mother for help." },
            { option: "She goes to the ship’s captain for help." },
            {
              option: "She goes to Peter Stone, a man who works in the market.",
              isCorrect: true,
            },
          ],
        },
        {
          question: "Where do they send thieves?",
          options: [
            { option: "They send thieves to Australia.", isCorrect: true },
            { option: "They send thieves to America." },
            { option: "They send thieves to the River Thames." },
          ],
        },
        {
          question: "Where is Sam a week later?",
          options: [
            { option: "He is at home in Covent Garden." },
            {
              option:
                "He is on a big ship, the Black Star, on the River Thames.",
              isCorrect: true,
            },
            { option: "He is in a small boat with Peter Stone." },
          ],
        },
      ],
    },
    {
      id: "page-4",
      title: "Page 4",
      // LISTEN
      localMedia: `local-media/images/skills/listening/audiobooks/starter/tinkers-island/page-4.avif`,
      r2: `${imageBase}/page-4.avif`,
      imageAlt:
        "Jenny, dressed as a boy, talking to the captain of the Black Star.",
      mediaPosition: "left",
      prose: "“How can I help him?” thinks Jenny. Then she sees a pair of trousers and a shirt on a line above the street. “Yes,” she says. “That’s it!” Five minutes later she talks to the ship’s captain. “I want a job,” she says. “My name’s Ned Bell.” “Well ... why not,” says the captain. “OK, Ned – you can help the cook.”",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-4", [
        // Sentence 1
        {
          segments: [
            { word: "“How" },
            { word: "can" },
            { word: "I" },
            { word: "help" },
            { word: "him?”" },
            { word: "thinks" },
            { word: "Jenny." },
          ],
          translation: "“Como posso ajudá-lo?”, pensa Jenny.",
        },
        // Sentence 2
        {
          segments: [
            { word: "Then" },
            { word: "she" },
            { word: "sees" },
            { word: "a" },
            { word: "pair" },
            { word: "of" },
            { word: "trousers" },
            { word: "and" },
            { word: "a" },
            { word: "shirt" },
            { word: "on" },
            { word: "a" },
            { word: "line" },
            { word: "above" },
            { word: "the" },
            { word: "street." },
          ],
          translation: "Então ela vê um par de calças e uma camisa num varal sobre a rua.",
        },
        // Sentence 3
        {
          segments: [
            { word: "“Yes,”" },
            { word: "she" },
            { word: "says." },
          ],
          translation: "“Sim”, ela diz.",
        },
        // Sentence 4
        {
          segments: [
            { word: "“That’s" },
            { word: "it!”" },
          ],
          translation: "“É isso!”",
        },
        // Sentence 5
        {
          segments: [
            { word: "Five" },
            { word: "minutes" },
            { word: "later" },
            { word: "she" },
            { word: "talks" },
            { word: "to" },
            { word: "the" },
            { word: "ship’s" },
            { word: "captain." },
          ],
          translation: "Cinco minutos depois, ela fala com o capitão do navio.",
        },
        // Sentence 6
        {
          segments: [
            { word: "“I" },
            { word: "want" },
            { word: "a" },
            { word: "job,”" },
            { word: "she" },
            { word: "says." },
          ],
          translation: "“Eu quero um emprego”, ela diz.",
        },
        // Sentence 7
        {
          segments: [
            { word: "“My" },
            { word: "name’s" },
            { word: "Ned" },
            { word: "Bell.”" },
          ],
          translation: "“Meu nome é Ned Bell.”",
        },
        // Sentence 8
        {
          segments: [
            { word: "“Well" },
            { word: "..." },
            { word: "why" },
            { word: "not,”" },
            { word: "says" },
            { word: "the" },
            { word: "captain." },
          ],
          translation: "“Bem... por que não?”, diz o capitão.",
        },
        // Sentence 9
        {
          segments: [
            { word: "“OK," },
            { word: "Ned" },
            { word: "–" },
            { word: "you" },
            { word: "can" },
            { word: "help" },
            { word: "the" },
            { word: "cook.”" },
          ],
          translation: "“Está bem, Ned — você pode ajudar o cozinheiro.”",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "What does Jenny see on a line above the street?",
          options: [
            { option: "She sees a bag and a hat on the line." },
            {
              option: "She sees a pair of trousers and a shirt on the line.",
              isCorrect: true,
            },
            { option: "She sees a flag and a coat on the line." },
          ],
        },
        {
          question: "What name does she give the captain?",
          options: [
            { option: "She gives the captain the name Jenny Tinker." },
            { option: "She gives the captain the name Sam Bell." },
            {
              option: "She gives the captain the name Ned Bell.",
              isCorrect: true,
            },
          ],
        },
        {
          question: "What job does she get on the Black Star?",
          options: [
            { option: "She gets a job helping the cook.", isCorrect: true },
            { option: "She gets a job cleaning the captain’s room." },
            { option: "She gets a job working with the prisoners." },
          ],
        },
      ],
    },
    {
      id: "page-5",
      title: "Page 5",
      // LISTEN
      localMedia: `local-media/images/skills/listening/audiobooks/starter/tinkers-island/page-5.avif`,
      r2: `${imageBase}/page-5.avif`,
      imageAlt:
        "Jenny unlocking the prisoners’ room deep in the bottom of the Black Star.",
      mediaPosition: "left",
      prose: [
        {
          text: [
            "For six weeks Jenny works very hard on the ",
            italic("Black Star"),
            ". Then one night she goes to the captain’s room. Usually his keys are next to the bed. Tonight they are on the table. Jenny takes them and goes down to the bottom of the ship. There she finds her father. “Jenny!” he says. “But how ...?” “Ssshh – don’t ask questions,” says Jenny. “Come with me.”",
          ],
        },
      ],
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-5", [
        // Sentence 1
        {
          segments: [
            { word: "For" },
            { word: "six" },
            { word: "weeks" },
            { word: "Jenny" },
            { word: "works" },
            { word: "very" },
            { word: "hard" },
            { word: "on" },
            { word: "the" },
            { word: "Black" },
            { word: "Star." },
          ],
          translation: "Durante seis semanas, Jenny trabalha muito no Black Star.",
        },
        // Sentence 2
        {
          segments: [
            { word: "Then" },
            { word: "one" },
            { word: "night" },
            { word: "she" },
            { word: "goes" },
            { word: "to" },
            { word: "the" },
            { word: "captain’s" },
            { word: "room." },
          ],
          translation: "Então, certa noite, ela vai ao quarto do capitão.",
        },
        // Sentence 3
        {
          segments: [
            { word: "Usually" },
            { word: "his" },
            { word: "keys" },
            { word: "are" },
            { word: "next" },
            { word: "to" },
            { word: "the" },
            { word: "bed." },
          ],
          translation: "Normalmente, as chaves dele ficam ao lado da cama.",
        },
        // Sentence 4
        {
          segments: [
            { word: "Tonight" },
            { word: "they" },
            { word: "are" },
            { word: "on" },
            { word: "the" },
            { word: "table." },
          ],
          translation: "Esta noite, estão sobre a mesa.",
        },
        // Sentence 5
        {
          segments: [
            { word: "Jenny" },
            { word: "takes" },
            { word: "them" },
            { word: "and" },
            { word: "goes" },
            { word: "down" },
            { word: "to" },
            { word: "the" },
            { word: "bottom" },
            { word: "of" },
            { word: "the" },
            { word: "ship." },
          ],
          translation: "Jenny as pega e desce até o fundo do navio.",
        },
        // Sentence 6
        {
          segments: [
            { word: "There" },
            { word: "she" },
            { word: "finds" },
            { word: "her" },
            { word: "father." },
          ],
          translation: "Lá ela encontra seu pai.",
        },
        // Sentence 7
        {
          segments: [
            { word: "“Jenny!”" },
            { word: "he" },
            { word: "says." },
          ],
          translation: "“Jenny!”, ele diz.",
        },
        // Sentence 8
        {
          segments: [
            { word: "“But" },
            { word: "how" },
            { word: "...?”" },
          ],
          translation: "“Mas como...?”",
        },
        // Sentence 9
        {
          segments: [
            { word: "“Ssshh" },
            { word: "–" },
            { word: "don’t" },
            { word: "ask" },
            { word: "questions,”" },
            { word: "says" },
            { word: "Jenny." },
          ],
          translation: "“Xii — não faça perguntas”, diz Jenny.",
        },
        // Sentence 10
        {
          segments: [
            { word: "“Come" },
            { word: "with" },
            { word: "me.”" },
          ],
          translation: "“Vem comigo.”",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "How long does Jenny work on the ship?",
          options: [
            { option: "She works on the ship for six weeks.", isCorrect: true },
            { option: "She works on the ship for six days." },
            { option: "She works on the ship for six months." },
          ],
        },
        {
          question: "What does she take from the captain’s room?",
          options: [
            { option: "She takes his shirt from the captain’s room." },
            {
              option: "She takes the keys from the captain’s room.",
              isCorrect: true,
            },
            { option: "She takes a gun from the captain’s room." },
          ],
        },
        {
          question: "Where does she find her father?",
          options: [
            { option: "She finds him in the captain’s room." },
            { option: "She finds him on the beach near the ship." },
            {
              option: "She finds him at the bottom of the ship.",
              isCorrect: true,
            },
          ],
        },
      ],
    },
    {
      id: "page-6",
      title: "Page 6",
      // LISTEN
      localMedia: `local-media/images/skills/listening/audiobooks/starter/tinkers-island/page-6.avif`,
      r2: `${imageBase}/page-6.avif`,
      imageAlt:
        "Jenny and Sam escaping in a small boat under a big moon, the Black Star behind them.",
      mediaPosition: "left",
      prose: [
        {
          text: [
            "Fifteen minutes later the Tinkers are in a small boat. The ",
            italic("Black Star"),
            " is behind them. They can hear nothing but the sea and the wind. It is a beautiful night and there is a big moon. It shines on Sam Tinker’s thin, tired face. Jenny looks at her father.",
          ],
        },
        {
          text: [
            "“Oh, Dad,” she says. “You’re ",
            italic("free!"),
            "” Then she tells him her story.",
          ],
        },
      ],
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-6", [
        // Sentence 1
        {
          segments: [
            { word: "Fifteen" },
            { word: "minutes" },
            { word: "later" },
            { word: "the" },
            { word: "Tinkers" },
            { word: "are" },
            { word: "in" },
            { word: "a" },
            { word: "small" },
            { word: "boat." },
          ],
          translation: "Quinze minutos depois, os Tinker estão num barco pequeno.",
        },
        // Sentence 2
        {
          segments: [
            { word: "The" },
            { word: "Black" },
            { word: "Star" },
            { word: "is" },
            { word: "behind" },
            { word: "them." },
          ],
          translation: "O Black Star está atrás deles.",
        },
        // Sentence 3
        {
          segments: [
            { word: "They" },
            { word: "can" },
            { word: "hear" },
            { word: "nothing" },
            { word: "but" },
            { word: "the" },
            { word: "sea" },
            { word: "and" },
            { word: "the" },
            { word: "wind." },
          ],
          translation: "Eles não conseguem ouvir nada além do mar e do vento.",
        },
        // Sentence 4
        {
          segments: [
            { word: "It" },
            { word: "is" },
            { word: "a" },
            { word: "beautiful" },
            { word: "night" },
            { word: "and" },
            { word: "there" },
            { word: "is" },
            { word: "a" },
            { word: "big" },
            { word: "moon." },
          ],
          translation: "É uma noite linda e há uma lua enorme.",
        },
        // Sentence 5
        {
          segments: [
            { word: "It" },
            { word: "shines" },
            { word: "on" },
            { word: "Sam" },
            { word: "Tinker’s" },
            { word: "thin," },
            { word: "tired" },
            { word: "face." },
          ],
          translation: "Ela brilha no rosto magro e cansado de Sam Tinker.",
        },
        // Sentence 6
        {
          segments: [
            { word: "Jenny" },
            { word: "looks" },
            { word: "at" },
            { word: "her" },
            { word: "father." },
          ],
          translation: "Jenny olha para o pai.",
        },
        // Sentence 7
        {
          segments: [
            { word: "“Oh," },
            { word: "Dad,”" },
            { word: "she" },
            { word: "says." },
          ],
          translation: "“Ah, pai”, ela diz.",
        },
        // Sentence 8
        {
          segments: [
            { word: "“You’re" },
            { word: "free!”" },
          ],
          translation: "“Você está livre!”",
        },
        // Sentence 9
        {
          segments: [
            { word: "Then" },
            { word: "she" },
            { word: "tells" },
            { word: "him" },
            { word: "her" },
            { word: "story." },
          ],
          translation: "Então ela lhe conta sua história.",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "Where are the Tinkers fifteen minutes later?",
          options: [
            { option: "They are at home in Covent Garden." },
            { option: "They are on the Black Star." },
            {
              option:
                "They are in a small boat, with the Black Star behind them.",
              isCorrect: true,
            },
          ],
        },
        {
          question: "What can they hear?",
          options: [
            { option: "They can hear the men on the Black Star." },
            {
              option: "They can hear nothing but the sea and the wind.",
              isCorrect: true,
            },
            { option: "They can hear a big bird above the boat." },
          ],
        },
        {
          question: "What does Jenny say to her father?",
          options: [
            { option: "She says, “You’re free!”", isCorrect: true },
            { option: "She says, “We’re going home!”" },
            { option: "She says, “The captain helped me.”" },
          ],
        },
      ],
    },
    {
      id: "page-7",
      title: "Page 7",
      // LISTEN
      localMedia: `local-media/images/skills/listening/audiobooks/starter/tinkers-island/page-7.avif`,
      r2: `${imageBase}/page-7.avif`,
      imageAlt:
        "Sam standing up in the small boat and pointing to an island on the horizon.",
      mediaPosition: "left",
      prose: [
        {
          text: "After three days Sam and Jenny are very hungry and thirsty. Then, after five days Jenny sees a big white bird. It is carrying some grass. “Look Dad,” she says. “Do you think there’s an island near here?”",
        },
        {
          text: [
            "Sam Tinker stands up in the small boat. He puts one hand across his eyes. “Yes, Jenny, you’re right! I can see it. There ",
            italic("is"),
            " an island!”",
          ],
        },
      ],
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-7", [
        // Sentence 1
        {
          segments: [
            { word: "After" },
            { word: "three" },
            { word: "days" },
            { word: "Sam" },
            { word: "and" },
            { word: "Jenny" },
            { word: "are" },
            { word: "very" },
            { word: "hungry" },
            { word: "and" },
            { word: "thirsty." },
          ],
          translation: "Depois de três dias, Sam e Jenny estão com muita fome e muita sede.",
        },
        // Sentence 2
        {
          segments: [
            { word: "Then," },
            { word: "after" },
            { word: "five" },
            { word: "days" },
            { word: "Jenny" },
            { word: "sees" },
            { word: "a" },
            { word: "big" },
            { word: "white" },
            { word: "bird." },
          ],
          translation: "Então, depois de cinco dias, Jenny vê um grande pássaro branco.",
        },
        // Sentence 3
        {
          segments: [
            { word: "It" },
            { word: "is" },
            { word: "carrying" },
            { word: "some" },
            { word: "grass." },
          ],
          translation: "Ele está carregando um pouco de capim.",
        },
        // Sentence 4
        {
          segments: [
            { word: "“Look" },
            { word: "Dad,”" },
            { word: "she" },
            { word: "says." },
          ],
          translation: "“Olha, pai”, ela diz.",
        },
        // Sentence 5
        {
          segments: [
            { word: "“Do" },
            { word: "you" },
            { word: "think" },
            { word: "there’s" },
            { word: "an" },
            { word: "island" },
            { word: "near" },
            { word: "here?”" },
          ],
          translation: "“Você acha que tem uma ilha perto daqui?”",
        },
        // Sentence 6
        {
          segments: [
            { word: "Sam" },
            { word: "Tinker" },
            { word: "stands" },
            { word: "up" },
            { word: "in" },
            { word: "the" },
            { word: "small" },
            { word: "boat." },
          ],
          translation: "Sam Tinker se levanta no barco pequeno.",
        },
        // Sentence 7
        {
          segments: [
            { word: "He" },
            { word: "puts" },
            { word: "one" },
            { word: "hand" },
            { word: "across" },
            { word: "his" },
            { word: "eyes." },
          ],
          translation: "Ele cobre os olhos com uma das mãos.",
        },
        // Sentence 8
        {
          segments: [
            { word: "“Yes," },
            { word: "Jenny," },
            { word: "you’re" },
            { word: "right!" },
            { word: "I" },
            { word: "can" },
            { word: "see" },
            { word: "it." },
            { word: "There" },
            { word: "is" },
            { word: "an" },
            { word: "island!”" },
          ],
          translation: "“Sim, Jenny, você tem razão! Eu consigo ver. Tem uma ilha!”",
        },
      ]),
      // ANSWER
      questions: [
        {
          question:
            "How long are they in the small boat before they see the bird?",
          options: [
            {
              option: "They are in the small boat for five days.",
              isCorrect: true,
            },
            { option: "They are in the small boat for three days." },
            { option: "They are in the small boat for ten days." },
          ],
        },
        {
          question: "What is the bird carrying?",
          options: [
            { option: "It is carrying a fish." },
            { option: "It is carrying a watch." },
            { option: "It is carrying some grass.", isCorrect: true },
          ],
        },
        {
          question:
            "Who stands up in the small boat and says he can see the island?",
          options: [
            {
              option: "Sam stands up in the boat and sees the island.",
              isCorrect: true,
            },
            { option: "Jenny stands up in the boat and sees the island." },
            {
              option:
                "The captain of the Black Star stands up and sees the island.",
            },
          ],
        },
      ],
    },
    {
      id: "page-8",
      title: "Page 8",
      // LISTEN
      localMedia: `local-media/images/skills/listening/audiobooks/starter/tinkers-island/page-8.avif`,
      r2: `${imageBase}/page-8.avif`,
      imageAlt:
        "Sam and Jenny drinking from a small river on the wooded island.",
      mediaPosition: "left",
      prose: "The island is big and has lots of tall, thick trees. First Sam and Jenny look for food and water. They find a small river. The water is cold and clean. They drink and drink and drink. There are coconuts on the island, too. The Tinkers know coconuts from Covent Garden market. Sam opens two of them and gives the first one to Jenny.",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-8", [
        // Sentence 1
        {
          segments: [
            { word: "The" },
            { word: "island" },
            { word: "is" },
            { word: "big" },
            { word: "and" },
            { word: "has" },
            { word: "lots" },
            { word: "of" },
            { word: "tall," },
            { word: "thick" },
            { word: "trees." },
          ],
          translation: "A ilha é grande e tem muitas árvores altas e grossas.",
        },
        // Sentence 2
        {
          segments: [
            { word: "First" },
            { word: "Sam" },
            { word: "and" },
            { word: "Jenny" },
            { word: "look" },
            { word: "for" },
            { word: "food" },
            { word: "and" },
            { word: "water." },
          ],
          translation: "Primeiro, Sam e Jenny procuram comida e água.",
        },
        // Sentence 3
        {
          segments: [
            { word: "They" },
            { word: "find" },
            { word: "a" },
            { word: "small" },
            { word: "river." },
          ],
          translation: "Eles encontram um rio pequeno.",
        },
        // Sentence 4
        {
          segments: [
            { word: "The" },
            { word: "water" },
            { word: "is" },
            { word: "cold" },
            { word: "and" },
            { word: "clean." },
          ],
          translation: "A água é fria e limpa.",
        },
        // Sentence 5
        {
          segments: [
            { word: "They" },
            { word: "drink" },
            { word: "and" },
            { word: "drink" },
            { word: "and" },
            { word: "drink." },
          ],
          translation: "Eles bebem, bebem e bebem.",
        },
        // Sentence 6
        {
          segments: [
            { word: "There" },
            { word: "are" },
            { word: "coconuts" },
            { word: "on" },
            { word: "the" },
            { word: "island," },
            { word: "too." },
          ],
          translation: "Também há cocos na ilha.",
        },
        // Sentence 7
        {
          segments: [
            { word: "The" },
            { word: "Tinkers" },
            { word: "know" },
            { word: "coconuts" },
            { word: "from" },
            { word: "Covent" },
            { word: "Garden" },
            { word: "market." },
          ],
          translation: "Os Tinker conhecem cocos do mercado de Covent Garden.",
        },
        // Sentence 8
        {
          segments: [
            { word: "Sam" },
            { word: "opens" },
            { word: "two" },
            { word: "of" },
            { word: "them" },
            { word: "and" },
            { word: "gives" },
            { word: "the" },
            { word: "first" },
            { word: "one" },
            { word: "to" },
            { word: "Jenny." },
          ],
          translation: "Sam abre dois deles e dá o primeiro a Jenny.",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "What do Sam and Jenny look for first?",
          options: [
            { option: "They look for the captain first." },
            { option: "They look for food and water first.", isCorrect: true },
            { option: "They look for their boat first." },
          ],
        },
        {
          question: "What do they find?",
          options: [
            { option: "They find a big house near the beach." },
            { option: "They find a village between the trees." },
            {
              option: "They find a small river with cold, clean water.",
              isCorrect: true,
            },
          ],
        },
        {
          question: "Who gets the first coconut?",
          options: [
            { option: "Jenny gets the first coconut.", isCorrect: true },
            { option: "Sam gets the first coconut." },
            { option: "They save the first coconut for the next day." },
          ],
        },
      ],
    },
    {
      id: "page-9",
      title: "Page 9",
      // LISTEN
      localMedia: `local-media/images/skills/listening/audiobooks/starter/tinkers-island/page-9.avif`,
      r2: `${imageBase}/page-9.avif`,
      imageAlt:
        "Sam and Jenny looking up at their new grass-and-wood house with Sam’s shirt as a flag on the roof.",
      mediaPosition: "left",
      prose: "That night Sam and Jenny sleep on the beach. They are very tired. In the morning they start to make a small house with grass and wood. They work very hard. After four days they finish. Then Sam makes a flag with his shirt and puts it on the roof. He and Jenny look up at the flag. “This is ‘Tinkers Island’ now,” Sam says. “It’s our new home and we’re going to be happy here.”",
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-9", [
        // Sentence 1
        {
          segments: [
            { word: "That" },
            { word: "night" },
            { word: "Sam" },
            { word: "and" },
            { word: "Jenny" },
            { word: "sleep" },
            { word: "on" },
            { word: "the" },
            { word: "beach." },
          ],
          translation: "Naquela noite, Sam e Jenny dormem na praia.",
        },
        // Sentence 2
        {
          segments: [
            { word: "They" },
            { word: "are" },
            { word: "very" },
            { word: "tired." },
          ],
          translation: "Eles estão muito cansados.",
        },
        // Sentence 3
        {
          segments: [
            { word: "In" },
            { word: "the" },
            { word: "morning" },
            { word: "they" },
            { word: "start" },
            { word: "to" },
            { word: "make" },
            { word: "a" },
            { word: "small" },
            { word: "house" },
            { word: "with" },
            { word: "grass" },
            { word: "and" },
            { word: "wood." },
          ],
          translation: "De manhã, eles começam a fazer uma casinha com capim e madeira.",
        },
        // Sentence 4
        {
          segments: [
            { word: "They" },
            { word: "work" },
            { word: "very" },
            { word: "hard." },
          ],
          translation: "Eles trabalham muito.",
        },
        // Sentence 5
        {
          segments: [
            { word: "After" },
            { word: "four" },
            { word: "days" },
            { word: "they" },
            { word: "finish." },
          ],
          translation: "Depois de quatro dias, eles terminam.",
        },
        // Sentence 6
        {
          segments: [
            { word: "Then" },
            { word: "Sam" },
            { word: "makes" },
            { word: "a" },
            { word: "flag" },
            { word: "with" },
            { word: "his" },
            { word: "shirt" },
            { word: "and" },
            { word: "puts" },
            { word: "it" },
            { word: "on" },
            { word: "the" },
            { word: "roof." },
          ],
          translation: "Então Sam faz uma bandeira com sua camisa e a coloca no telhado.",
        },
        // Sentence 7
        {
          segments: [
            { word: "He" },
            { word: "and" },
            { word: "Jenny" },
            { word: "look" },
            { word: "up" },
            { word: "at" },
            { word: "the" },
            { word: "flag." },
          ],
          translation: "Ele e Jenny olham para a bandeira.",
        },
        // Sentence 8
        {
          segments: [
            { word: "“This" },
            { word: "is" },
            { word: "‘Tinkers" },
            { word: "Island’" },
            { word: "now,”" },
            { word: "Sam" },
            { word: "says." },
          ],
          translation: "“Agora esta é a ‘Tinkers Island’”, diz Sam.",
        },
        // Sentence 9
        {
          segments: [
            { word: "“It’s" },
            { word: "our" },
            { word: "new" },
            { word: "home" },
            { word: "and" },
            { word: "we’re" },
            { word: "going" },
            { word: "to" },
            { word: "be" },
            { word: "happy" },
            { word: "here.”" },
          ],
          translation: "“É o nosso novo lar e vamos ser felizes aqui.”",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "Where do they sleep on the first night?",
          options: [
            { option: "They sleep in the small house." },
            { option: "They sleep in a big tree." },
            { option: "They sleep on the beach.", isCorrect: true },
          ],
        },
        {
          question: "What do they make their new house with?",
          options: [
            { option: "They make it with stones and grass." },
            { option: "They make it with grass and wood.", isCorrect: true },
            { option: "They make it with wood from the ship." },
          ],
        },
        {
          question: "How does Sam make the flag, and where does he put it?",
          options: [
            {
              option: "He makes it with his shirt and puts it on the roof.",
              isCorrect: true,
            },
            {
              option: "He makes it with grass and puts it on the beach.",
            },
            {
              option:
                "He makes it with a coconut leaf and puts it next to the door.",
            },
          ],
        },
      ],
    },
    {
      id: "page-10",
      title: "Page 10",
      // LISTEN
      localMedia: `local-media/images/skills/listening/audiobooks/starter/tinkers-island/page-10.avif`,
      r2: `${imageBase}/page-10.avif`,
      imageAlt:
        "Sam stepping on a long snake on the ground while Jenny fishes nearby.",
      mediaPosition: "left",
      prose: [
        {
          text: [
            "Sam and Jenny are ",
            italic("very"),
            " happy for the first year. Every day they work, talk, eat and swim. They like their new home. It is quiet and beautiful.",
          ],
        },
        {
          text: "Then one day something happens. It is early in the morning. Jenny is fishing. Sam is looking for coconuts. He does not see a long, thick snake on the ground. He puts his foot on the snake and it bites him.",
        },
      ],
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-10", [
        // Sentence 1
        {
          segments: [
            { word: "Sam" },
            { word: "and" },
            { word: "Jenny" },
            { word: "are" },
            { word: "very" },
            { word: "happy" },
            { word: "for" },
            { word: "the" },
            { word: "first" },
            { word: "year." },
          ],
          translation: "Sam e Jenny são muito felizes durante o primeiro ano.",
        },
        // Sentence 2
        {
          segments: [
            { word: "Every" },
            { word: "day" },
            { word: "they" },
            { word: "work," },
            { word: "talk," },
            { word: "eat" },
            { word: "and" },
            { word: "swim." },
          ],
          translation: "Todos os dias eles trabalham, conversam, comem e nadam.",
        },
        // Sentence 3
        {
          segments: [
            { word: "They" },
            { word: "like" },
            { word: "their" },
            { word: "new" },
            { word: "home." },
          ],
          translation: "Eles gostam do novo lar.",
        },
        // Sentence 4
        {
          segments: [
            { word: "It" },
            { word: "is" },
            { word: "quiet" },
            { word: "and" },
            { word: "beautiful." },
          ],
          translation: "É tranquilo e bonito.",
        },
        // Sentence 5
        {
          segments: [
            { word: "Then" },
            { word: "one" },
            { word: "day" },
            { word: "something" },
            { word: "happens." },
          ],
          translation: "Então, um dia, algo acontece.",
        },
        // Sentence 6
        {
          segments: [
            { word: "It" },
            { word: "is" },
            { word: "early" },
            { word: "in" },
            { word: "the" },
            { word: "morning." },
          ],
          translation: "É de manhã cedo.",
        },
        // Sentence 7
        {
          segments: [
            { word: "Jenny" },
            { word: "is" },
            { word: "fishing." },
          ],
          translation: "Jenny está pescando.",
        },
        // Sentence 8
        {
          segments: [
            { word: "Sam" },
            { word: "is" },
            { word: "looking" },
            { word: "for" },
            { word: "coconuts." },
          ],
          translation: "Sam está procurando cocos.",
        },
        // Sentence 9
        {
          segments: [
            { word: "He" },
            { word: "does" },
            { word: "not" },
            { word: "see" },
            { word: "a" },
            { word: "long," },
            { word: "thick" },
            { word: "snake" },
            { word: "on" },
            { word: "the" },
            { word: "ground." },
          ],
          translation: "Ele não vê uma cobra comprida e grossa no chão.",
        },
        // Sentence 10
        {
          segments: [
            { word: "He" },
            { word: "puts" },
            { word: "his" },
            { word: "foot" },
            { word: "on" },
            { word: "the" },
            { word: "snake" },
            { word: "and" },
            { word: "it" },
            { word: "bites" },
            { word: "him." },
          ],
          translation: "Ele pisa na cobra e ela o morde.",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "How long are Sam and Jenny happy on the island?",
          options: [
            { option: "They are happy for the first year.", isCorrect: true },
            { option: "They are happy for the first month." },
            { option: "They are happy for ten days." },
          ],
        },
        {
          question: "What is Sam looking for when the snake bites him?",
          options: [
            { option: "He is looking for fish." },
            { option: "He is looking for water." },
            { option: "He is looking for coconuts.", isCorrect: true },
          ],
        },
        {
          question: "What happens to Sam?",
          options: [
            { option: "He falls into the river and cannot swim." },
            {
              option: "He puts his foot on a snake and it bites him.",
              isCorrect: true,
            },
            { option: "He cuts his foot on a big stone." },
          ],
        },
      ],
    },
    {
      id: "page-11",
      title: "Page 11",
      // LISTEN
      localMedia: `local-media/images/skills/listening/audiobooks/starter/tinkers-island/page-11.avif`,
      r2: `${imageBase}/page-11.avif`,
      imageAlt:
        "Jenny sitting beside her father’s bed in the island house, watching over him.",
      mediaPosition: "left",
      prose: [
        {
          text: "Two hours later Jenny finds her father on the ground. He cannot walk. She pulls him along the beach to the house. After that there is nothing she can do. Sam is very, very weak. He cannot eat or drink.",
        },
        {
          text: "Jenny sits next to his bed for three days and nights. Then Sam opens his eyes. “Jenny?” he asks. “Jenny – is that you?”",
        },
      ],
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-11", [
        // Sentence 1
        {
          segments: [
            { word: "Two" },
            { word: "hours" },
            { word: "later" },
            { word: "Jenny" },
            { word: "finds" },
            { word: "her" },
            { word: "father" },
            { word: "on" },
            { word: "the" },
            { word: "ground." },
          ],
          translation: "Duas horas depois, Jenny encontra o pai no chão.",
        },
        // Sentence 2
        {
          segments: [
            { word: "He" },
            { word: "cannot" },
            { word: "walk." },
          ],
          translation: "Ele não consegue andar.",
        },
        // Sentence 3
        {
          segments: [
            { word: "She" },
            { word: "pulls" },
            { word: "him" },
            { word: "along" },
            { word: "the" },
            { word: "beach" },
            { word: "to" },
            { word: "the" },
            { word: "house." },
          ],
          translation: "Ela o arrasta pela praia até a casa.",
        },
        // Sentence 4
        {
          segments: [
            { word: "After" },
            { word: "that" },
            { word: "there" },
            { word: "is" },
            { word: "nothing" },
            { word: "she" },
            { word: "can" },
            { word: "do." },
          ],
          translation: "Depois disso, não há nada que ela possa fazer.",
        },
        // Sentence 5
        {
          segments: [
            { word: "Sam" },
            { word: "is" },
            { word: "very," },
            { word: "very" },
            { word: "weak." },
          ],
          translation: "Sam está muito, muito fraco.",
        },
        // Sentence 6
        {
          segments: [
            { word: "He" },
            { word: "cannot" },
            { word: "eat" },
            { word: "or" },
            { word: "drink." },
          ],
          translation: "Ele não consegue comer nem beber.",
        },
        // Sentence 7
        {
          segments: [
            { word: "Jenny" },
            { word: "sits" },
            { word: "next" },
            { word: "to" },
            { word: "his" },
            { word: "bed" },
            { word: "for" },
            { word: "three" },
            { word: "days" },
            { word: "and" },
            { word: "nights." },
          ],
          translation: "Jenny fica sentada ao lado da cama dele por três dias e três noites.",
        },
        // Sentence 8
        {
          segments: [
            { word: "Then" },
            { word: "Sam" },
            { word: "opens" },
            { word: "his" },
            { word: "eyes." },
          ],
          translation: "Então Sam abre os olhos.",
        },
        // Sentence 9
        {
          segments: [
            { word: "“Jenny?”" },
            { word: "he" },
            { word: "asks." },
          ],
          translation: "“Jenny?”, ele pergunta.",
        },
        // Sentence 10
        {
          segments: [
            { word: "“Jenny" },
            { word: "–" },
            { word: "is" },
            { word: "that" },
            { word: "you?”" },
          ],
          translation: "“Jenny — é você?”",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "How does Jenny get her father back to the house?",
          options: [
            { option: "She carries him on her back to the house." },
            { option: "She asks the captain to help her." },
            {
              option: "She pulls him along the beach to the house.",
              isCorrect: true,
            },
          ],
        },
        {
          question: "How long does Jenny sit next to his bed?",
          options: [
            {
              option: "She sits next to his bed for three days and nights.",
              isCorrect: true,
            },
            { option: "She sits next to his bed for three hours." },
            { option: "She sits next to his bed for ten days and nights." },
          ],
        },
        {
          question: "What does Sam ask when he opens his eyes?",
          options: [
            { option: "He asks, “Where is the ship?”" },
            { option: "He asks, “Jenny – is that you?”", isCorrect: true },
            { option: "He asks, “Are we on the Black Star?”" },
          ],
        },
      ],
    },
    {
      id: "page-12",
      title: "Page 12",
      // LISTEN
      localMedia: `local-media/images/skills/listening/audiobooks/starter/tinkers-island/page-12.avif`,
      r2: `${imageBase}/page-12.avif`,
      imageAlt:
        "Jenny running to the house to tell her father about the ship coming to the island.",
      mediaPosition: "left",
      prose: [
        {
          text: "After ten days Sam is well again, but not very strong. He sleeps a lot and Jenny does all the work. She catches fish, finds coconuts, makes fires and cooks.",
        },
        {
          text: "Then, one morning, she sees something. It is a ship and it is coming to the island. She runs to the house to find her father.",
        },
        { text: "“Dad, Dad!” she says. “Come and look!”" },
      ],
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-12", [
        // Sentence 1
        {
          segments: [
            { word: "After" },
            { word: "ten" },
            { word: "days" },
            { word: "Sam" },
            { word: "is" },
            { word: "well" },
            { word: "again," },
            { word: "but" },
            { word: "not" },
            { word: "very" },
            { word: "strong." },
          ],
          translation: "Depois de dez dias, Sam está bem de novo, mas não está muito forte.",
        },
        // Sentence 2
        {
          segments: [
            { word: "He" },
            { word: "sleeps" },
            { word: "a" },
            { word: "lot" },
            { word: "and" },
            { word: "Jenny" },
            { word: "does" },
            { word: "all" },
            { word: "the" },
            { word: "work." },
          ],
          translation: "Ele dorme muito e Jenny faz todo o trabalho.",
        },
        // Sentence 3
        {
          segments: [
            { word: "She" },
            { word: "catches" },
            { word: "fish," },
            { word: "finds" },
            { word: "coconuts," },
            { word: "makes" },
            { word: "fires" },
            { word: "and" },
            { word: "cooks." },
          ],
          translation: "Ela pega peixes, encontra cocos, acende fogueiras e cozinha.",
        },
        // Sentence 4
        {
          segments: [
            { word: "Then," },
            { word: "one" },
            { word: "morning," },
            { word: "she" },
            { word: "sees" },
            { word: "something." },
          ],
          translation: "Então, uma manhã, ela vê alguma coisa.",
        },
        // Sentence 5
        {
          segments: [
            { word: "It" },
            { word: "is" },
            { word: "a" },
            { word: "ship" },
            { word: "and" },
            { word: "it" },
            { word: "is" },
            { word: "coming" },
            { word: "to" },
            { word: "the" },
            { word: "island." },
          ],
          translation: "É um navio e está vindo para a ilha.",
        },
        // Sentence 6
        {
          segments: [
            { word: "She" },
            { word: "runs" },
            { word: "to" },
            { word: "the" },
            { word: "house" },
            { word: "to" },
            { word: "find" },
            { word: "her" },
            { word: "father." },
          ],
          translation: "Ela corre para a casa para encontrar o pai.",
        },
        // Sentence 7
        {
          segments: [
            { word: "“Dad," },
            { word: "Dad!”" },
            { word: "she" },
            { word: "says." },
          ],
          translation: "“Pai, pai!”, ela diz.",
        },
        // Sentence 8
        {
          segments: [
            { word: "“Come" },
            { word: "and" },
            { word: "look!”" },
          ],
          translation: "“Vem ver!”",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "How does Sam feel after ten days?",
          options: [
            { option: "He is very strong again." },
            {
              option: "He is well again, but not very strong.",
              isCorrect: true,
            },
            { option: "He is worse than before." },
          ],
        },
        {
          question: "What work does Jenny do?",
          options: [
            { option: "She works on the ship with the men." },
            { option: "She builds a new house on the beach." },
            {
              option:
                "She catches fish, finds coconuts, makes fires and cooks.",
              isCorrect: true,
            },
          ],
        },
        {
          question: "What does Jenny see one morning?",
          options: [
            {
              option: "She sees a ship coming to the island.",
              isCorrect: true,
            },
            { option: "She sees a big white bird above the trees." },
            { option: "She sees a boat from the Black Star on the beach." },
          ],
        },
      ],
    },
    {
      id: "page-13",
      title: "Page 13",
      // LISTEN
      localMedia: `local-media/images/skills/listening/audiobooks/starter/tinkers-island/page-13.avif`,
      r2: `${imageBase}/page-13.avif`,
      imageAlt:
        "Sam and Jenny watching from the house as three men lower a boat from the ship.",
      mediaPosition: "left",
      prose: [
        {
          text: [
            "Sam walks to the door of the small house. “Do you think it’s the ",
            italic("Black Star"),
            "?” he asks. “I don’t know,” Jenny answers.",
          ],
        },
        {
          text: "Sam looks at the ship. He can see three men. They are putting a boat in the water.",
        },
        {
          text: "“I don’t like this,” he says. “I don’t like this at all. Come on.” He starts to run and Jenny helps him.",
        },
      ],
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-13", [
        // Sentence 1
        {
          segments: [
            { word: "Sam" },
            { word: "walks" },
            { word: "to" },
            { word: "the" },
            { word: "door" },
            { word: "of" },
            { word: "the" },
            { word: "small" },
            { word: "house." },
          ],
          translation: "Sam caminha até a porta da casinha.",
        },
        // Sentence 2
        {
          segments: [
            { word: "“Do" },
            { word: "you" },
            { word: "think" },
            { word: "it’s" },
            { word: "the" },
            { word: "Black" },
            { word: "Star?”" },
            { word: "he" },
            { word: "asks." },
          ],
          translation: "“Você acha que é o Black Star?”, ele pergunta.",
        },
        // Sentence 3
        {
          segments: [
            { word: "“I" },
            { word: "don’t" },
            { word: "know,”" },
            { word: "Jenny" },
            { word: "answers." },
          ],
          translation: "“Não sei”, responde Jenny.",
        },
        // Sentence 4
        {
          segments: [
            { word: "Sam" },
            { word: "looks" },
            { word: "at" },
            { word: "the" },
            { word: "ship." },
          ],
          translation: "Sam olha para o navio.",
        },
        // Sentence 5
        {
          segments: [
            { word: "He" },
            { word: "can" },
            { word: "see" },
            { word: "three" },
            { word: "men." },
          ],
          translation: "Ele consegue ver três homens.",
        },
        // Sentence 6
        {
          segments: [
            { word: "They" },
            { word: "are" },
            { word: "putting" },
            { word: "a" },
            { word: "boat" },
            { word: "in" },
            { word: "the" },
            { word: "water." },
          ],
          translation: "Eles estão colocando um barco na água.",
        },
        // Sentence 7
        {
          segments: [
            { word: "“I" },
            { word: "don’t" },
            { word: "like" },
            { word: "this,”" },
            { word: "he" },
            { word: "says." },
          ],
          translation: "“Não gosto disso”, ele diz.",
        },
        // Sentence 8
        {
          segments: [
            { word: "“I" },
            { word: "don’t" },
            { word: "like" },
            { word: "this" },
            { word: "at" },
            { word: "all." },
            { word: "Come" },
            { word: "on.”" },
          ],
          translation: "“Não gosto nada disso. Vamos.”",
        },
        // Sentence 9
        {
          segments: [
            { word: "He" },
            { word: "starts" },
            { word: "to" },
            { word: "run" },
            { word: "and" },
            { word: "Jenny" },
            { word: "helps" },
            { word: "him." },
          ],
          translation: "Ele começa a correr e Jenny o ajuda.",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "What ship does Sam think it is?",
          options: [
            { option: "He thinks it is the Black Star.", isCorrect: true },
            { option: "He thinks it is the Red Rose." },
            { option: "He thinks it is a ship from America." },
          ],
        },
        {
          question: "How many men can Sam see?",
          options: [
            { option: "He can see two men." },
            { option: "He can see three men.", isCorrect: true },
            { option: "He can see five men." },
          ],
        },
        {
          question: "What are the men doing?",
          options: [
            { option: "They are fishing near the island." },
            { option: "They are looking for food and water." },
            {
              option: "They are putting a boat in the water.",
              isCorrect: true,
            },
          ],
        },
      ],
    },
    {
      id: "page-14",
      title: "Page 14",
      // LISTEN
      localMedia: `local-media/images/skills/listening/audiobooks/starter/tinkers-island/page-14.avif`,
      r2: `${imageBase}/page-14.avif`,
      imageAlt:
        "Sam and Jenny hiding behind a big tree as a man with a gun turns toward them.",
      mediaPosition: "left",
      prose: [
        {
          text: [
            "Twenty minutes later the three men are on Tinkers Island. Sam and Jenny stand behind a big tree and look at them. “It’s OK, Dad,” says Jenny. “They’re not from the ",
            italic("Black Star"),
            ".” At that moment one of the men turns and says, “Who’s there?” He has got a gun. “P-please don’t k-kill us,” says Jenny. The man looks at her and his mouth opens. “You’re ",
            italic("English"),
            "!!” he says.",
          ],
        },
      ],
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-14", [
        // Sentence 1
        {
          segments: [
            { word: "Twenty" },
            { word: "minutes" },
            { word: "later" },
            { word: "the" },
            { word: "three" },
            { word: "men" },
            { word: "are" },
            { word: "on" },
            { word: "Tinkers" },
            { word: "Island." },
          ],
          translation: "Vinte minutos depois, os três homens estão em Tinkers Island.",
        },
        // Sentence 2
        {
          segments: [
            { word: "Sam" },
            { word: "and" },
            { word: "Jenny" },
            { word: "stand" },
            { word: "behind" },
            { word: "a" },
            { word: "big" },
            { word: "tree" },
            { word: "and" },
            { word: "look" },
            { word: "at" },
            { word: "them." },
          ],
          translation: "Sam e Jenny ficam atrás de uma árvore grande e olham para eles.",
        },
        // Sentence 3
        {
          segments: [
            { word: "“It’s" },
            { word: "OK," },
            { word: "Dad,”" },
            { word: "says" },
            { word: "Jenny." },
          ],
          translation: "“Está tudo bem, pai”, diz Jenny.",
        },
        // Sentence 4
        {
          segments: [
            { word: "“They’re" },
            { word: "not" },
            { word: "from" },
            { word: "the" },
            { word: "Black" },
            { word: "Star.”" },
          ],
          translation: "“Eles não são do Black Star.”",
        },
        // Sentence 5
        {
          segments: [
            { word: "At" },
            { word: "that" },
            { word: "moment" },
            { word: "one" },
            { word: "of" },
            { word: "the" },
            { word: "men" },
            { word: "turns" },
            { word: "and" },
            { word: "says," },
            { word: "“Who’s" },
            { word: "there?”" },
          ],
          translation: "Naquele momento, um dos homens se vira e diz: “Quem está aí?”",
        },
        // Sentence 6
        {
          segments: [
            { word: "He" },
            { word: "has" },
            { word: "got" },
            { word: "a" },
            { word: "gun." },
          ],
          translation: "Ele está com uma arma.",
        },
        // Sentence 7
        {
          segments: [
            { word: "“P-please" },
            { word: "don’t" },
            { word: "k-kill" },
            { word: "us,”" },
            { word: "says" },
            { word: "Jenny." },
          ],
          translation: "“P-por favor, n-não nos matem”, diz Jenny.",
        },
        // Sentence 8
        {
          segments: [
            { word: "The" },
            { word: "man" },
            { word: "looks" },
            { word: "at" },
            { word: "her" },
            { word: "and" },
            { word: "his" },
            { word: "mouth" },
            { word: "opens." },
          ],
          translation: "O homem olha para ela e abre a boca.",
        },
        // Sentence 9
        {
          segments: [
            { word: "“You’re" },
            { word: "English!!”" },
            { word: "he" },
            { word: "says." },
          ],
          translation: "“Você é inglês!!”, ele diz.",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "Where do Sam and Jenny hide?",
          options: [
            { option: "They hide in the small house." },
            { option: "They hide behind a boat on the beach." },
            { option: "They hide behind a big tree.", isCorrect: true },
          ],
        },
        {
          question: "What is the man carrying?",
          options: [
            { option: "He is carrying a gun.", isCorrect: true },
            { option: "He is carrying a bag." },
            { option: "He is carrying a watch." },
          ],
        },
        {
          question: "What does the man say when he sees Jenny?",
          options: [
            { option: "He says, “Don’t be afraid.”" },
            { option: "He says, “You’re English!!”", isCorrect: true },
            { option: "He says, “Where are your parents?”" },
          ],
        },
      ],
    },
    {
      id: "page-15",
      title: "Page 15",
      // LISTEN
      localMedia: `local-media/images/skills/listening/audiobooks/starter/tinkers-island/page-15.avif`,
      r2: `${imageBase}/page-15.avif`,
      imageAlt:
        "Sam and Jenny on the deck of the Red Rose, looking back at Tinkers Island for the last time.",
      mediaPosition: "left",
      prose: [
        {
          text: [
            "That evening one of the men says to the Tinkers, “Our ship, the ",
            italic("Red Rose"),
            ", is going to America. Come with us. You can start a new life there.”",
          ],
        },
        {
          text: [
            "The next day is January 1st, 1800. Sam and Jenny are on the ",
            italic("Red Rose"),
            ". They are happy, but sad, too.",
          ],
        },
        {
          text: "The island is very small now. “Goodbye, Tinkers Island,” they say. “Goodbye. Goodbye.”",
        },
      ],
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-15", [
        // Sentence 1
        {
          segments: [
            { word: "That" },
            { word: "evening" },
            { word: "one" },
            { word: "of" },
            { word: "the" },
            { word: "men" },
            { word: "says" },
            { word: "to" },
            { word: "the" },
            { word: "Tinkers," },
            { word: "“Our" },
            { word: "ship," },
            { word: "the" },
            { word: "Red" },
            { word: "Rose," },
            { word: "is" },
            { word: "going" },
            { word: "to" },
            { word: "America." },
          ],
          translation: "Naquela noite, um dos homens diz aos Tinker: “Nosso navio, o Red Rose, está indo para a América.",
        },
        // Sentence 2
        {
          segments: [
            { word: "Come" },
            { word: "with" },
            { word: "us." },
          ],
          translation: "Venham conosco.",
        },
        // Sentence 3
        {
          segments: [
            { word: "You" },
            { word: "can" },
            { word: "start" },
            { word: "a" },
            { word: "new" },
            { word: "life" },
            { word: "there.”" },
          ],
          translation: "Vocês podem começar uma nova vida lá.”",
        },
        // Sentence 4
        {
          segments: [
            { word: "The" },
            { word: "next" },
            { word: "day" },
            { word: "is" },
            { word: "January" },
            { word: "1st," },
            { word: "1800." },
          ],
          translation: "O dia seguinte é 1º de janeiro de 1800.",
        },
        // Sentence 5
        {
          segments: [
            { word: "Sam" },
            { word: "and" },
            { word: "Jenny" },
            { word: "are" },
            { word: "on" },
            { word: "the" },
            { word: "Red" },
            { word: "Rose." },
          ],
          translation: "Sam e Jenny estão no Red Rose.",
        },
        // Sentence 6
        {
          segments: [
            { word: "They" },
            { word: "are" },
            { word: "happy," },
            { word: "but" },
            { word: "sad," },
            { word: "too." },
          ],
          translation: "Eles estão felizes, mas tristes também.",
        },
        // Sentence 7
        {
          segments: [
            { word: "The" },
            { word: "island" },
            { word: "is" },
            { word: "very" },
            { word: "small" },
            { word: "now." },
          ],
          translation: "A ilha agora é muito pequena.",
        },
        // Sentence 8
        {
          segments: [
            { word: "“Goodbye," },
            { word: "Tinkers" },
            { word: "Island,”" },
            { word: "they" },
            { word: "say." },
            { word: "“Goodbye." },
            { word: "Goodbye.”" },
          ],
          translation: "“Adeus, Tinkers Island”, eles dizem. “Adeus. Adeus.”",
        },
      ]),
      // ANSWER
      questions: [
        {
          question: "Where is the men’s ship, the Red Rose, going?",
          options: [
            { option: "It is going to America.", isCorrect: true },
            { option: "It is going to Australia." },
            { option: "It is going back to England." },
          ],
        },
        {
          question: "What date is it the next day?",
          options: [
            { option: "It is January 1st, 1798." },
            { option: "It is November 1st, 1799." },
            { option: "It is January 1st, 1800.", isCorrect: true },
          ],
        },
        {
          question: "Why are Sam and Jenny happy but sad?",
          options: [
            {
              option:
                "They are happy to go home, but sad to leave the Red Rose.",
            },
            {
              option:
                "They are happy to start a new life, but sad to leave Tinkers Island.",
              isCorrect: true,
            },
            {
              option:
                "They are happy to find food, but sad to leave the beach.",
            },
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
            alt: "Jenny and her father Sam selling fruit and vegetables in Covent Garden market.",
            summary: "Jenny and Sam sell fruit and vegetables in the market.",
          },
          {
            img: `${imageBase}/page-2.avif`,
            alt: "Angry people running down the street after Sam while two policemen hold his arms.",
            summary:
              "People think Sam is a thief, so two policemen take him away.",
          },
          {
            img: `${imageBase}/page-3.avif`,
            alt: "Jenny talking to Peter Stone, with the Black Star waiting on the River Thames.",
            summary:
              "Jenny asks Peter Stone for help and learns thieves go to Australia.",
          },
          {
            img: `${imageBase}/page-4.avif`,
            alt: "Jenny, dressed as a boy, talking to the captain of the Black Star.",
            summary:
              "Jenny dresses as a boy and gets a job helping the ship’s cook.",
          },
          {
            img: `${imageBase}/page-5.avif`,
            alt: "Jenny unlocking the prisoners’ room deep in the bottom of the Black Star.",
            summary:
              "One night Jenny takes the captain’s keys and goes to her father.",
          },
          {
            img: `${imageBase}/page-6.avif`,
            alt: "Jenny and Sam escaping in a small boat under a big moon, the Black Star behind them.",
            summary: "Jenny and Sam escape from the ship in a small boat.",
          },
          {
            img: `${imageBase}/page-7.avif`,
            alt: "Sam standing up in the small boat and pointing to an island on the horizon.",
            summary:
              "After five days they see a bird carrying grass, then an island.",
          },
          {
            img: `${imageBase}/page-8.avif`,
            alt: "Sam and Jenny drinking from a small river on the wooded island.",
            summary:
              "On the island they find a river with clean water and coconuts.",
          },
          {
            img: `${imageBase}/page-9.avif`,
            alt: "Sam and Jenny looking up at their new grass-and-wood house with Sam’s shirt as a flag on the roof.",
            summary:
              "They build a small house, and Sam makes a flag from his shirt.",
          },
          {
            img: `${imageBase}/page-10.avif`,
            alt: "Sam stepping on a long snake on the ground while Jenny fishes nearby.",
            summary: "Sam steps on a snake one morning and it bites him.",
          },
          {
            img: `${imageBase}/page-11.avif`,
            alt: "Jenny sitting beside her father’s bed in the island house, watching over him.",
            summary:
              "Jenny pulls Sam to the house and sits by his bed for three days.",
          },
          {
            img: `${imageBase}/page-12.avif`,
            alt: "Jenny running to the house to tell her father about the ship coming to the island.",
            summary: "Jenny sees a ship coming to the island one morning.",
          },
          {
            img: `${imageBase}/page-13.avif`,
            alt: "Sam and Jenny watching from the house as three men lower a boat from the ship.",
            summary:
              "Sam sees three men from the ship putting a boat in the water.",
          },
          {
            img: `${imageBase}/page-14.avif`,
            alt: "Sam and Jenny hiding behind a big tree as a man with a gun turns toward them.",
            summary: "A man with a gun sees Sam and Jenny behind a big tree.",
          },
          {
            img: `${imageBase}/page-15.avif`,
            alt: "Sam and Jenny on the deck of the Red Rose, looking back at Tinkers Island for the last time.",
            summary:
              "Sam and Jenny leave Tinkers Island on the Red Rose for America.",
          },
        ],
      },
    },
  ] satisfies AudiobookSection[],
} as const;
