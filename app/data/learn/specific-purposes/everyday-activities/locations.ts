export type EverydayLocationKind =
  | "home"
  | "work"
  | "library"
  | "cafe"
  | "park"
  | "shop";

export type EverydayLocation = {
  id: string;
  /** Número do marcador no mapa. */
  number: number;
  name: string;
  translation: string;
  sentence: string;
  kind: EverydayLocationKind;
  /** Posição do marcador, em percentagem do mapa. */
  x: number;
  y: number;
};

/**
 * Esboço do mapa de “Locations”. As posições servem para validar a ideia;
 * o mapa ilustrado final vai substituir o fundo desenhado em SVG.
 */
export const everydayLocations: EverydayLocation[] = [
  {
    id: "erics-house",
    number: 1,
    name: "Eric’s house",
    translation: "A casa do Eric",
    sentence: "This is Eric’s house.",
    kind: "home",
    x: 14,
    y: 64,
  },
  {
    id: "lauras-house",
    number: 2,
    name: "Laura’s house",
    translation: "A casa da Laura",
    sentence: "This is Laura’s house.",
    kind: "home",
    x: 33,
    y: 30,
  },
  {
    id: "office",
    number: 3,
    name: "The office",
    translation: "O escritório",
    sentence: "Eric and Laura work at the office.",
    kind: "work",
    x: 63,
    y: 18,
  },
  {
    id: "library",
    number: 4,
    name: "The library",
    translation: "A biblioteca",
    sentence: "The library is next to the park.",
    kind: "library",
    x: 49,
    y: 56,
  },
  {
    id: "internet-cafe",
    number: 5,
    name: "The internet café",
    translation: "O internet café",
    sentence: "There is an internet café on the corner.",
    kind: "cafe",
    x: 76,
    y: 62,
  },
  {
    id: "park",
    number: 6,
    name: "The park",
    translation: "O parque",
    sentence: "They walk in the park after work.",
    kind: "park",
    x: 30,
    y: 82,
  },
  {
    id: "supermarket",
    number: 7,
    name: "The supermarket",
    translation: "O supermercado",
    sentence: "She buys groceries at the supermarket.",
    kind: "shop",
    x: 87,
    y: 38,
  },
];

export const locationKindLabels: Record<EverydayLocationKind, string> = {
  home: "Home",
  work: "Work",
  library: "Library",
  cafe: "Café",
  park: "Park",
  shop: "Shop",
};
