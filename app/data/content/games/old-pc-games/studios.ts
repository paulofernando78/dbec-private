import { gamesLucasArtsCardData } from "./lucas-arts/games-lucas-arts-card-data";
import { gamesSierraCardData } from "./sierra/games-sierra-card-data";
import { games } from "./games-slug";

const releaseYear = (date: string) =>
  Number(date.match(/\b(?:19|20)\d{2}\b/)?.[0] ?? Infinity);

const titleLabel = (label: string) => label.replace(/^(?:The|A|An)\s+/i, "");

const titleCollator = new Intl.Collator("en", { sensitivity: "base" });

const seriesTitles: Record<string, string> = {
  "kings-quest": "King's Quest",
  "police-quest": "Police Quest",
  "space-quest": "Space Quest",
};

const seriesOf = (href: string) => {
  const slug = href.split("/").at(-1) ?? "";
  const match = Object.entries(seriesTitles).find(([key]) =>
    slug.startsWith(`${key}-`),
  );

  return match?.[1];
};

const withAvailability = (
  studio: string,
  cards: typeof gamesSierraCardData | typeof gamesLucasArtsCardData,
  { sortBy = "releaseYear" }: { sortBy?: "releaseYear" | "title" | "none" } = {},
) => {
  const entries = Object.values(cards).map((game) => ({
    ...game,
    series: seriesOf(game.href),
    comingSoon: !games[studio]?.[game.href.split("/").at(-1) ?? ""]?.bundleUrl,
  }));

  if (sortBy === "title") {
    return entries.sort((first, second) =>
      titleCollator.compare(titleLabel(first.label), titleLabel(second.label)),
    );
  }

  return sortBy === "releaseYear"
    ? entries.sort(
        (first, second) => releaseYear(first.date) - releaseYear(second.date),
      )
    : entries;
};

export const gameStudios = [
  {
    studio: "Sierra",
    // Sierra games are grouped by series (King's Quest, Police Quest, Space
    // Quest) instead of release year, so the card data order is preserved.
    games: withAvailability("sierra", gamesSierraCardData, { sortBy: "none" }),
  },
  {
    studio: "LucasArts",
    image: "/media/images/content/games/old-pc-games/lucas-arts.png?v=1",
    // LucasArts cards are ordered alphabetically by title, not by release year.
    games: withAvailability("lucas-arts", gamesLucasArtsCardData, {
      sortBy: "title",
    }),
  },
];
