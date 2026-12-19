import { underline } from "@/helpers/content";

const morningImage = (number: string, version = "3") =>
  `/media/images/learn/specific-purposes/everyday-activities/unit-1-starting-the-day/1-1-getting-up/lesson-1-1-1-waking-up/${number}.avif?v=${version}`;

const morningNamedImage = (name: string, version = "1") =>
  `/media/images/learn/specific-purposes/everyday-activities/unit-1-starting-the-day/1-1-getting-up/lesson-1-1-1-waking-up/${name}.avif?v=${version}`;

export const morningSteps = [
  // 01
  {
    id: "alarm-rings",
    sentence: ["Eric’", underline("s a"), "larm clock rings." ],
    translation: "O despertador do Eric toca.",
    image: morningImage("01"),
    audio:
      "/media/audio/learn/specific-purposes/everyday-activities/unit-1-starting-the-day/1-1-getting-up/lesson-1-1-1-waking-up/fast/01.mp3",
    alt: "An alarm clock rings beside the bed.",
  },
  // 02
  {
    id: "wake-up",
    sentence: ["...and he wake", underline("s u"), "p"],
    translation: "Ele acorda.",
    image: morningImage("02"),
    audio:
      "/media/audio/learn/specific-purposes/everyday-activities/unit-1-starting-the-day/1-1-getting-up/lesson-1-1-1-waking-up/fast/02.mp3",
    alt: "Eric wakes up in bed.",
  },
  // 03
  {
    id: "get-out-of-bed",
    sentence: ["He gets ", underline("out o"), "f bed."],
    translation: "Ele sai da cama.",
    image: morningImage("03"),
    audio:
      "/media/audio/learn/specific-purposes/everyday-activities/unit-1-starting-the-day/1-1-getting-up/lesson-1-1-1-waking-up/fast/03.mp3",
    alt: "Eric gets out of bed.",
  },
  // 04
  {
    id: "go-into-bathroom",
    sentence: "He goes into the bathroom.",
    translation: "Ele entra no banheiro.",
    image: morningImage("04"),
    audio:
      "/media/audio/learn/specific-purposes/everyday-activities/unit-1-starting-the-day/1-1-getting-up/lesson-1-1-1-waking-up/fast/04.mp3",
    alt: "Eric enters the bathroom.",
  },
  // 05
  {
    id: "flush-toilet",
    sentence: "After using the toilet and flushing it,... ",
    translation: "Ele dá descarga.",
    image: morningImage("05"),
    audio:
      "/media/audio/learn/specific-purposes/everyday-activities/unit-1-starting-the-day/1-1-getting-up/lesson-1-1-1-waking-up/fast/05.mp3",
    alt: "Eric flushes the toilet.",
  },
  // 06
  {
    id: "wash-hands",
    sentence: "...he washes his hands.",
    translation: "Ele lava as mãos.",
    image: morningImage("06"),
    audio:
      "/media/audio/learn/specific-purposes/everyday-activities/unit-1-starting-the-day/1-1-getting-up/lesson-1-1-1-waking-up/fast/06.mp3",
    alt: "Eric washes his hands at the sink.",
  },
];

/** Key Vocabulary: nouns que aparecem nos passos e nas perguntas. */
export const morningVocabulary = {
  nouns: [
    "alarm clock",
    "bed",
    "bathroom",
    "toilet",
  ],
} as const;

export const morningSpecialAttention = [
  {
    english: "Eric’s alarm clock rings, and he wakes up.",
    portuguese: "O despertador do Eric toca, e ele acorda.",
  },
  {
    english: "To get up is to wake up and get out of bed.",
    portuguese: "Get up é acordar e sair da cama.",
  },
  {
    english: "He goes into the bathroom after he gets out of bed.",
    portuguese: "Ele entra no banheiro depois de sair da cama.",
  },
  {
    english:
      "He uses the toilet and flushes it, and then he washes his hands.",
    portuguese:
      "Ele usa o vaso sanitário e dá descarga, e depois lava as mãos.",
  },
  {
    english:
      "“As soon as” means immediately: “He gets up as soon as he wakes up.”",
    portuguese:
      "“As soon as” significa imediatamente: “Ele se levanta assim que acorda.”",
  },
] as const;

/**
 * Fill in the blanks: só os verbos de cada passo ficam em lacuna.
 * As frases seguem exatamente as mesmas de `morningSteps`.
 */
