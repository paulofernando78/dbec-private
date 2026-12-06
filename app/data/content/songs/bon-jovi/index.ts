import type { Band } from "../types";
import { livinOnAPrayer } from "./livin-on-a-prayer";

export const bonJovi: Band = {
  slug: "bon-jovi",
  name: "Bon Jovi",
  artistPhoto:
    "https://static.universal-music.de/asset_new/494024/195/view/bon-jovi-2020-1.jpg",
  albumCovers: {
    "Slippery When Wet":
      "/media/images/content/songs/bon-jovi/slippery-when-wet.avif?v=1",
  },
  songs: [livinOnAPrayer],
};
