import type { Song } from "../types";

const plea = ["Won't you come and save me, save me?", "Você não vem me salvar, me salvar?"];

const chorus = [
  ["Feed my eyes, can you sew them shut?", "Alimente meus olhos. Você consegue costurá-los para fechá-los?"],
  ["Jesus Christ, deny your maker", "Jesus Cristo, negue seu criador"],
  ["He who tries, will be wasted", "Quem tentar será destruído"],
  ["Oh, feed my eyes, now you’ve sewn them shut", "Oh, alimente meus olhos. Agora você os fechou com pontos"],
];

export const manInTheBoxLyrics = [
  ["I’m the man in the box, buried in my pit", "Sou o homem na caixa, enterrado na minha própria cova"],
  plea,
  ...chorus,
  ["I’m the dog who gets beat, shove my nose in spit", "Sou o cachorro que apanha. Esfregue meu focinho em cuspe"],
  plea,
  ...chorus,
  ...chorus,
].map(([english, portuguese]) => ({ english, portuguese }));

export const manInTheBox: Song = {
  slug: "man-in-the-box",
  title: "Man in the Box",
  album: "Facelift",
  year: 1990,
  youtubeUrl: "https://www.youtube.com/watch?v=TAqZb52sgpU",
  lines: manInTheBoxLyrics,
  choiceExercise: [
    {
      lineIndex: 0,
      startSeconds: 30.1,
      endSeconds: 45,
      text: [
        "I’m the man in the box, buried in my pit",
        "Sou o homem na caixa, enterrado na minha própria cova",
      ],
    },
    {
      lineIndex: 1,
      startSeconds: 48.1,
      endSeconds: 65.9,
      text: [
        "Won't you come and save me, save me?",
        "Você não vem me salvar, me salvar?",
      ],
    },
    {
      lineIndex: 2,
      startSeconds: 65.9,
      endSeconds: 74.65,
      text: [
        "Feed my eyes, can you sew them shut?",
        "Alimente meus olhos. Você consegue costurá-los para fechá-los?",
      ],
    },
    {
      lineIndex: 3,
      startSeconds: 74.65,
      endSeconds: 83.25,
      text: [
        "Jesus Christ, deny your maker",
        "Jesus Cristo, negue seu criador",
      ],
    },
    {
      lineIndex: 4,
      startSeconds: 83.25,
      endSeconds: 91.45,
      text: [
        "He who tries, will be wasted",
        "Quem tentar será destruído",
      ],
    },
    {
      lineIndex: 5,
      startSeconds: 91.45,
      endSeconds: 101,
      text: [
        "Oh, feed my eyes, now you’ve sewn them shut",
        "Oh, alimente meus olhos. Agora você os fechou com pontos",
      ],
    },
    {
      lineIndex: 6,
      startSeconds: 110.1,
      endSeconds: 124.8,
      text: [
        "I’m the dog who gets beat, shove my nose in spit",
        "Sou o cachorro que apanha. Esfregue meu focinho em cuspe",
      ],
    },
    {
      lineIndex: 7,
      startSeconds: 127.6,
      endSeconds: 144.9,
      text: [
        "Won't you come and save me, save me?",
        "Você não vem me salvar, me salvar?",
      ],
    },
    {
      lineIndex: 8,
      startSeconds: 144.9,
      endSeconds: 153.85,
      text: [
        "Feed my eyes, can you sew them shut?",
        "Alimente meus olhos. Você consegue costurá-los para fechá-los?",
      ],
    },
    {
      lineIndex: 9,
      startSeconds: 153.85,
      endSeconds: 162.35,
      text: [
        "Jesus Christ, deny your maker",
        "Jesus Cristo, negue seu criador",
      ],
    },
    {
      lineIndex: 10,
      startSeconds: 162.35,
      endSeconds: 170.45,
      text: [
        "He who tries, will be wasted",
        "Quem tentar será destruído",
      ],
    },
    {
      lineIndex: 11,
      startSeconds: 170.45,
      endSeconds: 180.5,
      text: [
        "Oh, feed my eyes, now you’ve sewn them shut",
        "Oh, alimente meus olhos. Agora você os fechou com pontos",
      ],
    },
    {
      lineIndex: 12,
      startSeconds: 215,
      endSeconds: 223.55,
      text: [
        "Feed my eyes, can you sew them shut?",
        "Alimente meus olhos. Você consegue costurá-los para fechá-los?",
      ],
    },
    {
      lineIndex: 13,
      startSeconds: 223.55,
      endSeconds: 231.95,
      text: [
        "Jesus Christ, deny your maker",
        "Jesus Cristo, negue seu criador",
      ],
    },
    {
      lineIndex: 14,
      startSeconds: 231.95,
      endSeconds: 240.15,
      text: [
        "He who tries, will be wasted",
        "Quem tentar será destruído",
      ],
    },
    {
      lineIndex: 15,
      startSeconds: 240.15,
      endSeconds: 250,
      text: [
        "Oh, feed my eyes, now you’ve sewn them shut",
        "Oh, alimente meus olhos. Agora você os fechou com pontos",
      ],
    },
  ],
};
