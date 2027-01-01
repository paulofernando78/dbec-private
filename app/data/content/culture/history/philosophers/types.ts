export type BilingualText = {
  readonly en: string;
  readonly pt: string;
};

export type PhilosopherIdea = {
  readonly title: BilingualText;
  readonly text: BilingualText;
};

export type PhilosopherQuote = {
  /** Texto original em inglês, sem as aspas. */
  readonly text: string;
  /** Tradução para português. */
  readonly translation: string;
  /** Obra, passagem e tradutor. */
  readonly source: string;
};

export type PhilosopherSource = {
  readonly label: string;
  readonly url: string;
};

export type Philosopher = {
  readonly slug: string;
  readonly name: string;
  readonly href: string;
  readonly years: string;
  readonly era: "Greek" | "Roman";
  readonly description: BilingualText;
  readonly introduction: BilingualText;
  readonly life: BilingualText;
  readonly ideas: readonly PhilosopherIdea[];
  readonly quotes: readonly PhilosopherQuote[];
  readonly sources: readonly PhilosopherSource[];
};
