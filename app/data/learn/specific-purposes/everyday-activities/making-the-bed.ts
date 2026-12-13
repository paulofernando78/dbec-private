export type BedStep = {
  id: string;
  sentence: string;
  translation: string;
  /**
   * Ilustração da ação. Enquanto não existir, o passo aparece só com o texto.
   * O caminho definitivo é
   * `/media/images/learn/specific-purposes/everyday-activities/section-1-starting-the-day/unit-2-making-the-bed/{id}.avif?v=1`.
   */
  image?: string;
  alt?: string;
};

/** Making the Bed: a sequência de arrumar a cama, um gesto por passo. */
export const bedSteps: BedStep[] = [
  {
    id: "01-put-bottom-sheet",
    sentence: "He puts a bottom sheet on the mattress.",
    translation: "Ele coloca o lençol de baixo no colchão.",
  },
  {
    id: "02-fitted-sheet",
    sentence: "If he has a fitted sheet, he slips it over the mattress.",
    translation: "Se o lençol tem elástico, ele o encaixa no colchão.",
  },
  {
    id: "03-flat-sheet",
    sentence: "If he has a flat sheet, he tucks it under the mattress.",
    translation: "Se o lençol é liso, ele o prende sob o colchão.",
  },
  {
    id: "04-tuck-top-sheet",
    sentence:
      "Then he tucks the top sheet under the mattress at the foot of the bed.",
    translation:
      "Depois, ele prende o lençol de cima sob o colchão, aos pés da cama.",
  },
  {
    id: "05-pull-top-sheet-tight",
    sentence: "He pulls the top sheet tight.",
    translation: "Ele estica bem o lençol de cima.",
  },
  {
    id: "06-spread-blanket",
    sentence: "He spreads a blanket over the bed and smooths it out.",
    translation: "Ele estende um cobertor sobre a cama e alisa.",
  },
  {
    id: "07-spread-bedspread",
    sentence: "He spreads a bedspread over the bed.",
    translation: "Ele estende uma colcha sobre a cama.",
  },
  {
    id: "08-fluff-pillows",
    sentence: "He fluffs up the pillows.",
    translation: "Ele afofa os travesseiros.",
  },
  {
    id: "09-lay-pillows",
    sentence: "He lays them at the head of the bed.",
    translation: "Ele os coloca na cabeceira da cama.",
  },
  {
    id: "10-pull-bedspread",
    sentence: "He pulls the bedspread over the pillows and smooths it out.",
    translation: "Ele puxa a colcha sobre os travesseiros e alisa.",
  },
];
