export type BedStep = {
  id: string;
  sentence: string;
  translation: string;
  /**
   * Ilustração da ação, nomeada apenas pelo número do passo na página.
   * O caminho definitivo é
   * `/media/images/learn/specific-purposes/everyday-activities/section-1-starting-the-day/unit-2-making-the-bed/{numero}.avif?v=1`.
   */
  image?: string;
  alt?: string;
};

const bedImage = (number: string, version = "6") =>
  `/media/images/learn/specific-purposes/everyday-activities/section-1-starting-the-day/unit-2-making-the-bed/${number}.avif?v=${version}`;

/** Making the Bed: a sequência de arrumar a cama, um gesto por passo. */
export const bedSteps: BedStep[] = [
  {
    id: "put-bottom-sheet",
    sentence: "Eric puts a bottom sheet on the mattress.",
    translation: "Ele coloca o lençol de baixo no colchão.",
    image: bedImage("01"),
    alt: "Eric lays a white bottom sheet over the mattress.",
  },
  {
    id: "fitted-sheet",
    sentence: "If he has a fitted sheet, he slips it over the mattress.",
    translation: "Se o lençol tem elástico, ele o encaixa no colchão.",
    image: bedImage("02"),
    alt: "Eric pulls the elastic corner of a white fitted sheet over the mattress.",
  },
  {
    id: "flat-sheet",
    sentence: "If he has a flat sheet, he tucks it under the mattress.",
    translation: "Se o lençol é liso, ele o prende sob o colchão.",
    image: bedImage("03"),
    alt: "Eric tucks a flat sheet under the corner of the mattress.",
  },
  {
    id: "tuck-top-sheet",
    sentence:
      "Then he tucks the top sheet under the mattress at the foot of the bed.",
    translation:
      "Depois, ele prende o lençol de cima sob o colchão, aos pés da cama.",
    image: bedImage("04"),
    alt: "Eric pushes the top sheet under the mattress at the foot of the bed.",
  },
  {
    id: "pull-top-sheet-tight",
    sentence: "He pulls the top sheet tight.",
    translation: "Ele estica bem o lençol de cima.",
    image: bedImage("05"),
    alt: "Eric pulls the top sheet tight with both hands.",
  },
  {
    id: "spread-blanket",
    sentence: "He spreads a blanket over the bed.",
    translation: "Ele estende um cobertor sobre a cama.",
    image: bedImage("06"),
    alt: "Eric spreads a blue striped blanket over the bed.",
  },
  {
    id: "smooth-blanket",
    sentence: "Then he smooths it out.",
    translation: "Depois, ele alisa o cobertor.",
    image: bedImage("07", "1"),
    alt: "Eric smooths the blanket flat over the bed.",
  },
  {
    id: "spread-bedspread",
    sentence: "He spreads a bedspread over the bed.",
    translation: "Ele estende uma colcha sobre a cama.",
    image: bedImage("08", "1"),
    alt: "Eric shakes a bedspread open over the bed.",
  },
  {
    id: "fluff-pillows",
    sentence: "He fluffs up the pillows.",
    translation: "Ele afofa os travesseiros.",
    image: bedImage("09", "1"),
    alt: "Eric fluffs a white pillow in both hands.",
  },
  {
    id: "lay-pillows",
    sentence: "He lays them at the head of the bed.",
    translation: "Ele os coloca na cabeceira da cama.",
    image: bedImage("10", "1"),
    alt: "Eric lays a pillow at the head of the bed.",
  },
  {
    id: "pull-bedspread",
    sentence: "He pulls the bedspread over the pillows.",
    translation: "Ele puxa a colcha sobre os travesseiros.",
    image: bedImage("11", "1"),
    alt: "Eric pulls the bedspread over the pillows.",
  },
  {
    id: "smooth-bedspread",
    sentence: "Then he smooths it out.",
    translation: "Depois, ele alisa a colcha.",
    image: bedImage("12", "1"),
    alt: "Eric smooths the bedspread over the pillows.",
  },
];
