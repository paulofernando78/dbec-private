import type { Band } from "../types";
import { livinOnAPrayerLyrics } from "./livin-on-a-prayer";

const album = "Slippery When Wet";

export const bonJovi: Band = {
  slug: "bon-jovi",
  name: "Bon Jovi",
  artistPhoto:
    "https://static.universal-music.de/asset_new/494024/195/view/bon-jovi-2020-1.jpg",
  albumCovers: {
    [album]: "/media/images/content/songs/bon-jovi/slippery-when-wet.avif?v=1",
  },
  songs: [
    {
      slug: "livin-on-a-prayer",
      title: "Livin’ on a Prayer",
      album,
      year: 1986,
      youtubeUrl: "https://www.youtube.com/watch?v=lDK9QqIzhwk",
      lines: livinOnAPrayerLyrics,
    },
  ],
};
