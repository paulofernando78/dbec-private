const showerImage = (number: string) =>
  `/media/images/learn/specific-purposes/everyday-activities/section-1-starting-the-day/unit-3-taking-a-shower/${number}.avif?v=2`;

export const showerSteps = [
  {
    id: "turn-on-water",
    sentence: "Eric pulls the shower curtain shut.",
    translation: "Ele liga o chuveiro.",
    image: showerImage("01"),
    audio:
      "/media/audio/learn/specific-purposes/everyday-activities/section-1-starting-the-day/unit-3-taking-a-shower/turn-on-water.mp3",
    alt: "Eric turns on the shower water.",
  },
  {
    id: "turn-on-water",
    sentence: "By turning the knob, he turns the water on.",
    translation: "Ele liga o chuveiro.",
    image: showerImage("02"),
    audio:
      "/media/audio/learn/specific-purposes/everyday-activities/section-1-starting-the-day/unit-3-taking-a-shower/turn-on-water.mp3",
    alt: "Eric turns on the shower water.",
  },
  {
    id: "take-shower",
    sentence: "He takes a shower.",
    translation: "Ele toma banho.",
    image: showerImage("03"),
    audio:
      "/media/audio/learn/specific-purposes/everyday-activities/section-1-starting-the-day/unit-3-taking-a-shower/take-shower.mp3",
    alt: "Eric takes a shower.",
  },
  {
    id: "wash-hair",
    sentence: "He washes his hair with shampoo.",
    translation: "Ele lava o cabelo com xampu.",
    image: showerImage("04"),
    audio:
      "/media/audio/learn/specific-purposes/everyday-activities/section-1-starting-the-day/unit-3-taking-a-shower/wash-hair.mp3",
    alt: "Eric washes his hair with shampoo in the shower.",
  },
  {
    id: "wash-body",
    sentence: "He washes his body with soap.",
    translation: "Ele lava o corpo com sabonete.",
    image: showerImage("05"),
    audio:
      "/media/audio/learn/specific-purposes/everyday-activities/section-1-starting-the-day/unit-3-taking-a-shower/wash-body.mp3",
    alt: "Eric washes his body with soap in the shower.",
  },
  {
    id: "rinse-off",
    sentence: "He rinses off.",
    translation: "Ele enxágua o corpo.",
    image: showerImage("06"),
    audio:
      "/media/audio/learn/specific-purposes/everyday-activities/section-1-starting-the-day/unit-3-taking-a-shower/rinse-off.mp3",
    alt: "Eric rinses off under the shower water.",
  },
  {
    id: "turn-off-water",
    sentence: "He turns off the water.",
    translation: "Ele desliga o chuveiro.",
    image: showerImage("07"),
    audio:
      "/media/audio/learn/specific-purposes/everyday-activities/section-1-starting-the-day/unit-3-taking-a-shower/turn-off-water.mp3",
    alt: "Eric turns off the shower water.",
  },
  {
    id: "step-out-of-shower",
    sentence: "He steps out of the shower.",
    translation: "Ele sai do box.",
    image: showerImage("08"),
    audio:
      "/media/audio/learn/specific-purposes/everyday-activities/section-1-starting-the-day/unit-3-taking-a-shower/step-out-of-shower.mp3",
    alt: "Eric steps out of the shower onto a bath mat.",
  },
  {
    id: "dry-with-towel",
    sentence: "He dries himself with a towel.",
    translation: "Ele se seca com uma toalha.",
    image: showerImage("09"),
    audio:
      "/media/audio/learn/specific-purposes/everyday-activities/section-1-starting-the-day/unit-3-taking-a-shower/dry-with-towel.mp3",
    alt: "Eric dries himself with a towel.",
  },
  {
    id: "shave",
    sentence: "Then, he shaves.",
    translation: "Ele faz a barba.",
    image: showerImage("10"),
    audio:
      "/media/audio/learn/specific-purposes/everyday-activities/section-1-starting-the-day/unit-3-taking-a-shower/shave.mp3",
    alt: "Eric shaves in front of a mirror.",
  },
  {
    id: "dry-hair",
    sentence: "He dries his hair with a hair dryer.",
    translation: "Ele seca o cabelo com um secador.",
    image: showerImage("11"),
    audio:
      "/media/audio/learn/specific-purposes/everyday-activities/section-1-starting-the-day/unit-3-taking-a-shower/dry-hair.mp3",
    alt: "Eric dries his hair with a hair dryer.",
  },
  {
    id: "brush-hair",
    sentence: "He brushes his hair.",
    translation: "Ele escova o cabelo.",
    image: showerImage("12"),
    audio:
      "/media/audio/learn/specific-purposes/everyday-activities/section-1-starting-the-day/unit-3-taking-a-shower/brush-hair.mp3",
    alt: "Eric brushes his hair in front of a mirror.",
  },
  {
    id: "put-on-deodorant",
    sentence: "He puts on deodorant.",
    translation: "Ele passa desodorante.",
    image: showerImage("13"),
    audio:
      "/media/audio/learn/specific-purposes/everyday-activities/section-1-starting-the-day/unit-3-taking-a-shower/put-on-deodorant.mp3",
    alt: "Eric applies deodorant under his arm.",
  },
];

/** Fill in the blanks: só os verbos de cada passo ficam em lacuna. */
export const showerVerbBlanks = {
  instruction: "Complete the shower routine with the verbs in the box.",
  blocks: [
    {
      block: [
        { text: "Eric " },
        { blank: "turns" },
        { text: " on the water." },
      ],
    },
    {
      block: [{ text: "He " }, { blank: "takes" }, { text: " a shower." }],
    },
    {
      block: [
        { text: "He " },
        { blank: "washes" },
        { text: " his hair with shampoo." },
      ],
    },
    {
      block: [
        { text: "He " },
        { blank: "washes" },
        { text: " his body with soap." },
      ],
    },
    {
      block: [{ text: "He " }, { blank: "rinses" }, { text: " off." }],
    },
    {
      block: [{ text: "He " }, { blank: "turns" }, { text: " off the water." }],
    },
    {
      block: [
        { text: "He " },
        { blank: "steps" },
        { text: " out of the shower." },
      ],
    },
    {
      block: [
        { text: "He " },
        { blank: "dries" },
        { text: " himself with a towel." },
      ],
    },
    {
      block: [{ text: "Then, he " }, { blank: "shaves" }, { text: "." }],
    },
    {
      block: [
        { text: "He " },
        { blank: "dries" },
        { text: " his hair with a hair dryer." },
      ],
    },
    {
      block: [{ text: "He " }, { blank: "brushes" }, { text: " his hair." }],
    },
    {
      block: [{ text: "He " }, { blank: "puts" }, { text: " on deodorant." }],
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
] as const;
