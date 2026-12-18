export type ShowerStep = {
  id: string;
  sentence: string;
  translation: string;
  /**
   * Ilustração da ação, nomeada apenas pelo número do passo na página.
   * O caminho definitivo é
   * `/media/images/learn/specific-purposes/everyday-activities/unit-1-starting-the-day/1-2-getting-ready/lesson-1-2-1-taking-a-shower/{numero}.avif?v=1`.
   */
  image: string;
  alt: string;
};

const showerImage = (number: string, version = "3") =>
  `/media/images/learn/specific-purposes/everyday-activities/unit-1-starting-the-day/1-2-getting-ready/lesson-1-2-1-taking-a-shower/${number}.avif?v=${version}`;

// O player de cada passo usa o número do cartão; o nome do arquivo segue o
// índice exibido na página.
const showerAudio = (number: string) =>
  `/media/audio/learn/specific-purposes/everyday-activities/unit-1-starting-the-day/1-2-getting-ready/lesson-1-2-1-taking-a-shower/fast/${number}.mp3`;

/** Taking a Shower / Shaving: a rotina do Eric, um gesto por passo. */
export const showerSteps = [
  // 01
  {
    id: "pull-curtain",
    sentence: "Eric pulls the shower curtain shut.",
    translation: "Eric fecha a cortina do box.",
    image: showerImage("01"),
    audio: showerAudio("01"),
    alt: "Eric pulls the shower curtain shut.",
  },
  // 02
  {
    id: "turn-on-water",
    sentence: "By turning the knob, he turns the water on.",
    translation: "Girando o registro, ele liga o chuveiro.",
    image: showerImage("02"),
    audio: showerAudio("02"),
    alt: "Eric turns the water on.",
  },
  // 03
  {
    id: "wash-hair",
    sentence: "He washes his hair with shampoo...",
    translation: "Ele lava o cabelo com xampu...",
    image: showerImage("03", "4"),
    audio: showerAudio("03"),
    alt: "Eric washes his hair with shampoo.",
  },
  // 04
  {
    id: "wash-body",
    sentence: "...and the rest of his body with soap.",
    translation: "...e o resto do corpo com sabonete.",
    image: showerImage("04", "4"),
    audio: showerAudio("04"),
    alt: "Eric washes his body with soap.",
  },
  // 05
  {
    id: "rinse-off",
    sentence: "Then, he rinses off with water.",
    translation: "Depois, ele se enxágua com água.",
    image: showerImage("05"),
    audio: showerAudio("05"),
    alt: "Eric rinses off under the shower water.",
  },
  // 06
  {
    id: "turn-off-water",
    sentence: "After turning the water off, ...",
    translation: "Depois de desligar o chuveiro, ...",
    image: showerImage("06"),
    audio: showerAudio("06"),
    alt: "Eric turns the water off.",
  },
  // 07
  {
    id: "step-out-of-shower",
    sentence: "...he steps out of the shower onto a bath mat.",
    translation: "...ele sai do box e pisa no tapete de banheiro.",
    image: showerImage("07"),
    audio: showerAudio("07"),
    alt: "Eric steps out of the shower onto a bath mat.",
  },
  // 08
  {
    id: "take-towel",
    sentence: "He takes a towel from the towel rack.",
    translation: "Ele pega uma toalha no varal de toalhas.",
    image: showerImage("08", "4"),
    audio: showerAudio("08"),
    alt: "Eric takes a towel from the towel rack.",
  },
  // 09
  {
    id: "dry-off",
    sentence: "Then, he dries himself off.",
    translation: "Depois, ele se seca.",
    image: showerImage("09", "5"),
    audio: showerAudio("09"),
    alt: "Eric dries himself off with a towel.",
  },
  // 10
  {
    id: "wrap-towel",
    sentence: "He wraps a towel around himself,...",
    translation: "Ele se enrola na toalha, ...",
    image: showerImage("10", "5"),
    audio: showerAudio("10"),
    alt: "Eric wraps a towel around his waist.",
  },
  // 11
  {
    id: "dry-hair",
    sentence: "...and he dries his hair with a hair dryer.",
    translation: "...e seca o cabelo com um secador.",
    image: showerImage("11", "6"),
    audio: showerAudio("11"),
    alt: "Eric dries his hair with a hair dryer.",
  },
  // 12
  {
    id: "brush-hair",
    sentence: "He brushes his hair...",
    translation: "Ele escova o cabelo...",
    image: showerImage("12", "5"),
    audio: showerAudio("12"),
    alt: "Eric brushes his hair in front of a mirror.",
  },
  // 13
  {
    id: "shave",
    sentence: "...and he shaves.",
    translation: "...e ele faz a barba.",
    image: showerImage("13", "5"),
    audio: showerAudio("13"),
    alt: "Eric shaves in front of a mirror.",
  },
  // 14
  {
    id: "put-on-deodorant",
    sentence: "Then, he puts some deodorant under his arms.",
    translation: "Então, ele passa desodorante nas axilas.",
    image: showerImage("14", "6"),
    audio: showerAudio("14"),
    alt: "Eric puts deodorant under his arm.",
  },
] as const;

