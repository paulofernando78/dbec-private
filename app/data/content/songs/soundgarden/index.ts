import type { Band } from "../types";
import { blackHoleSunLyrics } from "./black-hole-sun";
import { fellOnBlackDaysLyrics } from "./fell-on-black-days";
import { jesusChristPoseLyrics } from "./jesus-christ-pose";
import { prettyNooseLyrics } from "./pretty-noose";
import { rustyCageLyrics } from "./rusty-cage";
import { spoonmanLyrics } from "./spoonman";

export const soundgarden: Band = {
  slug: "soundgarden",
  name: "Soundgarden",
  description: "American rock band formed in Seattle.",
  artistPhoto: "https://c02.purpledshub.com/uploads/sites/16/2023/04/soundgarden_universal_music_2012.jpg",
  albumCovers: {
    Badmotorfinger: "/media/images/content/songs/soundgarden/badmotorfinger.avif?v=1",
    Superunknown: "/media/images/content/songs/soundgarden/superunknown.avif?v=1",
    "Down on the Upside": "/media/images/content/songs/soundgarden/down-on-the-upside.avif?v=1",
  },
  songs: [
    {
      slug: "rusty-cage",
      title: "Rusty Cage",
      album: "Badmotorfinger",
      year: 1991,
      youtubeUrl: "https://www.youtube.com/watch?v=pBZs_Py-1_0",
      lines: rustyCageLyrics,
    },
    {
      slug: "jesus-christ-pose",
      title: "Jesus Christ Pose",
      album: "Badmotorfinger",
      year: 1991,
      youtubeUrl: "https://www.youtube.com/watch?v=14r7y6rM6zA",
      lines: jesusChristPoseLyrics,
    },
    {
      slug: "fell-on-black-days",
      title: "Fell on Black Days",
      album: "Superunknown",
      year: 1994,
      youtubeUrl: "https://www.youtube.com/watch?v=ySzrJ4GRF7s",
      lines: fellOnBlackDaysLyrics,
    },
    {
      slug: "black-hole-sun",
      title: "Black Hole Sun",
      album: "Superunknown",
      year: 1994,
      youtubeUrl: "https://www.youtube.com/watch?v=3mbBbFH9fAg",
      lines: blackHoleSunLyrics,
    },
    {
      slug: "spoonman",
      title: "Spoonman",
      album: "Superunknown",
      year: 1994,
      youtubeUrl: "https://www.youtube.com/watch?v=T0_zzCLLRvE",
      lines: spoonmanLyrics,
    },
    {
      slug: "pretty-noose",
      title: "Pretty Noose",
      album: "Down on the Upside",
      year: 1996,
      youtubeUrl: "https://www.youtube.com/watch?v=f8nkHrv_4Mg",
      lines: prettyNooseLyrics,
    },
  ],
};
