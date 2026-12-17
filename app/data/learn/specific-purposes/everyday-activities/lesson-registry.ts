import type { EverydayLessonConfig } from "@/components/content/EverydayLesson";
import {
  BrushingListenExtras,
  GettingDressedLauraSection,
  GettingDressedListenExtras,
  LocationsPractice,
  WeatherColdSection,
  WeatherHotListenExtras,
} from "@/components/content/EverydayLessonExtras";
import {
  morningQuestions,
  morningSpecialAttention,
  morningSteps,
  morningVerbBlanks,
  morningVocabulary,
} from "@/data/learn/specific-purposes/everyday-activities/section-1-starting-the-day/1-1-getting-up/waking-up";
import {
  bedQuestions,
  bedSpecialAttention,
  bedSteps,
  bedVerbBlanks,
  bedVocabulary,
} from "@/data/learn/specific-purposes/everyday-activities/section-1-starting-the-day/1-1-getting-up/making-the-bed";
import {
  showerQuestions,
  showerSteps,
  showerVerbBlanks,
} from "@/data/learn/specific-purposes/everyday-activities/section-1-starting-the-day/1-2-getting-ready/taking-a-shower";
import {
  brushingSteps,
  brushingVerbBlanks,
} from "@/data/learn/specific-purposes/everyday-activities/section-1-starting-the-day/1-2-getting-ready/brushing-your-teeth-flossing";
import {
  gettingDressedManAudio,
  gettingDressedSteps,
  gettingDressedVerbBlanks,
  gettingDressedVocabulary,
  lauraDressingSteps,
  lauraDressingVerbBlanks,
} from "@/data/learn/specific-purposes/everyday-activities/section-1-starting-the-day/1-2-getting-ready/getting-dressed";
import {
  hotWeatherAudio,
  hotWeatherSteps,
} from "@/data/learn/specific-purposes/everyday-activities/section-1-starting-the-day/1-2-getting-ready/dressing-for-weather";

const wakingUp: EverydayLessonConfig = {
  href: "/everyday-activities/waking-up",
  description:
    "Acompanhe Eric desde o despertador até ele se preparar para o banho.",
  sections: [
    {
      type: "key-vocabulary",
      groups: [{ heading: "Nouns", words: morningVocabulary.nouns }],
    },
    {
      type: "listen",
      folder:
        "unit-1-starting-the-day/1-1-getting-up/lesson-1-1-1-waking-up",
      steps: morningSteps,
    },
    {
      type: "listen-steps",
      folder:
        "unit-1-starting-the-day/1-1-getting-up/lesson-1-1-1-waking-up",
      steps: morningSteps,
    },
    { type: "special-attention", notes: morningSpecialAttention },
    {
      type: "practice",
      steps: morningSteps,
      verbs: morningVerbBlanks,
      sequenceTitle: "Put the morning routine in order",
      practiceId: "practice",
    },
    { type: "retell", steps: morningSteps, id: "retell-the-steps" },
    { type: "questions", questions: morningQuestions },
  ],
};

const makingTheBed: EverydayLessonConfig = {
  href: "/everyday-activities/making-the-bed",
  description: "Acompanhe Eric arrumando a cama, um gesto de cada vez.",
  sections: [
    {
      type: "key-vocabulary",
      groups: [{ heading: "Nouns", words: bedVocabulary.nouns }],
    },
    {
      type: "listen",
      folder:
        "unit-1-starting-the-day/1-1-getting-up/lesson-1-1-2-making-a-bed",
      steps: bedSteps,
    },
    {
      type: "listen-steps",
      folder:
        "unit-1-starting-the-day/1-1-getting-up/lesson-1-1-2-making-a-bed",
      steps: bedSteps,
    },
    { type: "special-attention", notes: bedSpecialAttention },
    {
      type: "practice",
      steps: bedSteps,
      verbs: bedVerbBlanks,
      sequenceTitle: "Put the bed-making steps in order",
      sequenceInstruction:
        "Drag the pictures into the order of Eric’s bed-making routine.",
      practiceId: "practice",
    },
    { type: "retell", steps: bedSteps, id: "retell-the-steps" },
    { type: "questions", questions: bedQuestions },
  ],
};

const takingAShower: EverydayLessonConfig = {
  href: "/everyday-activities/taking-a-shower",
  description:
    "Acompanhe Eric tomando banho e se preparando depois, uma ação de cada vez.",
  sections: [
    {
      type: "listen",
      folder:
        "unit-1-starting-the-day/1-2-getting-ready/lesson-1-2-1-taking-a-shower",
      steps: showerSteps,
    },
    {
      type: "listen-steps",
      folder:
        "unit-1-starting-the-day/1-2-getting-ready/lesson-1-2-1-taking-a-shower",
      steps: showerSteps,
    },
    {
      type: "practice",
      steps: showerSteps,
      verbs: showerVerbBlanks,
      sequenceTitle: "Put the shower routine in order",
      practiceId: "practice",
    },
    { type: "retell", steps: showerSteps, id: "retell-the-steps" },
    { type: "questions", questions: showerQuestions },
  ],
};

