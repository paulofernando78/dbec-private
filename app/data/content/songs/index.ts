import { aliceInChains } from "./alice-in-chains";
import { blackSabbath } from "./black-sabbath";
import { davidBowie } from "./david-bowie";
import { nirvana } from "./nirvana";
import { pearlJam } from "./pearl-jam";
import { pinkFloyd } from "./pink-floyd";
import { redHotChiliPeppers } from "./red-hot-chili-peppers";
import { rush } from "./rush";
import { soundgarden } from "./soundgarden";
import { stoneTemplePilots } from "./stone-temple-pilots";
import { tearsForFears } from "./tears-for-fears";
import { theBeatles } from "./the-beatles";
import { songChoiceTimings } from "./choice-timings";
import type { Band } from "./types";

export type { Band, Song, SongLine } from "./types";

const catalog: Band[] = [
  pinkFloyd,
  davidBowie,
  blackSabbath,
  soundgarden,
  redHotChiliPeppers,
  pearlJam,
  aliceInChains,
  stoneTemplePilots,
  nirvana,
  rush,
  tearsForFears,
  theBeatles,
];

export const bands: Band[] = catalog.map((band) => ({
  ...band,
  songs: band.songs.map((song) => ({
    ...song,
    practiceYoutubeUrl: songChoiceTimings[`${band.slug}/${song.slug}`]?.practiceVideoUrl,
    choiceExercise: songChoiceTimings[`${band.slug}/${song.slug}`]?.lines.map(
      ([lineIndex, startSeconds, endSeconds]) => ({ lineIndex, startSeconds, endSeconds }),
    ),
  })),
}));

export const findBand = (slug?: string) =>
  bands.find((band) => band.slug === slug);

export const findSong = (band: Band, slug?: string) =>
  band.songs.find((song) => song.slug === slug);

export const albumId = (title: string, year: number) =>
  `album-${year}-${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
