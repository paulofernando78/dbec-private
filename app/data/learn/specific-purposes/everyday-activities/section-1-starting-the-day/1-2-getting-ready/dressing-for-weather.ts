export const hotWeatherAudio =
  "unit-1-starting-the-day/1-2-getting-ready/lesson-1-2-4-dressing-for-weather/hot";
export const coldWeatherAudio =
  "unit-1-starting-the-day/1-2-getting-ready/lesson-1-2-4-dressing-for-weather/cold";

export type WeatherDressingStep = {
  id: string;
  sentence: string;
  translation: string;
  image?: string;
  alt?: string;
};

export const hotWeatherSteps: WeatherDressingStep[] = [
  {
    id: "01-short-sleeved-shirt",
    sentence: "...a short-sleeved cotton shirt,...",
    translation: "...uma camisa de algodão de manga curta...",
  },
  {
    id: "02-cotton-shorts",
    sentence: "...and a pair of cotton shorts.",
    translation: "...e um shorts de algodão.",
  },
  {
    id: "03-barefoot-indoors",
    sentence: "She goes barefoot indoors...",
    translation: "Ela anda descalça dentro de casa...",
  },
  {
    id: "04-sandals-outdoors",
    sentence: "...and wears sandals outdoors.",
    translation: "...e usa sandálias ao ar livre.",
  },
];

export const coldWeatherSteps: WeatherDressingStep[] = [
  {
    id: "01-long-sleeved-shirt",
    sentence: "...a long-sleeved shirt,...",
    translation: "...uma camisa de manga longa...",
  },
  {
    id: "02-wool-sweater",
    sentence: "...a wool sweater,...",
    translation: "...um suéter de lã...",
  },
  {
    id: "03-long-pants",
    sentence: "...long pants,...",
    translation: "...calça comprida...",
  },
  {
    id: "04-wool-socks",
    sentence: "...and thick wool socks.",
    translation: "...e meias grossas de lã.",
  },
  {
    id: "05-heavy-coat",
    sentence: "Before going outdoors, she puts on a heavy coat...",
    translation: "Antes de sair, ela veste um casaco pesado...",
  },
  {
    id: "06-gloves-mittens",
    sentence: "...and some gloves or mittens.",
    translation: "...e luvas ou luvas sem dedos.",
  },
  {
    id: "07-scarf",
    sentence: "She wraps a scarf around her neck...",
    translation: "Ela enrola um cachecol no pescoço...",
  },
  {
    id: "08-hat",
    sentence: "...and puts on a hat...",
    translation: "...e coloca um chapéu...",
  },
  {
    id: "09-boots",
    sentence: "...and some boots.",
    translation: "...e botas.",
  },
];
