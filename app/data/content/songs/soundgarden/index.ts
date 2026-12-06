import type { Band } from "../types";
import { blackHoleSun } from "./black-hole-sun";
import { fellOnBlackDays } from "./fell-on-black-days";
import { prettyNoose } from "./pretty-noose";
import { rustyCage } from "./rusty-cage";
import { spoonman } from "./spoonman";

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
  songs: [rustyCage, fellOnBlackDays, blackHoleSun, spoonman, prettyNoose],
};
