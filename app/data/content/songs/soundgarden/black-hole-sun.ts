import type { Song } from "../types";

const sun = ["Black hole sun", "Sol buraco negro"];
const come = ["Won't you come", "Você não vem"];
const rain = ["And wash away the rain?", "E leva embora a chuva?"];
const backingVocal = ["Won't you come (Black hole sun, black hole sun)", "Você não vem (Sol buraco negro, sol buraco negro)"];
const chorus = [sun, come, rain, sun, come];

export const blackHoleSunLyrics = [
  ["In my eyes", "Aos meus olhos"],
  ["Indisposed", "Indisposto"],
  ["In disguises no one knows", "Sob disfarces que ninguém conhece"],
  ["Hides the face, lies the snake", "O rosto se esconde, a serpente jaz"],
  ["And the sun in my disgrace", "E o sol, na minha desgraça"],
  ["Boiling heat, summer stench", "Calor escaldante, fedor de verão"],
  ["Neath the black, the sky looks dead", "Sob a escuridão, o céu parece morto"],
  ["Call my name through the cream", "Chame meu nome através do creme"],
  ["And I'll hear you scream again", "E vou ouvir você gritar de novo"],
  ...chorus,
  come,
  come,
  ["Stuttering, cold and damp", "Gaguejando, frio e úmido"],
  ["Steal the warm wind, tired friend", "Roube o vento quente, amigo cansado"],
  ["Times are gone for honest men", "O tempo passou para os homens honestos"],
  ["And sometimes far too long for snakes", "E às vezes tempo demais para as serpentes"],
  ["In my shoes, a walking sleep", "No meu lugar, andando adormecido"],
  ["And my youth, I pray to keep", "E pela minha juventude, rezo para conservá-la"],
  ["Heaven sent hell away", "O céu mandou o inferno pra longe"],
  ["No one sings like you anymore", "Ninguém mais canta como você"],
  ...chorus,
  come,
  ...chorus,
  backingVocal,
  backingVocal,
  backingVocal,
  ["Won't you come? (Black hole sun, black hole sun)", "Você não vem? (Sol buraco negro, sol buraco negro)"],
  ["Hang my head", "Abaixo a cabeça"],
  ["Drown my fear", "Afogo meu medo"],
  ["Till you all just disappear", "Até que vocês todos simplesmente desapareçam"],
  ...chorus,
  come,
  ...chorus,
  backingVocal,
  backingVocal,
  backingVocal,
  backingVocal,
  backingVocal,
  backingVocal,
  come,
  come,
].map(([english, portuguese]) => ({ english, portuguese }));

