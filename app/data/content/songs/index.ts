import { aliceInChains } from "./alice-in-chains";
import { bonJovi } from "./bon-jovi";
import { rush } from "./rush";
import { soundgarden } from "./soundgarden";
import { songChoiceTimings } from "./choice-timings";
import type { Band } from "./types";

export type { Band, Song, SongLine } from "./types";

const catalog: Band[] = [
  rush,
  soundgarden,
  aliceInChains,
  bonJovi,
];

export const bands: Band[] = catalog.map((band) => ({
  ...band,
  songs: band.songs.map((song) => ({
    ...song,
    practiceYoutubeUrl: songChoiceTimings[`${band.slug}/${song.slug}`]?.practiceVideoUrl,
    fadeOutSeconds: songChoiceTimings[`${band.slug}/${song.slug}`]?.fadeOutSeconds,
    choiceEndLineIndex: songChoiceTimings[`${band.slug}/${song.slug}`]?.choiceEndLineIndex,
    choiceExercise: songChoiceTimings[`${band.slug}/${song.slug}`]?.lines.map(
      ([lineIndex, startSeconds, endSeconds]) => ({
        lineIndex,
        startSeconds,
        endSeconds,
        wordStartSeconds: songChoiceTimings[`${band.slug}/${song.slug}`]?.wordStartSeconds?.[lineIndex],
      }),
    ),
  })),
}));

export const findBand = (slug?: string) =>
  bands.find((band) => band.slug === slug);

export const findSong = (band: Band, slug?: string) =>
  band.songs.find((song) => song.slug === slug);

export const albumId = (title: string, year: number) =>
  `album-${year}-${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
