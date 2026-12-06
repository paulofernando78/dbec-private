import type { Band } from "../types";
import { tomSawyer } from "./tom-sawyer";

export const rush: Band = {
  slug: "rush",
  name: "Rush",
  artistPhoto: "https://cdn.mos.cms.futurecdn.net/v2/t%3A0%2Cl%3A280%2Ccw%3A720%2Cch%3A720%2Cq%3A80%2Cw%3A720/4KbxHJHiEy74DN65u3f3pT.jpg",
  albumCovers: {
    "Moving Pictures": "/media/images/content/songs/rush/moving-pictures.avif?v=1",
  },
  songs: [tomSawyer],
};
