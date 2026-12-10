export declare const PLACEMENT_PASS_MARK: number;

export type PlacementItem = {
  id: string;
  prompt: string;
  options: string[];
  answer: number;
};

export type PlacementBand = {
  id: string;
  code: string;
  name: string;
  items: PlacementItem[];
};

export declare const placementBands: PlacementBand[];

export type PlacementPublicItem = {
  id: string;
  prompt: string;
  options: string[];
};

export type PlacementPublicPart = {
  id: string;
  items: PlacementPublicItem[];
};

export declare const publicPlacementTest: () => {
  passMark: number;
  parts: PlacementPublicPart[];
};

export type PlacementPartScore = {
  index: number;
  id: string;
  code: string;
  correct: number;
  answered: number;
  total: number;
  passed: boolean;
};

export type PlacementResult = {
  level: string;
  levelName: string;
  isBeginnerStart: boolean;
  startLevel: string;
  start: {
    level: string;
    unit: number;
    href: string;
    label: string;
  };
  copy: { can: string; next: string };
  parts: PlacementPartScore[];
  answered: number;
  correct: number;
};

export declare const scorePlacement: (
  answers?: Record<string, number>,
) => PlacementResult;

export declare const checkPlacementPart: (
  answers?: Record<string, number>,
) =>
  | {
      part: number;
      correct: number;
      total: number;
      passed: boolean;
      isLast: boolean;
    }
  | null;

export declare const validatePlacementSubmission: (payload: {
  answers?: Record<string, number>;
  name?: string;
  email?: string;
}) => string | null;