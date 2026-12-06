import type { Song } from "../types";

const chorus = [
  ["Whoa, we’re halfway there", "Uau, já chegamos à metade do caminho"],
  ["Whoa-oh, livin’ on a prayer", "Uau, vivendo de esperança"],
  ["Take my hand, we’ll make it, I swear", "Pegue minha mão, vamos conseguir, eu juro"],
  ["Whoa-oh, livin’ on a prayer", "Uau, vivendo de esperança"],
];

export const livinOnAPrayerLyrics = [
  ["Once upon a time, not so long ago", "Era uma vez, não faz muito tempo"],
  ["Tommy used to work on the docks; union’s been on strike", "Tommy trabalhava nas docas; o sindicato está em greve"],
  ["He’s down on his luck, it’s tough, so tough", "Ele está numa fase de azar; é difícil, muito difícil"],
  ["Gina works the diner all day, working for her man", "Gina trabalha o dia inteiro na lanchonete, por seu companheiro"],
  ["She brings home her pay for love, mmm, for love", "Ela leva o salário para casa por amor, por amor"],
  ["She says, “We’ve gotta hold on to what we’ve got", "Ela diz: “Temos que nos agarrar ao que temos"],
  ["It doesn’t make a difference if we make it or not", "Não faz diferença se vamos conseguir ou não"],
  ["We’ve got each other and that’s a lot for love", "Temos um ao outro, e isso já é muito para o amor"],
  ["We’ll give it a shot”", "Vamos tentar”"],
  ...chorus,
  ["Tommy’s got his six-string in hock, now he’s holding in", "Tommy penhorou seu violão; agora guarda para si"],
  ["What he used to make it talk, so tough, ooh, it’s tough", "O que antes fazia o instrumento cantar; é tão difícil"],
  ["Gina dreams of running away", "Gina sonha em fugir"],
  ["She cries in the night, Tommy whispers", "Ela chora à noite, e Tommy sussurra"],
  ["“Baby, it’s okay, someday”", "“Amor, vai ficar tudo bem, um dia”"],
  ["We’ve gotta hold on to what we’ve got", "Temos que nos agarrar ao que temos"],
  ["It doesn’t make a difference if we make it or not", "Não faz diferença se vamos conseguir ou não"],
  ["We’ve got each other and that’s a lot for love", "Temos um ao outro, e isso já é muito para o amor"],
  ["We’ll give it a shot", "Vamos tentar"],
  ...chorus,
  ["Livin’ on a prayer", "Vivendo de esperança"],
  ["Oh, we’ve gotta hold on, ready or not", "Ah, temos que aguentar firme, estejamos prontos ou não"],
  ["You live for the fight when that’s all that you’ve got", "Você vive para lutar quando é só isso que lhe resta"],
  ...chorus,
  ...chorus,
  ...chorus.slice(0, 2),
  ["Take my hand and we’ll make", "Pegue minha mão e vamos conseguir"],
].map(([english, portuguese]) => ({ english, portuguese }));

