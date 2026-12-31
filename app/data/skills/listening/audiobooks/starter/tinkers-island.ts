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
            { text: "London," },
            { text: "November" },
            { text: "1798" },
          ],
          translation: "Londres, novembro de 1798",
        },
        // Sentence 2
        {
          segments: [
            { text: "Jenny" },
            { text: "Tinker" },
            { text: "is" },
            { text: "fourteen." },
          ],
          translation: "Jenny Tinker tem catorze anos.",
        },
        // Sentence 3
        {
          segments: [
            { text: "She" },
            { text: "and" },
            { text: "her" },
            { text: "father," },
            { text: "Sam," },
            { text: "work" },
            { text: "in" },
            { text: "Covent" },
            { text: "Garden" },
            { text: "market." },
          ],
          translation: "Ela e seu pai, Sam, trabalham no mercado de Covent Garden.",
        },
        // Sentence 4
        {
          segments: [
            { text: "They" },
            { text: "sell" },
            { text: "fruit" },
            { text: "and" },
            { text: "vegetables." },
          ],
          translation: "Eles vendem frutas e legumes.",
        },
        // Sentence 5
        {
          segments: [
            { text: "The" },
            { text: "Tinkers" },
            { text: "get" },
            { text: "up" },
            { text: "early" },
            { text: "every" },
            { text: "morning" },
            { text: "and" },
            { text: "work" },
            { text: "very" },
            { text: "hard." },
          ],
          translation: "Os Tinker acordam cedo todas as manhãs e trabalham muito.",
        },
        // Sentence 6
        {
          segments: [
            { text: "One" },
            { text: "day" },
            { text: "after" },
            { text: "work" },
            { text: "Jenny" },
            { text: "sees" },
            { text: "a" },
            { text: "man." },
          ],
          translation: "Um dia, depois do trabalho, Jenny vê um homem.",
        },
        // Sentence 7
        {
          segments: [
            { text: "He" },
            { text: "is" },
            { text: "running" },
            { text: "and" },
            { text: "he" },
            { text: "has" },
            { text: "got" },
            { text: "a" },
            { text: "watch" },
            { text: "in" },
            { text: "his" },
            { text: "hand." },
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
            { text: "“Here" },
            { text: "–" },
            { text: "take" },
            { text: "this,”" },
            { text: "he" },
            { text: "says," },
            { text: "and" },
            { text: "gives" },
            { text: "Sam" },
            { text: "the" },
            { text: "watch." },
          ],
          translation: "“Aqui — pega isto”, ele diz, e entrega o relógio a Sam.",
        },
        // Sentence 2
        {
          segments: [
            { text: "Five" },
            { text: "seconds" },
            { text: "later" },
            { text: "a" },
            { text: "lot" },
            { text: "of" },
            { text: "angry" },
            { text: "people" },
            { text: "run" },
            { text: "down" },
            { text: "the" },
            { text: "street" },
            { text: "after" },
            { text: "Sam." },
          ],
          translation: "Cinco segundos depois, um monte de gente furiosa corre pela rua atrás de Sam.",
        },
        // Sentence 3
        {
          segments: [
            { text: "“There’s" },
            { text: "the" },
            { text: "thief!" },
            { text: "He’s" },
            { text: "got" },
            { text: "my" },
            { text: "watch" },
            { text: "–" },
            { text: "stop" },
            { text: "him!”" },
            { text: "says" },
            { text: "an" },
            { text: "old" },
            { text: "man." },
          ],
          translation: "“Ali está o ladrão! Ele está com o meu relógio — peguem-no!” diz um velho.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“You’re" },
            { text: "coming" },
            { text: "with" },
            { text: "us,”" },
            { text: "two" },
            { text: "policemen" },
            { text: "say" },
            { text: "to" },
            { text: "Sam." },
          ],
          translation: "“Vocês vêm conosco”, dizem dois policiais a Sam.",
        },
        // Sentence 5
        {
          segments: [
            { text: "They" },
            { text: "do" },
            { text: "not" },
            { text: "listen" },
            { text: "to" },
            { text: "Jenny’s" },
            { text: "story." },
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
            { text: "Jenny" },
            { text: "does" },
            { text: "not" },
            { text: "have" },
            { text: "a" },
            { text: "mother" },
            { text: "or" },
            { text: "any" },
            { text: "brothers" },
            { text: "and" },
            { text: "sisters." },
          ],
          translation: "Jenny não tem mãe nem irmãos.",
        },
        // Sentence 2
        {
          segments: [
            { text: "Who" },
            { text: "can" },
            { text: "she" },
            { text: "talk" },
            { text: "to?" },
          ],
          translation: "Com quem ela pode falar?",
        },
        // Sentence 3
        {
          segments: [
            { text: "She" },
            { text: "goes" },
            { text: "to" },
            { text: "Peter" },
            { text: "Stone’s" },
            { text: "house." },
          ],
          translation: "Ela vai até a casa de Peter Stone.",
        },
        // Sentence 4
        {
          segments: [
            { text: "Peter" },
            { text: "works" },
            { text: "in" },
            { text: "the" },
            { text: "market." },
          ],
          translation: "Peter trabalha no mercado.",
        },
        // Sentence 5
        {
          segments: [
            { text: "“What’s" },
            { text: "going" },
            { text: "to" },
            { text: "happen?”" },
            { text: "asks" },
            { text: "Jenny." },
          ],
          translation: "“O que vai acontecer?”, pergunta Jenny.",
        },
        // Sentence 6
        {
          segments: [
            { text: "Peter" },
            { text: "looks" },
            { text: "sad." },
          ],
          translation: "Peter parece triste.",
        },
        // Sentence 7
        {
          segments: [
            { text: "“They" },
            { text: "send" },
            { text: "thieves" },
            { text: "to" },
            { text: "Australia,”" },
            { text: "he" },
            { text: "says." },
          ],
          translation: "“Mandam os ladrões para a Austrália”, ele diz.",
        },
        // Sentence 8
        {
          segments: [
            { text: "Peter" },
            { text: "is" },
            { text: "right." },
          ],
          translation: "Peter tem razão.",
        },
        // Sentence 9
        {
          segments: [
            { text: "A" },
            { text: "week" },
            { text: "later" },
            { text: "Jenny" },
            { text: "watches" },
            { text: "a" },
            { text: "big" },
            { text: "ship" },
            { text: "–" },
            { text: "the" },
            { text: "Black" },
            { text: "Star" },
            { text: "–" },
            { text: "on" },
            { text: "the" },
            { text: "River" },
            { text: "Thames." },
          ],
          translation: "Uma semana depois, Jenny observa um grande navio — o Black Star — no rio Tâmisa.",
        },
        // Sentence 10
        {
          segments: [
            { text: "One" },
            { text: "of" },
            { text: "the" },
            { text: "men" },
            { text: "on" },
            { text: "it" },
            { text: "is" },
            { text: "her" },
            { text: "father." },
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
            { text: "“How" },
            { text: "can" },
            { text: "I" },
            { text: "help" },
            { text: "him?”" },
            { text: "thinks" },
            { text: "Jenny." },
          ],
          translation: "“Como posso ajudá-lo?”, pensa Jenny.",
        },
        // Sentence 2
        {
          segments: [
            { text: "Then" },
            { text: "she" },
            { text: "sees" },
            { text: "a" },
            { text: "pair" },
            { text: "of" },
            { text: "trousers" },
            { text: "and" },
            { text: "a" },
            { text: "shirt" },
            { text: "on" },
            { text: "a" },
            { text: "line" },
            { text: "above" },
            { text: "the" },
            { text: "street." },
          ],
          translation: "Então ela vê um par de calças e uma camisa num varal sobre a rua.",
        },
        // Sentence 3
        {
          segments: [
            { text: "“Yes,”" },
            { text: "she" },
            { text: "says." },
          ],
          translation: "“Sim”, ela diz.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“That’s" },
            { text: "it!”" },
          ],
          translation: "“É isso!”",
        },
        // Sentence 5
        {
          segments: [
            { text: "Five" },
            { text: "minutes" },
            { text: "later" },
            { text: "she" },
            { text: "talks" },
            { text: "to" },
            { text: "the" },
            { text: "ship’s" },
            { text: "captain." },
          ],
          translation: "Cinco minutos depois, ela fala com o capitão do navio.",
        },
        // Sentence 6
        {
          segments: [
            { text: "“I" },
            { text: "want" },
            { text: "a" },
            { text: "job,”" },
            { text: "she" },
            { text: "says." },
          ],
          translation: "“Eu quero um emprego”, ela diz.",
        },
        // Sentence 7
        {
          segments: [
            { text: "“My" },
            { text: "name’s" },
            { text: "Ned" },
            { text: "Bell.”" },
          ],
          translation: "“Meu nome é Ned Bell.”",
        },
        // Sentence 8
        {
          segments: [
            { text: "“Well" },
            { text: "..." },
            { text: "why" },
            { text: "not,”" },
            { text: "says" },
            { text: "the" },
            { text: "captain." },
          ],
          translation: "“Bem... por que não?”, diz o capitão.",
        },
        // Sentence 9
        {
          segments: [
            { text: "“OK," },
            { text: "Ned" },
            { text: "–" },
            { text: "you" },
            { text: "can" },
            { text: "help" },
            { text: "the" },
            { text: "cook.”" },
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
            { text: "For" },
            { text: "six" },
            { text: "weeks" },
            { text: "Jenny" },
            { text: "works" },
            { text: "very" },
            { text: "hard" },
            { text: "on" },
            { text: "the" },
            { text: "Black" },
            { text: "Star." },
          ],
          translation: "Durante seis semanas, Jenny trabalha muito no Black Star.",
        },
        // Sentence 2
        {
          segments: [
            { text: "Then" },
            { text: "one" },
            { text: "night" },
            { text: "she" },
            { text: "goes" },
            { text: "to" },
            { text: "the" },
            { text: "captain’s" },
            { text: "room." },
          ],
          translation: "Então, certa noite, ela vai ao quarto do capitão.",
        },
        // Sentence 3
        {
          segments: [
            { text: "Usually" },
            { text: "his" },
            { text: "keys" },
            { text: "are" },
            { text: "next" },
            { text: "to" },
            { text: "the" },
            { text: "bed." },
          ],
          translation: "Normalmente, as chaves dele ficam ao lado da cama.",
        },
        // Sentence 4
        {
          segments: [
            { text: "Tonight" },
            { text: "they" },
            { text: "are" },
            { text: "on" },
            { text: "the" },
            { text: "table." },
          ],
          translation: "Esta noite, estão sobre a mesa.",
        },
        // Sentence 5
        {
          segments: [
            { text: "Jenny" },
            { text: "takes" },
            { text: "them" },
            { text: "and" },
            { text: "goes" },
            { text: "down" },
            { text: "to" },
            { text: "the" },
            { text: "bottom" },
            { text: "of" },
            { text: "the" },
            { text: "ship." },
          ],
          translation: "Jenny as pega e desce até o fundo do navio.",
        },
        // Sentence 6
        {
          segments: [
            { text: "There" },
            { text: "she" },
            { text: "finds" },
            { text: "her" },
            { text: "father." },
          ],
          translation: "Lá ela encontra seu pai.",
        },
        // Sentence 7
        {
          segments: [
            { text: "“Jenny!”" },
            { text: "he" },
            { text: "says." },
          ],
          translation: "“Jenny!”, ele diz.",
        },
        // Sentence 8
        {
          segments: [
            { text: "“But" },
            { text: "how" },
            { text: "...?”" },
          ],
          translation: "“Mas como...?”",
        },
        // Sentence 9
        {
          segments: [
            { text: "“Ssshh" },
            { text: "–" },
            { text: "don’t" },
            { text: "ask" },
            { text: "questions,”" },
            { text: "says" },
            { text: "Jenny." },
          ],
          translation: "“Xii — não faça perguntas”, diz Jenny.",
        },
        // Sentence 10
        {
          segments: [
            { text: "“Come" },
            { text: "with" },
            { text: "me.”" },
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
            { text: "Fifteen" },
            { text: "minutes" },
            { text: "later" },
            { text: "the" },
            { text: "Tinkers" },
            { text: "are" },
            { text: "in" },
            { text: "a" },
            { text: "small" },
            { text: "boat." },
          ],
          translation: "Quinze minutos depois, os Tinker estão num barco pequeno.",
        },
        // Sentence 2
        {
          segments: [
            { text: "The" },
            { text: "Black" },
            { text: "Star" },
            { text: "is" },
            { text: "behind" },
            { text: "them." },
          ],
          translation: "O Black Star está atrás deles.",
        },
        // Sentence 3
        {
          segments: [
            { text: "They" },
            { text: "can" },
            { text: "hear" },
            { text: "nothing" },
            { text: "but" },
            { text: "the" },
            { text: "sea" },
            { text: "and" },
            { text: "the" },
            { text: "wind." },
          ],
          translation: "Eles não conseguem ouvir nada além do mar e do vento.",
        },
        // Sentence 4
        {
          segments: [
            { text: "It" },
            { text: "is" },
            { text: "a" },
            { text: "beautiful" },
            { text: "night" },
            { text: "and" },
            { text: "there" },
            { text: "is" },
            { text: "a" },
            { text: "big" },
            { text: "moon." },
          ],
          translation: "É uma noite linda e há uma lua enorme.",
        },
        // Sentence 5
        {
          segments: [
            { text: "It" },
            { text: "shines" },
            { text: "on" },
            { text: "Sam" },
            { text: "Tinker’s" },
            { text: "thin," },
            { text: "tired" },
            { text: "face." },
          ],
          translation: "Ela brilha no rosto magro e cansado de Sam Tinker.",
        },
        // Sentence 6
        {
          segments: [
            { text: "Jenny" },
            { text: "looks" },
            { text: "at" },
            { text: "her" },
            { text: "father." },
          ],
          translation: "Jenny olha para o pai.",
        },
        // Sentence 7
        {
          segments: [
            { text: "“Oh," },
            { text: "Dad,”" },
            { text: "she" },
            { text: "says." },
          ],
          translation: "“Ah, pai”, ela diz.",
        },
        // Sentence 8
        {
          segments: [
            { text: "“You’re" },
            { text: "free!”" },
          ],
          translation: "“Você está livre!”",
        },
        // Sentence 9
        {
          segments: [
            { text: "Then" },
            { text: "she" },
            { text: "tells" },
            { text: "him" },
            { text: "her" },
            { text: "story." },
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
            { text: "After" },
            { text: "three" },
            { text: "days" },
            { text: "Sam" },
            { text: "and" },
            { text: "Jenny" },
            { text: "are" },
            { text: "very" },
            { text: "hungry" },
            { text: "and" },
            { text: "thirsty." },
          ],
          translation: "Depois de três dias, Sam e Jenny estão com muita fome e muita sede.",
        },
        // Sentence 2
        {
          segments: [
            { text: "Then," },
            { text: "after" },
            { text: "five" },
            { text: "days" },
            { text: "Jenny" },
            { text: "sees" },
            { text: "a" },
            { text: "big" },
            { text: "white" },
            { text: "bird." },
          ],
          translation: "Então, depois de cinco dias, Jenny vê um grande pássaro branco.",
        },
        // Sentence 3
        {
          segments: [
            { text: "It" },
            { text: "is" },
            { text: "carrying" },
            { text: "some" },
            { text: "grass." },
          ],
          translation: "Ele está carregando um pouco de capim.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“Look" },
            { text: "Dad,”" },
            { text: "she" },
            { text: "says." },
          ],
          translation: "“Olha, pai”, ela diz.",
        },
        // Sentence 5
        {
          segments: [
            { text: "“Do" },
            { text: "you" },
            { text: "think" },
            { text: "there’s" },
            { text: "an" },
            { text: "island" },
            { text: "near" },
            { text: "here?”" },
          ],
          translation: "“Você acha que tem uma ilha perto daqui?”",
        },
        // Sentence 6
        {
          segments: [
            { text: "Sam" },
            { text: "Tinker" },
            { text: "stands" },
            { text: "up" },
            { text: "in" },
            { text: "the" },
            { text: "small" },
            { text: "boat." },
          ],
          translation: "Sam Tinker se levanta no barco pequeno.",
        },
        // Sentence 7
        {
          segments: [
            { text: "He" },
            { text: "puts" },
            { text: "one" },
            { text: "hand" },
            { text: "across" },
            { text: "his" },
            { text: "eyes." },
          ],
          translation: "Ele cobre os olhos com uma das mãos.",
        },
        // Sentence 8
        {
          segments: [
            { text: "“Yes," },
            { text: "Jenny," },
            { text: "you’re" },
            { text: "right!" },
            { text: "I" },
            { text: "can" },
            { text: "see" },
            { text: "it." },
            { text: "There" },
            { text: "is" },
            { text: "an" },
            { text: "island!”" },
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
            { text: "The" },
            { text: "island" },
            { text: "is" },
            { text: "big" },
            { text: "and" },
            { text: "has" },
            { text: "lots" },
            { text: "of" },
            { text: "tall," },
            { text: "thick" },
            { text: "trees." },
          ],
          translation: "A ilha é grande e tem muitas árvores altas e grossas.",
        },
        // Sentence 2
        {
          segments: [
            { text: "First" },
            { text: "Sam" },
            { text: "and" },
            { text: "Jenny" },
            { text: "look" },
            { text: "for" },
            { text: "food" },
            { text: "and" },
            { text: "water." },
          ],
          translation: "Primeiro, Sam e Jenny procuram comida e água.",
        },
        // Sentence 3
        {
          segments: [
            { text: "They" },
            { text: "find" },
            { text: "a" },
            { text: "small" },
            { text: "river." },
          ],
          translation: "Eles encontram um rio pequeno.",
        },
        // Sentence 4
        {
          segments: [
            { text: "The" },
            { text: "water" },
            { text: "is" },
            { text: "cold" },
            { text: "and" },
            { text: "clean." },
          ],
          translation: "A água é fria e limpa.",
        },
        // Sentence 5
        {
          segments: [
            { text: "They" },
            { text: "drink" },
            { text: "and" },
            { text: "drink" },
            { text: "and" },
            { text: "drink." },
          ],
          translation: "Eles bebem, bebem e bebem.",
        },
        // Sentence 6
        {
          segments: [
            { text: "There" },
            { text: "are" },
            { text: "coconuts" },
            { text: "on" },
            { text: "the" },
            { text: "island," },
            { text: "too." },
          ],
          translation: "Também há cocos na ilha.",
        },
        // Sentence 7
        {
          segments: [
            { text: "The" },
            { text: "Tinkers" },
            { text: "know" },
            { text: "coconuts" },
            { text: "from" },
            { text: "Covent" },
            { text: "Garden" },
            { text: "market." },
          ],
          translation: "Os Tinker conhecem cocos do mercado de Covent Garden.",
        },
        // Sentence 8
        {
          segments: [
            { text: "Sam" },
            { text: "opens" },
            { text: "two" },
            { text: "of" },
            { text: "them" },
            { text: "and" },
            { text: "gives" },
            { text: "the" },
            { text: "first" },
            { text: "one" },
            { text: "to" },
            { text: "Jenny." },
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
            { text: "That" },
            { text: "night" },
            { text: "Sam" },
            { text: "and" },
            { text: "Jenny" },
            { text: "sleep" },
            { text: "on" },
            { text: "the" },
            { text: "beach." },
          ],
          translation: "Naquela noite, Sam e Jenny dormem na praia.",
        },
        // Sentence 2
        {
          segments: [
            { text: "They" },
            { text: "are" },
            { text: "very" },
            { text: "tired." },
          ],
          translation: "Eles estão muito cansados.",
        },
        // Sentence 3
        {
          segments: [
            { text: "In" },
            { text: "the" },
            { text: "morning" },
            { text: "they" },
            { text: "start" },
            { text: "to" },
            { text: "make" },
            { text: "a" },
            { text: "small" },
            { text: "house" },
            { text: "with" },
            { text: "grass" },
            { text: "and" },
            { text: "wood." },
          ],
          translation: "De manhã, eles começam a fazer uma casinha com capim e madeira.",
        },
        // Sentence 4
        {
          segments: [
            { text: "They" },
            { text: "work" },
            { text: "very" },
            { text: "hard." },
          ],
          translation: "Eles trabalham muito.",
        },
        // Sentence 5
        {
          segments: [
            { text: "After" },
            { text: "four" },
            { text: "days" },
            { text: "they" },
            { text: "finish." },
          ],
          translation: "Depois de quatro dias, eles terminam.",
        },
        // Sentence 6
        {
          segments: [
            { text: "Then" },
            { text: "Sam" },
            { text: "makes" },
            { text: "a" },
            { text: "flag" },
            { text: "with" },
            { text: "his" },
            { text: "shirt" },
            { text: "and" },
            { text: "puts" },
            { text: "it" },
            { text: "on" },
            { text: "the" },
            { text: "roof." },
          ],
          translation: "Então Sam faz uma bandeira com sua camisa e a coloca no telhado.",
        },
        // Sentence 7
        {
          segments: [
            { text: "He" },
            { text: "and" },
            { text: "Jenny" },
            { text: "look" },
            { text: "up" },
            { text: "at" },
            { text: "the" },
            { text: "flag." },
          ],
          translation: "Ele e Jenny olham para a bandeira.",
        },
        // Sentence 8
        {
          segments: [
            { text: "“This" },
            { text: "is" },
            { text: "‘Tinkers" },
            { text: "Island’" },
            { text: "now,”" },
            { text: "Sam" },
            { text: "says." },
          ],
          translation: "“Agora esta é a ‘Tinkers Island’”, diz Sam.",
        },
        // Sentence 9
        {
          segments: [
            { text: "“It’s" },
            { text: "our" },
            { text: "new" },
            { text: "home" },
            { text: "and" },
            { text: "we’re" },
            { text: "going" },
            { text: "to" },
            { text: "be" },
            { text: "happy" },
            { text: "here.”" },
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
            { text: "Sam" },
            { text: "and" },
            { text: "Jenny" },
            { text: "are" },
            { text: "very" },
            { text: "happy" },
            { text: "for" },
            { text: "the" },
            { text: "first" },
            { text: "year." },
          ],
          translation: "Sam e Jenny são muito felizes durante o primeiro ano.",
        },
        // Sentence 2
        {
          segments: [
            { text: "Every" },
            { text: "day" },
            { text: "they" },
            { text: "work," },
            { text: "talk," },
            { text: "eat" },
            { text: "and" },
            { text: "swim." },
          ],
          translation: "Todos os dias eles trabalham, conversam, comem e nadam.",
        },
        // Sentence 3
        {
          segments: [
            { text: "They" },
            { text: "like" },
            { text: "their" },
            { text: "new" },
            { text: "home." },
          ],
          translation: "Eles gostam do novo lar.",
        },
        // Sentence 4
        {
          segments: [
            { text: "It" },
            { text: "is" },
            { text: "quiet" },
            { text: "and" },
            { text: "beautiful." },
          ],
          translation: "É tranquilo e bonito.",
        },
        // Sentence 5
        {
          segments: [
            { text: "Then" },
            { text: "one" },
            { text: "day" },
            { text: "something" },
            { text: "happens." },
          ],
          translation: "Então, um dia, algo acontece.",
        },
        // Sentence 6
        {
          segments: [
            { text: "It" },
            { text: "is" },
            { text: "early" },
            { text: "in" },
            { text: "the" },
            { text: "morning." },
          ],
          translation: "É de manhã cedo.",
        },
        // Sentence 7
        {
          segments: [
            { text: "Jenny" },
            { text: "is" },
            { text: "fishing." },
          ],
          translation: "Jenny está pescando.",
        },
        // Sentence 8
        {
          segments: [
            { text: "Sam" },
            { text: "is" },
            { text: "looking" },
            { text: "for" },
            { text: "coconuts." },
          ],
          translation: "Sam está procurando cocos.",
        },
        // Sentence 9
        {
          segments: [
            { text: "He" },
            { text: "does" },
            { text: "not" },
            { text: "see" },
            { text: "a" },
            { text: "long," },
            { text: "thick" },
            { text: "snake" },
            { text: "on" },
            { text: "the" },
            { text: "ground." },
          ],
          translation: "Ele não vê uma cobra comprida e grossa no chão.",
        },
        // Sentence 10
        {
          segments: [
            { text: "He" },
            { text: "puts" },
            { text: "his" },
            { text: "foot" },
            { text: "on" },
            { text: "the" },
            { text: "snake" },
            { text: "and" },
            { text: "it" },
            { text: "bites" },
            { text: "him." },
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
            { text: "Two" },
            { text: "hours" },
            { text: "later" },
            { text: "Jenny" },
            { text: "finds" },
            { text: "her" },
            { text: "father" },
            { text: "on" },
            { text: "the" },
            { text: "ground." },
          ],
          translation: "Duas horas depois, Jenny encontra o pai no chão.",
        },
        // Sentence 2
        {
          segments: [
            { text: "He" },
            { text: "cannot" },
            { text: "walk." },
          ],
          translation: "Ele não consegue andar.",
        },
        // Sentence 3
        {
          segments: [
            { text: "She" },
            { text: "pulls" },
            { text: "him" },
            { text: "along" },
            { text: "the" },
            { text: "beach" },
            { text: "to" },
            { text: "the" },
            { text: "house." },
          ],
          translation: "Ela o arrasta pela praia até a casa.",
        },
        // Sentence 4
        {
          segments: [
            { text: "After" },
            { text: "that" },
            { text: "there" },
            { text: "is" },
            { text: "nothing" },
            { text: "she" },
            { text: "can" },
            { text: "do." },
          ],
          translation: "Depois disso, não há nada que ela possa fazer.",
        },
        // Sentence 5
        {
          segments: [
            { text: "Sam" },
            { text: "is" },
            { text: "very," },
            { text: "very" },
            { text: "weak." },
          ],
          translation: "Sam está muito, muito fraco.",
        },
        // Sentence 6
        {
          segments: [
            { text: "He" },
            { text: "cannot" },
            { text: "eat" },
            { text: "or" },
            { text: "drink." },
          ],
          translation: "Ele não consegue comer nem beber.",
        },
        // Sentence 7
        {
          segments: [
            { text: "Jenny" },
            { text: "sits" },
            { text: "next" },
            { text: "to" },
            { text: "his" },
            { text: "bed" },
            { text: "for" },
            { text: "three" },
            { text: "days" },
            { text: "and" },
            { text: "nights." },
          ],
          translation: "Jenny fica sentada ao lado da cama dele por três dias e três noites.",
        },
        // Sentence 8
        {
          segments: [
            { text: "Then" },
            { text: "Sam" },
            { text: "opens" },
            { text: "his" },
            { text: "eyes." },
          ],
          translation: "Então Sam abre os olhos.",
        },
        // Sentence 9
        {
          segments: [
            { text: "“Jenny?”" },
            { text: "he" },
            { text: "asks." },
          ],
          translation: "“Jenny?”, ele pergunta.",
        },
        // Sentence 10
        {
          segments: [
            { text: "“Jenny" },
            { text: "–" },
            { text: "is" },
            { text: "that" },
            { text: "you?”" },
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
            { text: "After" },
            { text: "ten" },
            { text: "days" },
            { text: "Sam" },
            { text: "is" },
            { text: "well" },
            { text: "again," },
            { text: "but" },
            { text: "not" },
            { text: "very" },
            { text: "strong." },
          ],
          translation: "Depois de dez dias, Sam está bem de novo, mas não está muito forte.",
        },
        // Sentence 2
        {
          segments: [
            { text: "He" },
            { text: "sleeps" },
            { text: "a" },
            { text: "lot" },
            { text: "and" },
            { text: "Jenny" },
            { text: "does" },
            { text: "all" },
            { text: "the" },
            { text: "work." },
          ],
          translation: "Ele dorme muito e Jenny faz todo o trabalho.",
        },
        // Sentence 3
        {
          segments: [
            { text: "She" },
            { text: "catches" },
            { text: "fish," },
            { text: "finds" },
            { text: "coconuts," },
            { text: "makes" },
            { text: "fires" },
            { text: "and" },
            { text: "cooks." },
          ],
          translation: "Ela pega peixes, encontra cocos, acende fogueiras e cozinha.",
        },
        // Sentence 4
        {
          segments: [
            { text: "Then," },
            { text: "one" },
            { text: "morning," },
            { text: "she" },
            { text: "sees" },
            { text: "something." },
          ],
          translation: "Então, uma manhã, ela vê alguma coisa.",
        },
        // Sentence 5
        {
          segments: [
            { text: "It" },
            { text: "is" },
            { text: "a" },
            { text: "ship" },
            { text: "and" },
            { text: "it" },
            { text: "is" },
            { text: "coming" },
            { text: "to" },
            { text: "the" },
            { text: "island." },
          ],
          translation: "É um navio e está vindo para a ilha.",
        },
        // Sentence 6
        {
          segments: [
            { text: "She" },
            { text: "runs" },
            { text: "to" },
            { text: "the" },
            { text: "house" },
            { text: "to" },
            { text: "find" },
            { text: "her" },
            { text: "father." },
          ],
          translation: "Ela corre para a casa para encontrar o pai.",
        },
        // Sentence 7
        {
          segments: [
            { text: "“Dad," },
            { text: "Dad!”" },
            { text: "she" },
            { text: "says." },
          ],
          translation: "“Pai, pai!”, ela diz.",
        },
        // Sentence 8
        {
          segments: [
            { text: "“Come" },
            { text: "and" },
            { text: "look!”" },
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
            { text: "Sam" },
            { text: "walks" },
            { text: "to" },
            { text: "the" },
            { text: "door" },
            { text: "of" },
            { text: "the" },
            { text: "small" },
            { text: "house." },
          ],
          translation: "Sam caminha até a porta da casinha.",
        },
        // Sentence 2
        {
          segments: [
            { text: "“Do" },
            { text: "you" },
            { text: "think" },
            { text: "it’s" },
            { text: "the" },
            { text: "Black" },
            { text: "Star?”" },
            { text: "he" },
            { text: "asks." },
          ],
          translation: "“Você acha que é o Black Star?”, ele pergunta.",
        },
        // Sentence 3
        {
          segments: [
            { text: "“I" },
            { text: "don’t" },
            { text: "know,”" },
            { text: "Jenny" },
            { text: "answers." },
          ],
          translation: "“Não sei”, responde Jenny.",
        },
        // Sentence 4
        {
          segments: [
            { text: "Sam" },
            { text: "looks" },
            { text: "at" },
            { text: "the" },
            { text: "ship." },
          ],
          translation: "Sam olha para o navio.",
        },
        // Sentence 5
        {
          segments: [
            { text: "He" },
            { text: "can" },
            { text: "see" },
            { text: "three" },
            { text: "men." },
          ],
          translation: "Ele consegue ver três homens.",
        },
        // Sentence 6
        {
          segments: [
            { text: "They" },
            { text: "are" },
            { text: "putting" },
            { text: "a" },
            { text: "boat" },
            { text: "in" },
            { text: "the" },
            { text: "water." },
          ],
          translation: "Eles estão colocando um barco na água.",
        },
        // Sentence 7
        {
          segments: [
            { text: "“I" },
            { text: "don’t" },
            { text: "like" },
            { text: "this,”" },
            { text: "he" },
            { text: "says." },
          ],
          translation: "“Não gosto disso”, ele diz.",
        },
        // Sentence 8
        {
          segments: [
            { text: "“I" },
            { text: "don’t" },
            { text: "like" },
            { text: "this" },
            { text: "at" },
            { text: "all." },
            { text: "Come" },
            { text: "on.”" },
          ],
          translation: "“Não gosto nada disso. Vamos.”",
        },
        // Sentence 9
        {
          segments: [
            { text: "He" },
            { text: "starts" },
            { text: "to" },
            { text: "run" },
            { text: "and" },
            { text: "Jenny" },
            { text: "helps" },
            { text: "him." },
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
            { text: "Twenty" },
            { text: "minutes" },
            { text: "later" },
            { text: "the" },
            { text: "three" },
            { text: "men" },
            { text: "are" },
            { text: "on" },
            { text: "Tinkers" },
            { text: "Island." },
          ],
          translation: "Vinte minutos depois, os três homens estão em Tinkers Island.",
        },
        // Sentence 2
        {
          segments: [
            { text: "Sam" },
            { text: "and" },
            { text: "Jenny" },
            { text: "stand" },
            { text: "behind" },
            { text: "a" },
            { text: "big" },
            { text: "tree" },
            { text: "and" },
            { text: "look" },
            { text: "at" },
            { text: "them." },
          ],
          translation: "Sam e Jenny ficam atrás de uma árvore grande e olham para eles.",
        },
        // Sentence 3
        {
          segments: [
            { text: "“It’s" },
            { text: "OK," },
            { text: "Dad,”" },
            { text: "says" },
            { text: "Jenny." },
          ],
          translation: "“Está tudo bem, pai”, diz Jenny.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“They’re" },
            { text: "not" },
            { text: "from" },
            { text: "the" },
            { text: "Black" },
            { text: "Star.”" },
          ],
          translation: "“Eles não são do Black Star.”",
        },
        // Sentence 5
        {
          segments: [
            { text: "At" },
            { text: "that" },
            { text: "moment" },
            { text: "one" },
            { text: "of" },
            { text: "the" },
            { text: "men" },
            { text: "turns" },
            { text: "and" },
            { text: "says," },
            { text: "“Who’s" },
            { text: "there?”" },
          ],
          translation: "Naquele momento, um dos homens se vira e diz: “Quem está aí?”",
        },
        // Sentence 6
        {
          segments: [
            { text: "He" },
            { text: "has" },
            { text: "got" },
            { text: "a" },
            { text: "gun." },
          ],
          translation: "Ele está com uma arma.",
        },
        // Sentence 7
        {
          segments: [
            { text: "“P-please" },
            { text: "don’t" },
            { text: "k-kill" },
            { text: "us,”" },
            { text: "says" },
            { text: "Jenny." },
          ],
          translation: "“P-por favor, n-não nos matem”, diz Jenny.",
        },
        // Sentence 8
        {
          segments: [
            { text: "The" },
            { text: "man" },
            { text: "looks" },
            { text: "at" },
            { text: "her" },
            { text: "and" },
            { text: "his" },
            { text: "mouth" },
            { text: "opens." },
          ],
          translation: "O homem olha para ela e abre a boca.",
        },
        // Sentence 9
        {
          segments: [
            { text: "“You’re" },
            { text: "English!!”" },
            { text: "he" },
            { text: "says." },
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
            { text: "That" },
            { text: "evening" },
            { text: "one" },
            { text: "of" },
            { text: "the" },
            { text: "men" },
            { text: "says" },
            { text: "to" },
            { text: "the" },
            { text: "Tinkers," },
            { text: "“Our" },
            { text: "ship," },
            { text: "the" },
            { text: "Red" },
            { text: "Rose," },
            { text: "is" },
            { text: "going" },
            { text: "to" },
            { text: "America." },
          ],
          translation: "Naquela noite, um dos homens diz aos Tinker: “Nosso navio, o Red Rose, está indo para a América.",
        },
        // Sentence 2
        {
          segments: [
            { text: "Come" },
            { text: "with" },
            { text: "us." },
          ],
          translation: "Venham conosco.",
        },
        // Sentence 3
        {
          segments: [
            { text: "You" },
            { text: "can" },
            { text: "start" },
            { text: "a" },
            { text: "new" },
            { text: "life" },
            { text: "there.”" },
          ],
          translation: "Vocês podem começar uma nova vida lá.”",
        },
        // Sentence 4
        {
          segments: [
            { text: "The" },
            { text: "next" },
            { text: "day" },
            { text: "is" },
            { text: "January" },
            { text: "1st," },
            { text: "1800." },
          ],
          translation: "O dia seguinte é 1º de janeiro de 1800.",
        },
        // Sentence 5
        {
          segments: [
            { text: "Sam" },
            { text: "and" },
            { text: "Jenny" },
            { text: "are" },
            { text: "on" },
            { text: "the" },
            { text: "Red" },
            { text: "Rose." },
          ],
          translation: "Sam e Jenny estão no Red Rose.",
        },
        // Sentence 6
        {
          segments: [
            { text: "They" },
            { text: "are" },
            { text: "happy," },
            { text: "but" },
            { text: "sad," },
            { text: "too." },
          ],
          translation: "Eles estão felizes, mas tristes também.",
        },
        // Sentence 7
        {
          segments: [
            { text: "The" },
            { text: "island" },
            { text: "is" },
            { text: "very" },
            { text: "small" },
            { text: "now." },
          ],
          translation: "A ilha agora é muito pequena.",
        },
        // Sentence 8
        {
          segments: [
            { text: "“Goodbye," },
            { text: "Tinkers" },
            { text: "Island,”" },
            { text: "they" },
            { text: "say." },
            { text: "“Goodbye." },
            { text: "Goodbye.”" },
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
