export type SongLine = {
  english: string;
  portuguese: string;
};

export type Song = {
  slug: string;
  title: string;
  album: string;
  year: number;
  youtubeUrl?: string;
  practiceYoutubeUrl?: string;
  fadeOutSeconds?: number;
  choiceEndLineIndex?: number;
  lines: SongLine[];
  choiceExercise?: {
    lineIndex: number;
    startSeconds: number;
    endSeconds: number;
    wordStartSeconds?: number[];
  }[];
};

export type Band = {
  slug: string;
  name: string;
  description?: string;
  artistPhoto?: string;
  albumCovers?: Record<string, string>;
  songs: Song[];
};
