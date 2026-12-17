export type BedStep = {
  id: string;
  sentence: string;
  translation: string;
  /**
   * Ilustração da ação, nomeada apenas pelo número do passo na página.
   * O caminho definitivo é
   * `/media/images/learn/specific-purposes/everyday-activities/unit-1-starting-the-day/1-1-getting-up/lesson-1-1-2-making-a-bed/{numero}.avif?v=1`.
   */
  image: string;
  alt: string;
};

const bedImage = (number: string, version = "6") =>
  `/media/images/learn/specific-purposes/everyday-activities/unit-1-starting-the-day/1-1-getting-up/lesson-1-1-2-making-a-bed/${number}.avif?v=${version}`;

/** Making the Bed: a sequência de arrumar a cama, um gesto por passo. */
export const bedVocabulary = {
  nouns: [
    "bed",
    "bedspread",
    "blanket",
    "bottom",
    "foot",
    "head",
    "mattress",
    "pillow",
    "sheet",
    "top",
  ],
} as const;

export const bedSpecialAttention = [
  {
    english: "To pull something tight is to pull it until it is tight.",
    portuguese:
      "Puxar algo para deixá-lo esticado é continuar puxando até que fique esticado.",
  },
  {
    english:
      "When you lie on a bed, you put your head near the head of the bed and your feet near the foot of the bed.",
    portuguese:
      "Quando você se deita, deixa a cabeça perto da cabeceira e os pés na parte oposta da cama.",
  },
  {
    english: "A pillow goes inside a pillowcase.",
    portuguese: "Um travesseiro fica dentro de uma fronha.",
  },
  {
    english:
      "The corners of a fitted sheet are made to fit over the corners of a mattress. Fitted sheets are used only as bottom sheets, not as top sheets.",
    portuguese:
      "Os cantos do lençol com elástico são feitos para se ajustar aos cantos do colchão. Esse tipo de lençol é usado apenas por baixo, não como lençol de cima.",
  },
  {
    english: "You smooth out a sheet by removing wrinkles.",
    portuguese: "Você alisa um lençol removendo as rugas.",
  },
] as const;

export const bedSteps: BedStep[] = [
  {
    id: "put-bottom-sheet",
    sentence: "Eric puts a bottom sheet on the mattress.",
    translation: "Ele coloca o lençol de baixo no colchão.",
    image: bedImage("01"),
    alt: "Eric lays a white bottom sheet over the mattress.",
  },
  {
    id: "fitted-sheet",
    sentence: "If he has a fitted sheet, he slips it over the mattress.",
    translation: "Se o lençol tem elástico, ele o encaixa no colchão.",
    image: bedImage("02"),
    alt: "Eric pulls the elastic corner of a white fitted sheet over the mattress.",
  },
  {
    id: "flat-sheet",
    sentence: "If he has a flat sheet, he tucks it under the mattress.",
    translation: "Se o lençol é liso, ele o prende sob o colchão.",
    image: bedImage("03"),
    alt: "Eric tucks a flat sheet under the corner of the mattress.",
  },
  {
    id: "tuck-top-sheet",
    sentence:
      "Then, he tucks the top sheet under the mattress at the foot of the bed.",
    translation:
      "Depois, ele prende o lençol de cima sob o colchão, aos pés da cama.",
    image: bedImage("04"),
    alt: "Eric pushes the top sheet under the mattress at the foot of the bed.",
  },
  {
    id: "pull-top-sheet-tight",
    sentence: "He pulls the top sheet tight,...",
    translation: "Ele estica bem o lençol de cima,...",
    image: bedImage("05"),
    alt: "Eric pulls the top sheet tight with both hands.",
  },
  {
    id: "spread-blanket",
    sentence: "...and spreads a blanket over the bed, ...",
    translation: "...e estende um cobertor sobre a cama, ...",
    image: bedImage("06"),
    alt: "Eric spreads a blue striped blanket over the bed.",
  },
  {
    id: "smooth-blanket",
    sentence: "...and smooths it out.",
    translation: "...e alisa o cobertor.",
    image: bedImage("07", "1"),
    alt: "Eric smooths the blanket flat over the bed.",
  },
  {
    id: "spread-bedspread",
    sentence: "He spreads a bedspread over the bed.",
    translation: "Ele estende uma colcha sobre a cama.",
    image: bedImage("08", "1"),
    alt: "Eric shakes a bedspread open over the bed.",
  },
  {
    id: "fluff-pillows",
    sentence: "He fluffs up the pillows...",
    translation: "Ele afofa os travesseiros...",
    image: bedImage("09", "1"),
    alt: "Eric fluffs a white pillow in both hands.",
  },
  {
    id: "lay-pillows",
    sentence: "...and lays them at the head of the bed.",
    translation: "...e os coloca na cabeceira da cama.",
    image: bedImage("10", "1"),
    alt: "Eric lays a pillow at the head of the bed.",
  },
  {
    id: "pull-bedspread",
    sentence: "He pulls the bedspread over the pillows...",
    translation: "Ele puxa a colcha sobre os travesseiros...",
    image: bedImage("11", "1"),
    alt: "Eric pulls the bedspread over the pillows.",
  },
  {
    id: "smooth-bedspread",
    sentence: "...and smooths it out.",
    translation: "...e ele alisa a colcha.",
    image: bedImage("12", "1"),
    alt: "Eric smooths the bedspread over the pillows.",
  },
];

