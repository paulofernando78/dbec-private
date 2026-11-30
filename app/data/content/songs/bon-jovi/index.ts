import type { Band } from "../types";
import { livinOnAPrayerLyrics } from "./livin-on-a-prayer";

const album = "Slippery When Wet";

export const bonJovi: Band = {
  slug: "bon-jovi",
  name: "Bon Jovi",
  artistPhoto:
    "https://static.universal-music.de/asset_new/494024/195/view/bon-jovi-2020-1.jpg",
  albumCovers: {
    [album]: "https://recordstore.co.uk/cdn/shop/files/SharedImage-148344.jpg?v=1745540429",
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