export const blackHoleSun: Song = {
  slug: "black-hole-sun",
  title: "Black Hole Sun",
  album: "Superunknown",
  year: 1994,
  youtubeUrl: "https://www.youtube.com/watch?v=3mbBbFH9fAg",
  locked: true,
  lines: blackHoleSunLyrics,
  choiceExercise: [
    {
      lineIndex: 0,
      startSeconds: 16.55,
      endSeconds: 18.79,
      text: [
        "In my eyes",
        "Aos meus olhos",
      ],
    },
    {
      lineIndex: 1,
      startSeconds: 18.91,
      endSeconds: 21.26,
      text: [
        "Indisposed",
        "Indisposto",
      ],
    },
    {
      lineIndex: 2,
      startSeconds: 21.38,
      endSeconds: 25.45,
      text: [
        "In disguises no one knows",
        "Sob disfarces que ninguém conhece",
      ],
    },
    {
      lineIndex: 3,
      startSeconds: 25.57,
      endSeconds: 30.11,
      text: [
        "Hides the face, lies the snake",
        "O rosto se esconde, a serpente jaz",
      ],
    },
    {
      lineIndex: 4,
      startSeconds: 30.23,
      endSeconds: 34.7,
      text: [
        "And the sun in my disgrace",
        "E o sol, na minha desgraça",
      ],
    },
    {
      lineIndex: 5,
      startSeconds: 34.82,
      endSeconds: 39.67,
      text: [
        "Boiling heat, summer stench",
        "Calor escaldante, fedor de verão",
      ],
    },
    {
      lineIndex: 6,
      startSeconds: 39.79,
      endSeconds: 43.39,
      text: [
        "Neath the black, the sky looks dead",
        "Sob a escuridão, o céu parece morto",
      ],
    },
    {
      lineIndex: 7,
      startSeconds: 43.51,
      endSeconds: 48.15,
      text: [
        "Call my name through the cream",
        "Chame meu nome através do creme",
      ],
    },
    {
      lineIndex: 8,
      startSeconds: 48.27,
      endSeconds: 54.93,
      text: [
        "And I'll hear you scream again",
        "E vou ouvir você gritar de novo",
      ],
    },
    {
      lineIndex: 9,
      startSeconds: 55.05,
      endSeconds: 57.4,
      text: [
        "Black hole sun",
        "Sol buraco negro",
      ],
    },
    {
      lineIndex: 10,
      startSeconds: 57.52,
      endSeconds: 60.7,
      text: [
        "Won't you come",
        "Você não vem",
      ],
    },
    {
      lineIndex: 11,
      startSeconds: 60.82,
      endSeconds: 64.06,
      text: [
        "And wash away the rain?",
        "E leva embora a chuva?",
      ],
    },
    {
      lineIndex: 12,
      startSeconds: 64.18,
      endSeconds: 66.37,
      text: [
        "Black hole sun",
        "Sol buraco negro",
      ],
    },
    {
      lineIndex: 13,
      startSeconds: 66.49,
      endSeconds: 68.29,
      text: [
        "Won't you come",
        "Você não vem",
      ],
    },
    {
      lineIndex: 14,
      startSeconds: 68.41,
      endSeconds: 71.31,
      text: [
        "Won't you come",
        "Você não vem",
      ],
    },
    {
      lineIndex: 15,
      startSeconds: 71.43,
      endSeconds: 75.94,
      text: [
        "Won't you come",
        "Você não vem",
      ],
    },
    {
      lineIndex: 16,
      startSeconds: 76.06,
      endSeconds: 80.57,
      text: [
        "Stuttering, cold and damp",
        "Gaguejando, frio e úmido",
      ],
    },
    {
      lineIndex: 17,
      startSeconds: 80.69,
      endSeconds: 84.6,
      text: [
        "Steal the warm wind, tired friend",
        "Roube o vento quente, amigo cansado",
      ],
    },
    {
      lineIndex: 18,
      startSeconds: 84.72,
      endSeconds: 88.76,
      text: [
        "Times are gone for honest men",
        "O tempo passou para os homens honestos",
      ],
    },
    {
      lineIndex: 19,
      startSeconds: 88.88,
      endSeconds: 93.94,
      text: [
        "And sometimes far too long for snakes",
        "E às vezes tempo demais para as serpentes",
      ],
    },
    {
      lineIndex: 20,
      startSeconds: 94.06,
      endSeconds: 98.61,
      text: [
        "In my shoes, a walking sleep",
        "No meu lugar, andando adormecido",
      ],
    },
    {
      lineIndex: 21,
      startSeconds: 98.73,
      endSeconds: 102.62,
      text: [
        "And my youth, I pray to keep",
        "E pela minha juventude, rezo para conservá-la",
      ],
    },
    {
      lineIndex: 22,
      startSeconds: 102.74,
      endSeconds: 107.13,
      text: [
        "Heaven sent hell away",
        "O céu mandou o inferno pra longe",
      ],
    },
    {
      lineIndex: 23,
      startSeconds: 107.25,
      endSeconds: 113.97,
      text: [
        "No one sings like you anymore",
        "Ninguém mais canta como você",
      ],
    },
    {
      lineIndex: 24,
      startSeconds: 114.09,
      endSeconds: 116.36,
      text: [
        "Black hole sun",
        "Sol buraco negro",
      ],
    },
    {
      lineIndex: 25,
      startSeconds: 116.48,
      endSeconds: 119.31,
      text: [
        "Won't you come",
        "Você não vem",
      ],
    },
    {
      lineIndex: 26,
      startSeconds: 119.43,
      endSeconds: 123.24,
      text: [
        "And wash away the rain?",
        "E leva embora a chuva?",
      ],
    },
    {
      lineIndex: 27,
      startSeconds: 123.36,
      endSeconds: 125.28,
      text: [
        "Black hole sun",
        "Sol buraco negro",
      ],
    },
    {
      lineIndex: 28,
      startSeconds: 125.4,
      endSeconds: 127.45,
      text: [
        "Won't you come",
        "Você não vem",
      ],
    },
    {
      lineIndex: 29,
      startSeconds: 127.57,
      endSeconds: 132.36,
      text: [
        "Won't you come",
        "Você não vem",
      ],
    },
    {
      lineIndex: 30,
      startSeconds: 132.48,
      endSeconds: 134.5,
      text: [
        "Black hole sun",
        "Sol buraco negro",
      ],
    },
    {
      lineIndex: 31,
      startSeconds: 134.62,
      endSeconds: 137.76,
      text: [
        "Won't you come",
        "Você não vem",
      ],
    },
    {
      lineIndex: 32,
      startSeconds: 137.88,
      endSeconds: 141.28,
      text: [
        "And wash away the rain?",
        "E leva embora a chuva?",
      ],
    },
    {
      lineIndex: 33,
      startSeconds: 141.4,
      endSeconds: 143.33,
      text: [
        "Black hole sun",
        "Sol buraco negro",
      ],
    },
    {
      lineIndex: 34,
      startSeconds: 143.45,
      endSeconds: 145.32,
      text: [
        "Won't you come",
        "Você não vem",
      ],
    },
    {
      lineIndex: 35,
      startSeconds: 145.44,
      endSeconds: 152.93,
      text: [
        "Won't you come (Black hole sun, black hole sun)",
        "Você não vem (Sol buraco negro, sol buraco negro)",
      ],
    },
    {
      lineIndex: 36,
      startSeconds: 153.05,
      endSeconds: 159.15,
      text: [
        "Won't you come (Black hole sun, black hole sun)",
        "Você não vem (Sol buraco negro, sol buraco negro)",
      ],
    },
    {
      lineIndex: 37,
      startSeconds: 159.27,
      endSeconds: 165.95,
      text: [
        "Won't you come (Black hole sun, black hole sun)",
        "Você não vem (Sol buraco negro, sol buraco negro)",
      ],
    },
    {
      lineIndex: 38,
      startSeconds: 166.07,
      endSeconds: 170.9,
      text: [
        "Won't you come? (Black hole sun, black hole sun)",
        "Você não vem? (Sol buraco negro, sol buraco negro)",
      ],
    },
    {
      lineIndex: 39,
      startSeconds: 207.54,
      endSeconds: 209.85,
      text: [
        "Hang my head",
        "Abaixo a cabeça",
      ],
    },
    {
      lineIndex: 40,
      startSeconds: 209.97,
      endSeconds: 212.15,
      text: [
        "Drown my fear",
        "Afogo meu medo",
      ],
    },
    {
      lineIndex: 41,
      startSeconds: 212.27,
      endSeconds: 218.66,
      text: [
        "Till you all just disappear",
        "Até que vocês todos simplesmente desapareçam",
      ],
    },
    {
      lineIndex: 42,
      startSeconds: 218.78,
      endSeconds: 220.61,
      text: [
        "Black hole sun",
        "Sol buraco negro",
      ],
    },
    {
      lineIndex: 43,
      startSeconds: 220.73,
      endSeconds: 224.01,
      text: [
        "Won't you come",
        "Você não vem",
      ],
    },
    {
      lineIndex: 44,
      startSeconds: 224.13,
      endSeconds: 227.66,
      text: [
        "And wash away the rain?",
        "E leva embora a chuva?",
      ],
    },
    {
      lineIndex: 45,
      startSeconds: 227.78,
      endSeconds: 229.84,
      text: [
        "Black hole sun",
        "Sol buraco negro",
      ],
    },
    {
      lineIndex: 46,
      startSeconds: 229.96,
      endSeconds: 232.0,
      text: [
        "Won't you come",
        "Você não vem",
      ],
    },
    {
      lineIndex: 47,
      startSeconds: 232.12,
      endSeconds: 236.85,
      text: [
        "Won't you come",
        "Você não vem",
      ],
    },
    {
      lineIndex: 48,
      startSeconds: 236.97,
      endSeconds: 238.8,
      text: [
        "Black hole sun",
        "Sol buraco negro",
      ],
    },
    {
      lineIndex: 49,
      startSeconds: 238.92,
      endSeconds: 242.04,
      text: [
        "Won't you come",
        "Você não vem",
      ],
    },
    {
      lineIndex: 50,
      startSeconds: 242.16,
      endSeconds: 245.58,
      text: [
        "And wash away the rain?",
        "E leva embora a chuva?",
      ],
    },
    {
      lineIndex: 51,
      startSeconds: 245.7,
      endSeconds: 247.95,
      text: [
        "Black hole sun",
        "Sol buraco negro",
      ],
    },
    {
      lineIndex: 52,
      startSeconds: 248.07,
      endSeconds: 250.11,
      text: [
        "Won't you come",
        "Você não vem",
      ],
    },
    {
      lineIndex: 53,
      startSeconds: 250.23,
      endSeconds: 256.54,
      text: [
        "Won't you come (Black hole sun, black hole sun)",
        "Você não vem (Sol buraco negro, sol buraco negro)",
      ],
    },
    {
      lineIndex: 54,
      startSeconds: 256.66,
      endSeconds: 263.24,
      text: [
        "Won't you come (Black hole sun, black hole sun)",
        "Você não vem (Sol buraco negro, sol buraco negro)",
      ],
    },
    {
      lineIndex: 55,
      startSeconds: 263.36,
      endSeconds: 270.19,
      text: [
        "Won't you come (Black hole sun, black hole sun)",
        "Você não vem (Sol buraco negro, sol buraco negro)",
      ],
    },
    {
      lineIndex: 56,
      startSeconds: 270.31,
      endSeconds: 276.27,
      text: [
        "Won't you come (Black hole sun, black hole sun)",
        "Você não vem (Sol buraco negro, sol buraco negro)",
      ],
    },
    {
      lineIndex: 57,
      startSeconds: 276.39,
      endSeconds: 283.31,
      text: [
        "Won't you come (Black hole sun, black hole sun)",
        "Você não vem (Sol buraco negro, sol buraco negro)",
      ],
    },
    {
      lineIndex: 58,
      startSeconds: 283.43,
      endSeconds: 289.8,
      text: [
        "Won't you come (Black hole sun, black hole sun)",
        "Você não vem (Sol buraco negro, sol buraco negro)",
      ],
    },
    {
      lineIndex: 59,
      startSeconds: 289.92,
      endSeconds: 296.55,
      text: [
        "Won't you come",
        "Você não vem",
      ],
    },
    {
      lineIndex: 60,
      startSeconds: 296.67,
      endSeconds: 299.55,
      text: [
        "Won't you come",
        "Você não vem",
      ],
    },
  ],
};