/** Fill in the blanks: completar os verbos das etapas de arrumar a cama. */
export const bedVerbBlanks = {
  instruction: "Complete the bed-making routine with the verbs in the box.",
  blocks: [
    {
      block: [
        { text: "Eric " },
        { blank: "puts" },
        { text: " a bottom sheet on the mattress." },
      ],
    },
    {
      block: [
        { text: "If he " },
        { blank: "has" },
        { text: " a fitted sheet, he " },
        { blank: "slips" },
        { text: " it over the mattress." },
      ],
    },
    {
      block: [
        { text: "If he has a flat sheet, he " },
        { blank: "tucks" },
        { text: " it under the mattress." },
      ],
    },
    {
      block: [
        { text: "Then, he " },
        { blank: "tucks" },
        { text: " the top sheet under the mattress at the foot of the bed." },
      ],
    },
    {
      block: [
        { text: "He " },
        { blank: "pulls" },
        { text: " the top sheet tight,..." },
      ],
    },
    {
      block: [
        { text: "...and " },
        { blank: "spreads" },
        { text: " a blanket over the bed, ..." },
      ],
    },
    {
      block: [
        { text: "...and " },
        { blank: "smooths" },
        { text: " it out." },
      ],
    },
    {
      block: [
        { text: "He " },
        { blank: "spreads" },
        { text: " a bedspread over the bed." },
      ],
    },
    {
      block: [
        { text: "He " },
        { blank: "fluffs" },
        { text: " up the pillows..." },
      ],
    },
    {
      block: [
        { text: "...and " },
        { blank: "lays" },
        { text: " them at the head of the bed." },
      ],
    },
    {
      block: [
        { text: "He " },
        { blank: "pulls" },
        { text: " the bedspread over the pillows..." },
      ],
    },
    {
      block: [
        { text: "...and " },
        { blank: "smooths" },
        { text: " it out." },
      ],
    },
  ],
};

export const bedQuestions = [
  {
    english: "Do you make your bed every day?",
    portuguese: "Você arruma sua cama todos os dias?",
  },
] as const;

/** Get Ready: uma imagem da cena e as perguntas de conversa (Discuss). */
export const bedGetReady = [
  {
    image: bedImage("01"),
    quote: "",
    discuss: {
      interaction: ["pairs"] as const,
      questions: [
        {
          prompt: "Do you make your bed every day?",
          support: ["Yes, I make my bed every morning after breakfast."],
        },
      ],
    },
  },
] as const;