const brushingYourTeethFlossing: EverydayLessonConfig = {
  href: "/everyday-activities/brushing-your-teeth-flossing",
  description:
    "Acompanhe Eric escovando os dentes e usando fio dental, uma ação de cada vez.",
  sections: [
    {
      type: "listen",
      folder:
        "unit-1-starting-the-day/1-2-getting-ready/lesson-1-2-2-brushing-your-teeth-flossing",
      steps: brushingSteps,
    },
    {
      type: "listen-steps",
      folder:
        "unit-1-starting-the-day/1-2-getting-ready/lesson-1-2-2-brushing-your-teeth-flossing",
      steps: brushingSteps,
      after: BrushingListenExtras,
    },
    {
      type: "practice",
      steps: brushingSteps,
      verbs: brushingVerbBlanks,
      sequenceTitle: "Put the brushing routine in order",
      practiceId: "practice",
    },
    { type: "retell", steps: brushingSteps, id: "retell-the-steps" },
    { type: "skeleton", id: "questions" },
  ],
};

const gettingDressed: EverydayLessonConfig = {
  href: "/everyday-activities/getting-dressed",
  description:
    "Acompanhe Eric e Laura se vestindo depois da rotina de higiene: a roupa de trabalho, a roupa de festa e um visual casual.",
  sections: [
    {
      type: "key-vocabulary",
      groups: [
        { heading: "Nouns", words: gettingDressedVocabulary.nouns },
      ],
    },
    {
      type: "listen",
      folder: gettingDressedManAudio,
      steps: gettingDressedSteps,
      title: "Eric’s Routine",
      description:
        "Eric veste-se uma peça de cada vez, da roupa interior ao colarinho da camisa.",
    },
    {
      type: "listen-steps",
      folder: gettingDressedManAudio,
      steps: gettingDressedSteps,
      after: GettingDressedListenExtras,
    },
    {
      type: "practice",
      steps: gettingDressedSteps,
      verbs: gettingDressedVerbBlanks,
      sequenceTitle: "Put Eric’s dressing routine in order",
      practiceId: "practice",
    },
    { type: "retell", steps: gettingDressedSteps, id: "retell-the-steps" },
    {
      type: "custom",
      component: GettingDressedLauraSection,
      slug: "laura",
      label: "Laura’s Routine",
    },
    {
      type: "practice",
      steps: lauraDressingSteps,
      verbs: lauraDressingVerbBlanks,
      sequenceTitle: "Put Laura’s work outfit routine in order",
      slug: "laura-practice",
      label: "Laura’s Practice",
    },
    { type: "skeleton", id: "questions" },
  ],
};

const dressingForWeather: EverydayLessonConfig = {
  href: "/everyday-activities/dressing-for-weather",
  description:
    "Aprenda como descrever roupas leves para o calor e roupas pesadas para o frio.",
  sections: [
    {
      type: "listen",
      folder: hotWeatherAudio,
      steps: hotWeatherSteps,
      title: "Dressing for Hot Weather",
      description: "If it’s hot, Pam wears light clothes:",
    },
    {
      type: "listen-steps",
      folder: hotWeatherAudio,
      steps: hotWeatherSteps,
      variant: "weather",
      columns: 4,
      after: WeatherHotListenExtras,
    },
    {
      type: "custom",
      component: WeatherColdSection,
      slug: "cold-weather",
      label: "Dressing for Cold Weather",
    },
    { type: "skeleton", id: "practice" },
    { type: "skeleton", id: "retell-the-steps" },
    { type: "skeleton", id: "questions" },
  ],
};

const locations: EverydayLessonConfig = {
  href: "/everyday-activities/locations",
  description:
    "Mapa da cidade do Eric e da Laura: as casas, o escritório, a biblioteca, o internet café e o parque.",
  sections: [
    { type: "skeleton", id: "listen" },
    { type: "skeleton", id: "listen-steps" },
    {
      type: "custom",
      component: LocationsPractice,
      slug: "practice",
      label: "Practice",
    },
    { type: "skeleton", id: "retell-the-steps" },
    { type: "skeleton", id: "questions" },
  ],
};

export const everydayLessonRegistry: Record<string, EverydayLessonConfig> = {
  "waking-up": wakingUp,
  "making-the-bed": makingTheBed,
  "taking-a-shower": takingAShower,
  "brushing-your-teeth-flossing": brushingYourTeethFlossing,
  "getting-dressed": gettingDressed,
  "dressing-for-weather": dressingForWeather,
  locations,
};
