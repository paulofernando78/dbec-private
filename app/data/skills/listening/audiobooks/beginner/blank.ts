type AudiobookImage = {
  localMedia?: string;
  r2?: string;
  imageAlt?: string;
};

type AudiobookBlock =
  | { text: string; r2?: never }
  | (AudiobookImage & { r2: string; text?: never });

export type AudiobookSection = AudiobookImage & {
  id: string;
  mediaPosition?: "left" | "right" | "top" | "bottom";
  localAudio?: string;
  r2Audio?: string;
  title: string;
  timestamp?: string;
  prose?: string | readonly AudiobookBlock[];
  questions?: readonly string[];
  answers?: readonly string[];
};

const imageBase =
  "/media/images/skills/listening/audiobooks/beginner/...";

export const a = {
  slug: "...",
  title: "title",
  audio: "",
  sections: [
    {
      id: "introduction",
      title: "Introduction",
      // LISTEN
      localMedia: `local-media/images/skills/listening/audiobooks/beginner/.../cover.avif`,
      r2: `${imageBase}/cover.avif`,
      imageAlt: "Cover of title.",
      mediaPosition: "left",
      prose: "",
    },
    {
      id: "chapter-1",
      title: "Chapter 1",
      // LISTEN
      localMedia: `local-media/images/skills/listening/audiobooks/beginner/.../chapter-1.avif`,
      r2: `${imageBase}/chapter-1.avif`,
      imageAlt: "",
      mediaPosition: "left",
      prose: ``,
      // ANSWER
      questions: ["q1",],
      answers: ["a1",],
    },
  ] satisfies AudiobookSection[],
};