/** Fill in the blanks: as mesmas frases do LISTEN, só os verbos em lacuna. */
export const showerVerbBlanks = {
  instruction: "Complete the shower routine with the verbs in the box.",
  blocks: [
    {
      block: [
        { text: "Eric " },
        { blank: "pulls" },
        { text: " the shower curtain shut." },
      ],
    },
    {
      block: [
        { text: "By turning the knob, he " },
        { blank: "turns" },
        { text: " the water on." },
      ],
    },
    {
      block: [
        { text: "He " },
        { blank: "washes" },
        { text: " his hair with shampoo..." },
      ],
    },
    {
      block: [{ text: "...and the rest of his body with soap." }],
    },
    {
      block: [
        { text: "Then, he " },
        { blank: "rinses" },
        { text: " off with water." },
      ],
    },
    {
      block: [
        { text: "After " },
        { blank: "turning" },
        { text: " the water off, ..." },
      ],
    },
    {
      block: [
        { text: "...he " },
        { blank: "steps" },
        { text: " out of the shower onto a bath mat." },
      ],
    },
    {
      block: [
        { text: "He " },
        { blank: "takes" },
        { text: " a towel from the towel rack." },
      ],
    },
    {
      block: [{ text: "Then, he " }, { blank: "dries" }, { text: " himself off." }],
    },
    {
      block: [
        { text: "He " },
        { blank: "wraps" },
        { text: " a towel around himself,..." },
      ],
    },
    {
      block: [
        { text: "...and he " },
        { blank: "dries" },
        { text: " his hair with a hair dryer." },
      ],
    },
    {
      block: [{ text: "He " }, { blank: "brushes" }, { text: " his hair..." }],
    },
    {
      block: [{ text: "...and he " }, { blank: "shaves" }, { text: "." }],
    },
    {
      block: [
        { text: "Then, he " },
        { blank: "puts" },
        { text: " some deodorant under his arms." },
      ],
    },
  ],
};

export const showerQuestions = [
  {
    english: "Do you take a shower every day?",
    portuguese: "Você toma banho todos os dias?",
  },
  {
    english: "Do you usually shave before or after you take a shower?",
    portuguese: "Você costuma fazer a barba antes ou depois de tomar banho?",
  },
  {
    english: "Do you put on deodorent right after taking a shower?",
    portuguese: "Você passa desodorante logo após o banho?",
  },
] as const;

/** Get Ready: uma imagem da cena e as perguntas de conversa (Discuss). */
export const showerGetReady = [
  {
    image: showerImage("01"),
    quote: "",
    discuss: {
      interaction: ["pairs"] as const,
      questions: [
        {
          prompt: "Do you take a shower every day?",
          support: ["Yes, I take a shower every morning."],
        },
        {
          prompt: "Do you usually shave before or after you take a shower?",
          support: ["I usually shave after I take a shower."],
        },
        {
          prompt: "Do you put on deodorent right after taking a shower?",
          support: ["Yes, I put on deodorant right after my shower."],
        },
      ],
    },
  },
] as const;