export const livinOnAPrayer: Song = {
  slug: "livin-on-a-prayer",
  title: "Livin’ on a Prayer",
  album: "Slippery When Wet",
  year: 1986,
  youtubeUrl: "https://www.youtube.com/watch?v=lDK9QqIzhwk",
  fadeOutSeconds: 1.2,
  choiceEndLineIndex: 33,
  lines: livinOnAPrayerLyrics,
  choiceExercise: [
    {
      lineIndex: 0,
      startSeconds: 38.6,
      endSeconds: 44.5,
      text: [
        "Once upon a time, not so long ago",
        "Era uma vez, não faz muito tempo",
      ],
    },
    {
      lineIndex: 1,
      startSeconds: 45.72,
      endSeconds: 52.3,
      text: [
        "Tommy used to work on the docks; union’s been on strike",
        "Tommy trabalhava nas docas; o sindicato está em greve",
      ],
    },
    {
      lineIndex: 2,
      startSeconds: 52.2,
      endSeconds: 60.2,
      text: [
        "He’s down on his luck, it’s tough, so tough",
        "Ele está numa fase de azar; é difícil, muito difícil",
      ],
    },
    {
      lineIndex: 3,
      startSeconds: 62.1,
      endSeconds: 68.1,
      text: [
        "Gina works the diner all day, working for her man",
        "Gina trabalha o dia inteiro na lanchonete, por seu companheiro",
      ],
    },
    {
      lineIndex: 4,
      startSeconds: 68.1,
      endSeconds: 76.8,
      text: [
        "She brings home her pay for love, mmm, for love",
        "Ela leva o salário para casa por amor, por amor",
      ],
    },
    {
      lineIndex: 5,
      startSeconds: 76.8,
      endSeconds: 82,
      text: [
        "She says, “We’ve gotta hold on to what we’ve got",
        "Ela diz: “Temos que nos agarrar ao que temos",
      ],
    },
    {
      lineIndex: 6,
      startSeconds: 82,
      endSeconds: 85.75,
      text: [
        "It doesn’t make a difference if we make it or not",
        "Não faz diferença se vamos conseguir ou não",
      ],
    },
    {
      lineIndex: 7,
      startSeconds: 85.7,
      endSeconds: 91.75,
      text: [
        "We’ve got each other and that’s a lot for love",
        "Temos um ao outro, e isso já é muito para o amor",
      ],
    },
    {
      lineIndex: 8,
      startSeconds: 91,
      endSeconds: 93.6,
      text: [
        "We’ll give it a shot”",
        "Vamos tentar”",
      ],
    },
    {
      lineIndex: 9,
      startSeconds: 93.6,
      endSeconds: 97.8,
      text: [
        "Whoa, we’re halfway there",
        "Uau, já chegamos à metade do caminho",
      ],
    },
    {
      lineIndex: 10,
      startSeconds: 97.8,
      endSeconds: 101.5,
      text: [
        "Whoa-oh, livin’ on a prayer",
        "Uau, vivendo de esperança",
      ],
    },
    {
      lineIndex: 11,
      startSeconds: 101.5,
      endSeconds: 105.6,
      text: [
        "Take my hand, we’ll make it, I swear",
        "Pegue minha mão, vamos conseguir, eu juro",
      ],
    },
    {
      lineIndex: 12,
      startSeconds: 105.5,
      endSeconds: 110.1,
      text: [
        "Whoa-oh, livin’ on a prayer",
        "Uau, vivendo de esperança",
      ],
    },
    {
      lineIndex: 13,
      startSeconds: 113,
      endSeconds: 119,
      text: [
        "Tommy’s got his six-string in hock, now he’s holding in",
        "Tommy penhorou seu violão; agora guarda para si",
      ],
    },
    {
      lineIndex: 14,
      startSeconds: 119,
      endSeconds: 128.15,
      text: [
        "What he used to make it talk, so tough, ooh, it’s tough",
        "O que antes fazia o instrumento cantar; é tão difícil",
      ],
    },
    {
      lineIndex: 15,
      startSeconds: 128.17,
      endSeconds: 132.2,
      text: [
        "Gina dreams of running away",
        "Gina sonha em fugir",
      ],
    },
    {
      lineIndex: 16,
      startSeconds: 132.2,
      endSeconds: 135.7,
      text: [
        "She cries in the night, Tommy whispers",
        "Ela chora à noite, e Tommy sussurra",
      ],
    },
    {
      lineIndex: 17,
      startSeconds: 135.7,
      endSeconds: 143,
      text: [
        "“Baby, it’s okay, someday”",
        "“Amor, vai ficar tudo bem, um dia”",
      ],
    },
    {
      lineIndex: 18,
      startSeconds: 143.5,
      endSeconds: 148.3,
      text: [
        "We’ve gotta hold on to what we’ve got",
        "Temos que nos agarrar ao que temos",
      ],
    },
    {
      lineIndex: 19,
      startSeconds: 148.3,
      endSeconds: 152,
      text: [
        "It doesn’t make a difference if we make it or not",
        "Não faz diferença se vamos conseguir ou não",
      ],
    },
    {
      lineIndex: 20,
      startSeconds: 152,
      endSeconds: 158,
      text: [
        "We’ve got each other and that’s a lot for love",
        "Temos um ao outro, e isso já é muito para o amor",
      ],
    },
    {
      lineIndex: 21,
      startSeconds: 158,
      endSeconds: 160.1,
      text: [
        "We’ll give it a shot",
        "Vamos tentar",
      ],
    },
    {
      lineIndex: 22,
      startSeconds: 160.1,
      endSeconds: 164.2,
      text: [
        "Whoa, we’re halfway there",
        "Uau, já chegamos à metade do caminho",
      ],
    },
    {
      lineIndex: 23,
      startSeconds: 164.15,
      endSeconds: 168.1,
      text: [
        "Whoa-oh, livin’ on a prayer",
        "Uau, vivendo de esperança",
      ],
    },
    {
      lineIndex: 24,
      startSeconds: 168.1,
      endSeconds: 172,
      text: [
        "Take my hand, we’ll make it, I swear",
        "Pegue minha mão, vamos conseguir, eu juro",
      ],
    },
    {
      lineIndex: 25,
      startSeconds: 172,
      endSeconds: 175.8,
      text: [
        "Whoa-oh, livin’ on a prayer",
        "Uau, vivendo de esperança",
      ],
    },
    {
      lineIndex: 26,
      startSeconds: 176.8,
      endSeconds: 180.3,
      text: [
        "Livin’ on a prayer",
        "Vivendo de esperança",
      ],
    },
    {
      lineIndex: 27,
      startSeconds: 194.7,
      endSeconds: 200.65,
      text: [
        "Oh, we’ve gotta hold on, ready or not",
        "Ah, temos que aguentar firme, estejamos prontos ou não",
      ],
    },
    {
      lineIndex: 28,
      startSeconds: 200.65,
      endSeconds: 204.5,
      text: [
        "You live for the fight when that’s all that you’ve got",
        "Você vive para lutar quando é só isso que lhe resta",
      ],
    },
    {
      lineIndex: 29,
      startSeconds: 204.5,
      endSeconds: 208.4,
      text: [
        "Whoa, we’re halfway there",
        "Uau, já chegamos à metade do caminho",
      ],
    },
    {
      lineIndex: 30,
      startSeconds: 208.4,
      endSeconds: 212.3,
      text: [
        "Whoa-oh, livin’ on a prayer",
        "Uau, vivendo de esperança",
      ],
    },
    {
      lineIndex: 31,
      startSeconds: 212.3,
      endSeconds: 216,
      text: [
        "Take my hand, we’ll make it, I swear",
        "Pegue minha mão, vamos conseguir, eu juro",
      ],
    },
    {
      lineIndex: 32,
      startSeconds: 216,
      endSeconds: 220,
      text: [
        "Whoa-oh, livin’ on a prayer",
        "Uau, vivendo de esperança",
      ],
    },
    {
      lineIndex: 33,
      startSeconds: 220,
      endSeconds: 223.8,
      text: [
        "Whoa, we’re halfway there",
        "Uau, já chegamos à metade do caminho",
      ],
    },
    {
      lineIndex: 34,
      startSeconds: 223.8,
      endSeconds: 227.7,
      text: [
        "Whoa-oh, livin’ on a prayer",
        "Uau, vivendo de esperança",
      ],
    },
    {
      lineIndex: 35,
      startSeconds: 227.7,
      endSeconds: 231.7,
      text: [
        "Take my hand, we’ll make it, I swear",
        "Pegue minha mão, vamos conseguir, eu juro",
      ],
    },
    {
      lineIndex: 36,
      startSeconds: 231.7,
      endSeconds: 234.46,
      text: [
        "Whoa-oh, livin’ on a prayer",
        "Uau, vivendo de esperança",
      ],
    },
    {
      lineIndex: 37,
      startSeconds: 234.46,
      endSeconds: 238.57,
      text: [
        "Whoa, we’re halfway there",
        "Uau, já chegamos à metade do caminho",
      ],
    },
    {
      lineIndex: 38,
      startSeconds: 238.57,
      endSeconds: 242.46,
      text: [
        "Whoa-oh, livin’ on a prayer",
        "Uau, vivendo de esperança",
      ],
    },
    {
      lineIndex: 39,
      startSeconds: 242.46,
      endSeconds: 247,
      text: [
        "Take my hand and we’ll make",
        "Pegue minha mão e vamos conseguir",
      ],
    },
  ],
};
