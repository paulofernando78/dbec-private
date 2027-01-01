export type HistoryText = {
  readonly en: string;
  readonly pt: string;
};

export type HistoryTimelineEvent = {
  readonly year: HistoryText;
  readonly text: HistoryText;
};
