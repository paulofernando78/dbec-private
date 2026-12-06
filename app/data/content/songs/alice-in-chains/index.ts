import type { Band } from "../types";
import { manInTheBox } from "./man-in-the-box";

export const aliceInChains: Band = {
  slug: "alice-in-chains",
  name: "Alice in Chains",
  artistPhoto: "https://craftrecordings.com/cdn/shop/collections/Alice-In-Chains.jpg?v=1723823346",
  albumCovers: {
    Facelift: "/media/images/content/songs/alice-in-chains/facelift.avif?v=1",
  },
  songs: [manInTheBox],
};
