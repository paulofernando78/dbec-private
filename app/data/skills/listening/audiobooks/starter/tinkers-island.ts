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
            { text: "London,", start: 0 },
            { text: "November", start: 1 },
            { text: "1798", start: 1.75 },
          ],
          translation: "Londres, novembro de 1798",
        },
        // Sentence 2
        {
          segments: [
            { text: "Jenny Tinker", start: 0 },
            { text: "is", start: 1.3 },
            { text: "fourteen.", start: 1.65 },
          ],
          translation: "Jenny Tinker tem catorze anos.",
        },
        // Sentence 3
        {
          segments: [
            { text: "She and her father,", start: 0 },
            { text: "Sam,", start: 0.82 },
            { text: "work in", start: 1.5 },
            { text: "Covent", start: 2 },
            { text: "Garden", start: 2.4 },
            { text: "market.", start: 2.73 },
          ],
          translation: "Ela e seu pai, Sam, trabalham no mercado de Covent Garden.",
        },
        // Sentence 4
        {
          segments: [
            { text: "They sell", start: 0 },
            { text: "fruit", start: 0.87 },
            { text: "and", start: 1.47 },
            { text: "vegetables.", start: 2.29 },
          ],
          translation: "Eles vendem frutas e legumes.",
        },
        // Sentence 5
        {
          segments: [
            { text: "The Tinkers get", start: 0 },
            { text: "up early", start: 1.01 },
            { text: "every morning", start: 1.69 },
            { text: "and", start: 2.9 },
            { text: "work very hard.", start: 4.11 },
          ],
          translation: "Os Tinker acordam cedo todas as manhãs e trabalham muito.",
        },
        // Sentence 6
        {
          segments: [
            { text: "One day", start: 0 },
            { text: "after work", start: 0.5 },
            { text: "Jenny sees", start: 1.69 },
            { text: "a man.", start: 2.44 },
          ],
          translation: "Um dia, depois do trabalho, Jenny vê um homem.",
        },
        // Sentence 7
        {
          segments: [
            { text: "He is", start: 0 },
            { text: "running and", start: 0.22 },
            { text: "he has got", start: 1.21 },
            { text: "a watch in", start: 1.83 },
            { text: "his hand.", start: 2.46 },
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
            { text: "“Here", start: 0 },
            { text: "– take this,”", start: 0.87 },
            { text: "he says,", start: 1.84 },
            { text: "and gives", start: 2.75 },
            { text: "Sam the", start: 3.45 },
            { text: "watch.", start: 4.11 },
          ],
          translation: "“Aqui — pega isto”, ele diz, e entrega o relógio a Sam.",
        },
        // Sentence 2
        {
          segments: [
            { text: "Five seconds", start: 0 },
            { text: "later a", start: 0.67 },
            { text: "lot of angry", start: 1.27 },
            { text: "people run down", start: 2.03 },
            { text: "the street after", start: 3.03 },
            { text: "Sam.", start: 4.1 },
          ],
          translation: "Cinco segundos depois, um monte de gente furiosa corre pela rua atrás de Sam.",
        },
        // Sentence 3
        {
          segments: [
            { text: "“There’s the thief!", start: 0 },
            { text: "He’s got", start: 1.22 },
            { text: "my watch", start: 1.75 },
            { text: "– stop", start: 2.6 },
            { text: "him!” says", start: 2.92 },
            { text: "an old man.", start: 4.05 },
          ],
          translation: "“Ali está o ladrão! Ele está com o meu relógio — peguem-no!” diz um velho.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“You’re coming", start: 0 },
            { text: "with us,”", start: 0.93 },
            { text: "two policemen say", start: 1.95 },
            { text: "to Sam.", start: 3.11 },
          ],
          translation: "“Vocês vêm conosco”, dizem dois policiais a Sam.",
        },
        // Sentence 5
        {
          segments: [
            { text: "They", start: 0 },
            { text: "do not", start: 0.6 },
            { text: "listen to", start: 1.65 },
            { text: "Jenny’s story.", start: 2.44 },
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
            { text: "Jenny does not", start: 0 },
            { text: "have a", start: 1.08 },
            { text: "mother or any", start: 1.82 },
            { text: "brothers and sisters.", start: 2.43 },
          ],
          translation: "Jenny não tem mãe nem irmãos.",
        },
        // Sentence 2
        {
          segments: [
            { text: "Who can", start: 0 },
            { text: "she talk", start: 0.49 },
            { text: "to?", start: 1.2 },
          ],
          translation: "Com quem ela pode falar?",
        },
        // Sentence 3
        {
          segments: [
            { text: "She goes to", start: 0 },
            { text: "Peter Stone’s house.", start: 0.72 },
          ],
          translation: "Ela vai até a casa de Peter Stone.",
        },
        // Sentence 4
        {
          segments: [
            { text: "Peter works in", start: 0 },
            { text: "the market.", start: 0.73 },
          ],
          translation: "Peter trabalha no mercado.",
        },
        // Sentence 5
        {
          segments: [
            { text: "“What’s going", start: 0 },
            { text: "to happen?”", start: 0.58 },
            { text: "asks Jenny.", start: 1.68 },
          ],
          translation: "“O que vai acontecer?”, pergunta Jenny.",
        },
        // Sentence 6
        {
          segments: [
            { text: "Peter looks sad.", start: 0 },
          ],
          translation: "Peter parece triste.",
        },
        // Sentence 7
        {
          segments: [
            { text: "“They send", start: 0 },
            { text: "thieves to Australia,”", start: 0.87 },
            { text: "he", start: 3.12 },
            { text: "says.", start: 3.69 },
          ],
          translation: "“Mandam os ladrões para a Austrália”, ele diz.",
        },
        // Sentence 8
        {
          segments: [
            { text: "Peter", start: 0 },
            { text: "is right.", start: 0.83 },
          ],
          translation: "Peter tem razão.",
        },
        // Sentence 9
        {
          segments: [
            { text: "A week later", start: 0 },
            { text: "Jenny watches", start: 1.33 },
            { text: "a big", start: 2.11 },
            { text: "ship –", start: 2.58 },
            { text: "the Black", start: 3.68 },
            { text: "Star –", start: 4.5 },
            { text: "on the River", start: 5.43 },
            { text: "Thames.", start: 6.69 },
          ],
          translation: "Uma semana depois, Jenny observa um grande navio — o Black Star — no rio Tâmisa.",
        },
        // Sentence 10
        {
          segments: [
            { text: "One of", start: 0.12 },
            { text: "the men", start: 0.64 },
            { text: "on it is", start: 1.58 },
            { text: "her father.", start: 2.56 },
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
            { text: "“How can", start: 0 },
            { text: "I help", start: 0.55 },
            { text: "him?” thinks Jenny.", start: 1.94 },
          ],
          translation: "“Como posso ajudá-lo?”, pensa Jenny.",
        },
        // Sentence 2
        {
          segments: [
            { text: "Then she sees", start: 0 },
            { text: "a pair of", start: 0.89 },
            { text: "trousers", start: 1.46 },
            { text: "and a shirt", start: 2.24 },
            { text: "on a line", start: 3.32 },
            { text: "above the street.", start: 3.89 },
          ],
          translation: "Então ela vê um par de calças e uma camisa num varal sobre a rua.",
        },
        // Sentence 3
        {
          segments: [
            { text: "“Yes,” she", start: 0 },
            { text: "says.", start: 0.87 },
          ],
          translation: "“Sim”, ela diz.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“That’s it!”", start: 0 },
          ],
          translation: "“É isso!”",
        },
        // Sentence 5
        {
          segments: [
            { text: "Five minutes later", start: 0 },
            { text: "she talks to", start: 0.92 },
            { text: "the ship’s captain.", start: 1.5 },
          ],
          translation: "Cinco minutos depois, ela fala com o capitão do navio.",
        },
        // Sentence 6
        {
          segments: [
            { text: "“I want", start: 0 },
            { text: "a job,”", start: 0.6 },
            { text: "she says.", start: 1.59 },
          ],
          translation: "“Eu quero um emprego”, ela diz.",
        },
        // Sentence 7
        {
          segments: [
            { text: "“My name’s", start: 0 },
            { text: "Ned Bell.”", start: 0.67 },
          ],
          translation: "“Meu nome é Ned Bell.”",
        },
        // Sentence 8
        {
          segments: [
            { text: "“Well ...", start: 0 },
            { text: "why not,”", start: 1.1 },
            { text: "says the captain.", start: 2.18 },
          ],
          translation: "“Bem... por que não?”, diz o capitão.",
        },
        // Sentence 9
        {
          segments: [
            { text: "“OK, Ned –", start: 0 },
            { text: "you can help", start: 1.17 },
            { text: "the cook.”", start: 1.79 },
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
            { text: "For six weeks", start: 0 },
            { text: "Jenny works very", start: 1.58 },
            { text: "hard on", start: 2.97 },
            { text: "the", start: 3.96 },
            { text: "Black Star.", start: 4.39 },
          ],
          translation: "Durante seis semanas, Jenny trabalha muito no Black Star.",
        },
        // Sentence 2
        {
          segments: [
            { text: "Then one night", start: 0 },
            { text: "she", start: 1.37 },
            { text: "goes to the", start: 1.65 },
            { text: "captain’s room.", start: 2.3 },
          ],
          translation: "Então, certa noite, ela vai ao quarto do capitão.",
        },
        // Sentence 3
        {
          segments: [
            { text: "Usually his keys", start: 0.15 },
            { text: "are next to", start: 1.32 },
            { text: "the", start: 2.08 },
            { text: "bed.", start: 2.49 },
          ],
          translation: "Normalmente, as chaves dele ficam ao lado da cama.",
        },
        // Sentence 4
        {
          segments: [
            { text: "Tonight they", start: 0 },
            { text: "are on", start: 1.11 },
            { text: "the table.", start: 1.95 },
          ],
          translation: "Esta noite, estão sobre a mesa.",
        },
        // Sentence 5
        {
          segments: [
            { text: "Jenny takes them", start: 0.14 },
            { text: "and goes down", start: 1.32 },
            { text: "to the bottom", start: 2.01 },
            { text: "of the ship.", start: 2.69 },
          ],
          translation: "Jenny as pega e desce até o fundo do navio.",
        },
        // Sentence 6
        {
          segments: [
            { text: "There she", start: 0 },
            { text: "finds", start: 0.98 },
            { text: "her", start: 1.36 },
            { text: "father.", start: 2.02 },
          ],
          translation: "Lá ela encontra seu pai.",
        },
        // Sentence 7
        {
          segments: [
            { text: "“Jenny!” he", start: 0 },
            { text: "says.", start: 1.14 },
          ],
          translation: "“Jenny!”, ele diz.",
        },
        // Sentence 8
        {
          segments: [
            { text: "“But how ...?”", start: 0 },
          ],
          translation: "“Mas como...?”",
        },
        // Sentence 9
        {
          segments: [
            { text: "“Ssshh –", start: 0 },
            { text: "don’t", start: 1.37 },
            { text: "ask", start: 1.69 },
            { text: "questions,”", start: 2.41 },
            { text: "says", start: 3.18 },
            { text: "Jenny.", start: 3.78 },
          ],
          translation: "“Xii — não faça perguntas”, diz Jenny.",
        },
        // Sentence 10
        {
          segments: [
            { text: "“Come with me.”", start: 0 },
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
            { text: "Fifteen minutes", start: 0 },
            { text: "later the", start: 0.75 },
            { text: "Tinkers are", start: 1.64 },
            { text: "in a", start: 2.6 },
            { text: "small boat.", start: 2.87 },
          ],
          translation: "Quinze minutos depois, os Tinker estão num barco pequeno.",
        },
        // Sentence 2
        {
          segments: [
            { text: "The Black Star", start: 0 },
            { text: "is behind them.", start: 1.47 },
          ],
          translation: "O Black Star está atrás deles.",
        },
        // Sentence 3
        {
          segments: [
            { text: "They can hear", start: 0 },
            { text: "nothing but the", start: 0.86 },
            { text: "sea and", start: 1.89 },
            { text: "the wind.", start: 2.98 },
          ],
          translation: "Eles não conseguem ouvir nada além do mar e do vento.",
        },
        // Sentence 4
        {
          segments: [
            { text: "It is", start: 0 },
            { text: "a beautiful", start: 0.69 },
            { text: "night and", start: 1.23 },
            { text: "there is a", start: 2.57 },
            { text: "big", start: 3.65 },
            { text: "moon.", start: 4.05 },
          ],
          translation: "É uma noite linda e há uma lua enorme.",
        },
        // Sentence 5
        {
          segments: [
            { text: "It shines", start: 0 },
            { text: "on Sam", start: 1.24 },
            { text: "Tinker’s", start: 2.28 },
            { text: "thin,", start: 3.26 },
            { text: "tired", start: 3.97 },
            { text: "face.", start: 4.25 },
          ],
          translation: "Ela brilha no rosto magro e cansado de Sam Tinker.",
        },
        // Sentence 6
        {
          segments: [
            { text: "Jenny looks at", start: 0 },
            { text: "her father.", start: 0.85 },
          ],
          translation: "Jenny olha para o pai.",
        },
        // Sentence 7
        {
          segments: [
            { text: "“Oh,", start: 0 },
            { text: "Dad,” she", start: 0.57 },
            { text: "says.", start: 1.69 },
          ],
          translation: "“Ah, pai”, ela diz.",
        },
        // Sentence 8
        {
          segments: [
            { text: "“You’re", start: 0 },
            { text: "free!”", start: 0.66 },
          ],
          translation: "“Você está livre!”",
        },
        // Sentence 9
        {
          segments: [
            { text: "Then she tells", start: 0 },
            { text: "him her story.", start: 0.99 },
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
            { text: "After three", start: 0 },
            { text: "days Sam", start: 1.06 },
            { text: "and Jenny are", start: 2.31 },
            { text: "very hungry", start: 3.89 },
            { text: "and", start: 5.68 },
            { text: "thirsty.", start: 6.21 },
          ],
          translation: "Depois de três dias, Sam e Jenny estão com muita fome e muita sede.",
        },
        // Sentence 2
        {
          segments: [
            { text: "Then,", start: 0 },
            { text: "after", start: 0.76 },
            { text: "five days", start: 1.22 },
            { text: "Jenny sees", start: 2.34 },
            { text: "a big white", start: 3.38 },
            { text: "bird.", start: 4.36 },
          ],
          translation: "Então, depois de cinco dias, Jenny vê um grande pássaro branco.",
        },
        // Sentence 3
        {
          segments: [
            { text: "It is carrying", start: 0 },
            { text: "some grass.", start: 1.02 },
          ],
          translation: "Ele está carregando um pouco de capim.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“Look Dad,”", start: 0 },
            { text: "she says.", start: 1.38 },
          ],
          translation: "“Olha, pai”, ela diz.",
        },
        // Sentence 5
        {
          segments: [
            { text: "“Do you think", start: 0 },
            { text: "there’s an island", start: 0.65 },
            { text: "near here?”", start: 1.56 },
          ],
          translation: "“Você acha que tem uma ilha perto daqui?”",
        },
        // Sentence 6
        {
          segments: [
            { text: "Sam Tinker stands", start: 0 },
            { text: "up in the", start: 1.23 },
            { text: "small boat.", start: 1.8 },
          ],
          translation: "Sam Tinker se levanta no barco pequeno.",
        },
        // Sentence 7
        {
          segments: [
            { text: "He puts one", start: 0 },
            { text: "hand across his", start: 0.84 },
            { text: "eyes.", start: 2.19 },
          ],
          translation: "Ele cobre os olhos com uma das mãos.",
        },
        // Sentence 8
        {
          segments: [
            { text: "“Yes, Jenny, you’re", start: 0 },
            { text: "right! I", start: 1.17 },
            { text: "can see it.", start: 2.31 },
            { text: "There is", start: 3.61 },
            { text: "an island!”", start: 4.28 },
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
            { text: "The island", start: 0 },
            { text: "is big", start: 0.88 },
            { text: "and has lots", start: 1.89 },
            { text: "of", start: 3.12 },
            { text: "tall,", start: 3.89 },
            { text: "thick", start: 4.29 },
            { text: "trees.", start: 4.92 },
          ],
          translation: "A ilha é grande e tem muitas árvores altas e grossas.",
        },
        // Sentence 2
        {
          segments: [
            { text: "First", start: 0 },
            { text: "Sam and Jenny", start: 0.95 },
            { text: "look for", start: 1.91 },
            { text: "food and water.", start: 2.74 },
          ],
          translation: "Primeiro, Sam e Jenny procuram comida e água.",
        },
        // Sentence 3
        {
          segments: [
            { text: "They find a", start: 0 },
            { text: "small river.", start: 0.85 },
          ],
          translation: "Eles encontram um rio pequeno.",
        },
        // Sentence 4
        {
          segments: [
            { text: "The water", start: 0 },
            { text: "is cold", start: 1.12 },
            { text: "and clean.", start: 2.13 },
          ],
          translation: "A água é fria e limpa.",
        },
        // Sentence 5
        {
          segments: [
            { text: "They drink", start: 0 },
            { text: "and", start: 1.14 },
            { text: "drink", start: 2.46 },
            { text: "and", start: 2.97 },
            { text: "drink.", start: 3.62 },
          ],
          translation: "Eles bebem, bebem e bebem.",
        },
        // Sentence 6
        {
          segments: [
            { text: "There are coconuts", start: 0 },
            { text: "on the island,", start: 0.81 },
            { text: "too.", start: 1.51 },
          ],
          translation: "Também há cocos na ilha.",
        },
        // Sentence 7
        {
          segments: [
            { text: "The Tinkers know", start: 0 },
            { text: "coconuts from Covent", start: 0.93 },
            { text: "Garden market.", start: 2.12 },
          ],
          translation: "Os Tinker conhecem cocos do mercado de Covent Garden.",
        },
        // Sentence 8
        {
          segments: [
            { text: "Sam opens two", start: 0 },
            { text: "of them and", start: 0.76 },
            { text: "gives the first", start: 1.76 },
            { text: "one to Jenny.", start: 2.67 },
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
            { text: "That night", start: 0 },
            { text: "Sam and", start: 1.12 },
            { text: "Jenny sleep", start: 1.52 },
            { text: "on the", start: 2.32 },
            { text: "beach.", start: 3.36 },
          ],
          translation: "Naquela noite, Sam e Jenny dormem na praia.",
        },
        // Sentence 2
        {
          segments: [
            { text: "They are", start: 0 },
            { text: "very", start: 0.76 },
            { text: "tired.", start: 1.39 },
          ],
          translation: "Eles estão muito cansados.",
        },
        // Sentence 3
        {
          segments: [
            { text: "In the morning", start: 0 },
            { text: "they start to", start: 1.02 },
            { text: "make a small", start: 1.82 },
            { text: "house", start: 2.54 },
            { text: "with", start: 3.14 },
            { text: "grass and", start: 3.37 },
            { text: "wood.", start: 4.15 },
          ],
          translation: "De manhã, eles começam a fazer uma casinha com capim e madeira.",
        },
        // Sentence 4
        {
          segments: [
            { text: "They work", start: 0 },
            { text: "very hard.", start: 1.35 },
          ],
          translation: "Eles trabalham muito.",
        },
        // Sentence 5
        {
          segments: [
            { text: "After", start: 0 },
            { text: "four days", start: 0.51 },
            { text: "they finish.", start: 1.55 },
          ],
          translation: "Depois de quatro dias, eles terminam.",
        },
        // Sentence 6
        {
          segments: [
            { text: "Then Sam makes", start: 0 },
            { text: "a flag", start: 0.75 },
            { text: "with his", start: 1.19 },
            { text: "shirt and", start: 1.59 },
            { text: "puts", start: 2.53 },
            { text: "it on", start: 2.81 },
            { text: "the roof.", start: 3.1 },
          ],
          translation: "Então Sam faz uma bandeira com sua camisa e a coloca no telhado.",
        },
        // Sentence 7
        {
          segments: [
            { text: "He and Jenny", start: 0 },
            { text: "look up at", start: 0.72 },
            { text: "the flag.", start: 1.3 },
          ],
          translation: "Ele e Jenny olham para a bandeira.",
        },
        // Sentence 8
        {
          segments: [
            { text: "“This is ‘Tinkers", start: 0.13 },
            { text: "Island’ now,”", start: 1.26 },
            { text: "Sam", start: 2.65 },
            { text: "says.", start: 3.33 },
          ],
          translation: "“Agora esta é a ‘Tinkers Island’”, diz Sam.",
        },
        // Sentence 9
        {
          segments: [
            { text: "“It’s our", start: 0 },
            { text: "new home", start: 0.53 },
            { text: "and we’re going", start: 1.57 },
            { text: "to be happy", start: 2.51 },
            { text: "here.”", start: 3.21 },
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
            { text: "Sam and Jenny", start: 0 },
            { text: "are very happy", start: 0.98 },
            { text: "for the", start: 2.05 },
            { text: "first year.", start: 2.75 },
          ],
          translation: "Sam e Jenny são muito felizes durante o primeiro ano.",
        },
        // Sentence 2
        {
          segments: [
            { text: "Every day", start: 0 },
            { text: "they work,", start: 0.67 },
            { text: "talk,", start: 1.96 },
            { text: "eat", start: 2.86 },
            { text: "and swim.", start: 3.5 },
          ],
          translation: "Todos os dias eles trabalham, conversam, comem e nadam.",
        },
        // Sentence 3
        {
          segments: [
            { text: "They like their", start: 0 },
            { text: "new home.", start: 1.15 },
          ],
          translation: "Eles gostam do novo lar.",
        },
        // Sentence 4
        {
          segments: [
            { text: "It is", start: 0 },
            { text: "quiet", start: 0.63 },
            { text: "and beautiful.", start: 1.67 },
          ],
          translation: "É tranquilo e bonito.",
        },
        // Sentence 5
        {
          segments: [
            { text: "Then one day", start: 0 },
            { text: "something", start: 1.8 },
            { text: "happens.", start: 2.87 },
          ],
          translation: "Então, um dia, algo acontece.",
        },
        // Sentence 6
        {
          segments: [
            { text: "It is", start: 0 },
            { text: "early in", start: 0.56 },
            { text: "the morning.", start: 1.21 },
          ],
          translation: "É de manhã cedo.",
        },
        // Sentence 7
        {
          segments: [
            { text: "Jenny is", start: 0 },
            { text: "fishing.", start: 0.8 },
          ],
          translation: "Jenny está pescando.",
        },
        // Sentence 8
        {
          segments: [
            { text: "Sam is looking", start: 0 },
            { text: "for coconuts.", start: 1.27 },
          ],
          translation: "Sam está procurando cocos.",
        },
        // Sentence 9
        {
          segments: [
            { text: "He does not", start: 0 },
            { text: "see a long,", start: 0.81 },
            { text: "thick", start: 1.53 },
            { text: "snake on", start: 2.19 },
            { text: "the ground.", start: 2.79 },
          ],
          translation: "Ele não vê uma cobra comprida e grossa no chão.",
        },
        // Sentence 10
        {
          segments: [
            { text: "He puts his", start: 0 },
            { text: "foot on", start: 0.76 },
            { text: "the snake", start: 1.12 },
            { text: "and", start: 2.1 },
            { text: "it bites him.", start: 2.61 },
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
            { text: "Two hours later", start: 0 },
            { text: "Jenny finds her", start: 1.07 },
            { text: "father on", start: 2.03 },
            { text: "the ground.", start: 2.56 },
          ],
          translation: "Duas horas depois, Jenny encontra o pai no chão.",
        },
        // Sentence 2
        {
          segments: [
            { text: "He", start: 0 },
            { text: "cannot walk.", start: 0.34 },
          ],
          translation: "Ele não consegue andar.",
        },
        // Sentence 3
        {
          segments: [
            { text: "She pulls him", start: 0 },
            { text: "along the beach", start: 0.71 },
            { text: "to the house.", start: 1.85 },
          ],
          translation: "Ela o arrasta pela praia até a casa.",
        },
        // Sentence 4
        {
          segments: [
            { text: "After that there", start: 0 },
            { text: "is nothing she", start: 1.55 },
            { text: "can do.", start: 2.69 },
          ],
          translation: "Depois disso, não há nada que ela possa fazer.",
        },
        // Sentence 5
        {
          segments: [
            { text: "Sam is very,", start: 0 },
            { text: "very weak.", start: 1.54 },
          ],
          translation: "Sam está muito, muito fraco.",
        },
        // Sentence 6
        {
          segments: [
            { text: "He cannot eat", start: 0 },
            { text: "or", start: 0.8 },
            { text: "drink.", start: 1.9 },
          ],
          translation: "Ele não consegue comer nem beber.",
        },
        // Sentence 7
        {
          segments: [
            { text: "Jenny sits next", start: 0 },
            { text: "to his bed", start: 1.05 },
            { text: "for", start: 2.3 },
            { text: "three days", start: 2.58 },
            { text: "and", start: 3.94 },
            { text: "nights.", start: 4.51 },
          ],
          translation: "Jenny fica sentada ao lado da cama dele por três dias e três noites.",
        },
        // Sentence 8
        {
          segments: [
            { text: "Then Sam", start: 0 },
            { text: "opens his", start: 1.1 },
            { text: "eyes.", start: 2.2 },
          ],
          translation: "Então Sam abre os olhos.",
        },
        // Sentence 9
        {
          segments: [
            { text: "“Jenny?”", start: 0 },
            { text: "he asks.", start: 1.07 },
          ],
          translation: "“Jenny?”, ele pergunta.",
        },
        // Sentence 10
        {
          segments: [
            { text: "“Jenny –", start: 0 },
            { text: "is that you?”", start: 1.15 },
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
            { text: "After ten", start: 0 },
            { text: "days Sam", start: 0.65 },
            { text: "is well", start: 1.63 },
            { text: "again, but", start: 2.11 },
            { text: "not very strong.", start: 3.48 },
          ],
          translation: "Depois de dez dias, Sam está bem de novo, mas não está muito forte.",
        },
        // Sentence 2
        {
          segments: [
            { text: "He sleeps", start: 0 },
            { text: "a lot", start: 0.67 },
            { text: "and Jenny", start: 1.48 },
            { text: "does all", start: 1.98 },
            { text: "the work.", start: 2.57 },
          ],
          translation: "Ele dorme muito e Jenny faz todo o trabalho.",
        },
        // Sentence 3
        {
          segments: [
            { text: "She catches", start: 0 },
            { text: "fish,", start: 1.94 },
            { text: "finds", start: 2.89 },
            { text: "coconuts,", start: 3.46 },
            { text: "makes", start: 4.35 },
            { text: "fires", start: 4.86 },
            { text: "and", start: 5.17 },
            { text: "cooks.", start: 5.54 },
          ],
          translation: "Ela pega peixes, encontra cocos, acende fogueiras e cozinha.",
        },
        // Sentence 4
        {
          segments: [
            { text: "Then,", start: 0.16 },
            { text: "one morning,", start: 1.07 },
            { text: "she sees something.", start: 2.47 },
          ],
          translation: "Então, uma manhã, ela vê alguma coisa.",
        },
        // Sentence 5
        {
          segments: [
            { text: "It is a", start: 0 },
            { text: "ship and it", start: 1.57 },
            { text: "is coming to", start: 2.31 },
            { text: "the island.", start: 2.97 },
          ],
          translation: "É um navio e está vindo para a ilha.",
        },
        // Sentence 6
        {
          segments: [
            { text: "She runs to", start: 0 },
            { text: "the house", start: 0.73 },
            { text: "to", start: 1.76 },
            { text: "find her father.", start: 1.98 },
          ],
          translation: "Ela corre para a casa para encontrar o pai.",
        },
        // Sentence 7
        {
          segments: [
            { text: "“Dad,", start: 0 },
            { text: "Dad!”", start: 0.69 },
            { text: "she says.", start: 1.54 },
          ],
          translation: "“Pai, pai!”, ela diz.",
        },
        // Sentence 8
        {
          segments: [
            { text: "“Come and look!”", start: 0 },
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
            { text: "Sam walks to", start: 0 },
            { text: "the door of", start: 0.74 },
            { text: "the small house.", start: 1.56 },
          ],
          translation: "Sam caminha até a porta da casinha.",
        },
        // Sentence 2
        {
          segments: [
            { text: "“Do you think", start: 0 },
            { text: "it’s the", start: 1.14 },
            { text: "Black Star?”", start: 1.51 },
            { text: "he asks.", start: 2.46 },
          ],
          translation: "“Você acha que é o Black Star?”, ele pergunta.",
        },
        // Sentence 3
        {
          segments: [
            { text: "“I don’t know,”", start: 0 },
            { text: "Jenny answers.", start: 1.31 },
          ],
          translation: "“Não sei”, responde Jenny.",
        },
        // Sentence 4
        {
          segments: [
            { text: "Sam looks at", start: 0 },
            { text: "the ship.", start: 0.78 },
          ],
          translation: "Sam olha para o navio.",
        },
        // Sentence 5
        {
          segments: [
            { text: "He can see", start: 0 },
            { text: "three men.", start: 1.39 },
          ],
          translation: "Ele consegue ver três homens.",
        },
        // Sentence 6
        {
          segments: [
            { text: "They are", start: 0 },
            { text: "putting a", start: 0.41 },
            { text: "boat", start: 1.05 },
            { text: "in the water.", start: 1.48 },
          ],
          translation: "Eles estão colocando um barco na água.",
        },
        // Sentence 7
        {
          segments: [
            { text: "“I don’t", start: 0 },
            { text: "like this,”", start: 0.61 },
            { text: "he says.", start: 1.98 },
          ],
          translation: "“Não gosto disso”, ele diz.",
        },
        // Sentence 8
        {
          segments: [
            { text: "“I", start: 0 },
            { text: "don’t like this", start: 0.36 },
            { text: "at all.", start: 1.3 },
            { text: "Come on.”", start: 2.2 },
          ],
          translation: "“Não gosto nada disso. Vamos.”",
        },
        // Sentence 9
        {
          segments: [
            { text: "He starts", start: 0 },
            { text: "to run", start: 0.68 },
            { text: "and Jenny", start: 1.25 },
            { text: "helps him.", start: 1.86 },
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
            { text: "Twenty minutes", start: 0 },
            { text: "later the", start: 0.62 },
            { text: "three", start: 1.48 },
            { text: "men are", start: 1.7 },
            { text: "on Tinkers Island.", start: 2.57 },
          ],
          translation: "Vinte minutos depois, os três homens estão em Tinkers Island.",
        },
        // Sentence 2
        {
          segments: [
            { text: "Sam and Jenny", start: 0 },
            { text: "stand behind a", start: 0.77 },
            { text: "big", start: 1.61 },
            { text: "tree and", start: 1.96 },
            { text: "look at them.", start: 3.11 },
          ],
          translation: "Sam e Jenny ficam atrás de uma árvore grande e olham para eles.",
        },
        // Sentence 3
        {
          segments: [
            { text: "“It’s OK, Dad,”", start: 0 },
            { text: "says Jenny.", start: 1.7 },
          ],
          translation: "“Está tudo bem, pai”, diz Jenny.",
        },
        // Sentence 4
        {
          segments: [
            { text: "“They’re not", start: 0 },
            { text: "from the", start: 0.8 },
            { text: "Black Star.”", start: 1.3 },
          ],
          translation: "“Eles não são do Black Star.”",
        },
        // Sentence 5
        {
          segments: [
            { text: "At that moment", start: 0 },
            { text: "one of the", start: 1.26 },
            { text: "men turns and", start: 1.86 },
            { text: "says,", start: 2.69 },
            { text: "“Who’s there?”", start: 3.69 },
          ],
          translation: "Naquele momento, um dos homens se vira e diz: “Quem está aí?”",
        },
        // Sentence 6
        {
          segments: [
            { text: "He has", start: 0 },
            { text: "got", start: 0.77 },
            { text: "a gun.", start: 1.39 },
          ],
          translation: "Ele está com uma arma.",
        },
        // Sentence 7
        {
          segments: [
            { text: "“P-please", start: 0 },
            { text: "don’t k-kill", start: 0.78 },
            { text: "us,” says", start: 2.01 },
            { text: "Jenny.", start: 3.34 },
          ],
          translation: "“P-por favor, n-não nos matem”, diz Jenny.",
        },
        // Sentence 8
        {
          segments: [
            { text: "The man", start: 0 },
            { text: "looks at", start: 0.52 },
            { text: "her and", start: 1.52 },
            { text: "his mouth", start: 1.99 },
            { text: "opens.", start: 2.75 },
          ],
          translation: "O homem olha para ela e abre a boca.",
        },
        // Sentence 9
        {
          segments: [
            { text: "“You’re", start: 0 },
            { text: "English!!” he", start: 0.74 },
            { text: "says.", start: 1.78 },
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
            { text: "That evening", start: 0 },
            { text: "one of the", start: 1.05 },
            { text: "men says", start: 2.04 },
            { text: "to the", start: 3.61 },
            { text: "Tinkers, “Our", start: 4.64 },
            { text: "ship, the", start: 5.33 },
            { text: "Red", start: 6.1 },
            { text: "Rose, is going", start: 6.47 },
            { text: "to America.", start: 7.51 },
          ],
          translation: "Naquela noite, um dos homens diz aos Tinker: “Nosso navio, o Red Rose, está indo para a América.",
        },
        // Sentence 2
        {
          segments: [
            { text: "Come with", start: 0 },
            { text: "us.", start: 0.7 },
          ],
          translation: "Venham conosco.",
        },
        // Sentence 3
        {
          segments: [
            { text: "You can start", start: 0 },
            { text: "a new life", start: 1.01 },
            { text: "there.”", start: 1.75 },
          ],
          translation: "Vocês podem começar uma nova vida lá.”",
        },
        // Sentence 4
        {
          segments: [
            { text: "The next", start: 0 },
            { text: "day is January", start: 1.01 },
            { text: "1st, 1800.", start: 2.97 },
          ],
          translation: "O dia seguinte é 1º de janeiro de 1800.",
        },
        // Sentence 5
        {
          segments: [
            { text: "Sam and Jenny", start: 0 },
            { text: "are on the", start: 0.95 },
            { text: "Red Rose.", start: 1.64 },
          ],
          translation: "Sam e Jenny estão no Red Rose.",
        },
        // Sentence 6
        {
          segments: [
            { text: "They are happy,", start: 0 },
            { text: "but sad,", start: 1.85 },
            { text: "too.", start: 2.65 },
          ],
          translation: "Eles estão felizes, mas tristes também.",
        },
        // Sentence 7
        {
          segments: [
            { text: "The island is", start: 0 },
            { text: "very small now.", start: 0.83 },
          ],
          translation: "A ilha agora é muito pequena.",
        },
        // Sentence 8
        {
          segments: [
            { text: "“Goodbye, Tinkers Island,”", start: 0 },
            { text: "they", start: 1.94 },
            { text: "say.", start: 3.1 },
            { text: "“Goodbye. Goodbye.”", start: 5.42 },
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