export const morningVerbBlanks = {
  blocks: [
    {
      block: [
        { text: "Eric’s alarm clock " },
        { blank: "rings" },
        { text: "." },
      ],
    },
    {
      block: [{ text: "...and he " }, { blank: "wakes" }, { text: " up" }],
    },
    {
      block: [{ text: "He " }, { blank: "gets" }, { text: " out of bed." }],
    },
    {
      block: [
        { text: "He " },
        { blank: "goes" },
        { text: " into the bathroom." },
      ],
    },
    {
      block: [
        { text: "After " },
        { blank: "using" },
        { text: " the toilet and " },
        { blank: "flushing" },
        { text: " it,..." },
      ],
    },
    {
      block: [{ text: "...he " }, { blank: "washes" }, { text: " his hands." }],
    },
  ],
};

/** True / False: uma imagem por pergunta, usando todas as cenas da lição. */
export const morningTrueFalse = {
  exercise: {
    questions: [
      {
        statement: "Eric is waking up.",
        imgSrc: morningNamedImage("wake-up"),
        imgAlt: "Eric wakes up in bed and stretches.",
        isTrue: true,
      },
      {
        statement: "Eric is waking up.",
        imgSrc: morningNamedImage("get-out-of-bed"),
        imgAlt: "Eric sits on the edge of the bed and gets out of bed.",
        isTrue: false,
      },
      {
        statement: "Eric’s alarm clock is ringing.",
        imgSrc: morningNamedImage("alarm-rings"),
        imgAlt: "Eric’s alarm clock rings on the nightstand.",
        isTrue: true,
      },
      {
        statement: "Eric is going into the kitchen.",
        imgSrc: morningNamedImage("go-into-bathroom"),
        imgAlt: "Eric walks into the bathroom.",
        isTrue: false,
      },
      {
        statement: "Eric is flushing the toilet.",
        imgSrc: morningNamedImage("flush-toilet"),
        imgAlt: "Eric flushes the toilet.",
        isTrue: true,
      },
      {
        statement: "Eric is washing his face.",
        imgSrc: morningNamedImage("wash-hands"),
        imgAlt: "Eric washes his hands at the sink.",
        isTrue: false,
      },
      {
        statement: "Eric is taking a shower.",
        imgSrc: morningNamedImage("take-shower"),
        imgAlt: "Eric takes a shower.",
        isTrue: true,
      },
      {
        statement: "Eric is shaving.",
        imgSrc: morningNamedImage("brush-teeth"),
        imgAlt: "Eric brushes his teeth in front of the mirror.",
        isTrue: false,
      },
      {
        statement: "Eric is getting dressed.",
        imgSrc: morningNamedImage("get-dressed"),
        imgAlt: "Eric gets dressed in his bedroom.",
        isTrue: true,
      },
      {
        statement: "Eric is eating breakfast.",
        imgSrc: morningNamedImage("make-breakfast"),
        imgAlt: "Eric fries an egg at the stove.",
        isTrue: false,
      },
      {
        statement: "Eric is eating breakfast.",
        imgSrc: morningNamedImage("eat-breakfast"),
        imgAlt: "Eric eats breakfast at the table.",
        isTrue: true,
      },
      {
        statement: "Eric is going to bed.",
        imgSrc: morningNamedImage("leave-home"),
        imgAlt: "Eric leaves home with his backpack.",
        isTrue: false,
      },
    ],
  },
};

export const morningQuestions = [
  {
    english: "What time do you usually wake up?",
    portuguese: "A que horas você costuma acordar?",
  },
  {
    english: "Does your alarm clock ring every morning?",
    portuguese: "Seu despertador toca todas as manhãs?",
  },
  {
    english: "Do you get up as soon as you wake up?",
    portuguese: "Você se levanta assim que acorda?",
  },
  {
    english: "What do you do first after you get out of bed?",
    portuguese: "O que você faz primeiro depois de sair da cama?",
  },
  {
    english: "Do you go to the bathroom before or after breakfast?",
    portuguese: "Você vai ao banheiro antes ou depois do café da manhã?",
  },
] as const;

/** Get Ready: uma imagem da cena e as perguntas de conversa (Discuss). */
export const morningGetReady = [
  {
    image: morningImage("01"),
    quote: "",
    discuss: {
      interaction: ["pairs"] as const,
      questions: [
        {
          prompt: "What time do you usually wake up?",
          support: ["I usually wake up at seven o’clock."],
        },
        {
          prompt: "Does your alarm clock ring every morning?",
          support: ["Yes, it rings at half past six every morning."],
        },
        {
          prompt: "Do you get up as soon as you wake up?",
          support: ["No, I stay in bed for ten more minutes."],
        },
        {
          prompt: "What do you do first after you get out of bed?",
          support: ["I go to the bathroom and brush my teeth."],
        },
        {
          prompt: "Do you go to the bathroom before or after breakfast?",
          support: ["I go to the bathroom before breakfast."],
        },
      ],
    },
  },
] as const;
