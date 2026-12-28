export type AudiobookSection = {
  id: string;
  mediaPosition?: "left" | "right" | "top" | "bottom";
  localMedia?: string;
  imageAlt?: string;
  r2Audio?: string;
  localAudio?: string;
  r2?: string;
  title: string;
  timestamp?: string;
  prose: string;
  questions?: readonly string[];
  answers?: readonly string[];
};



const imageBase =
  "/media/images/skills/listening/audiobooks/elementary/...";

export const a = {
  slug: "...",
  title: "title",
  audio: "",
  sections: [
    {
      id: "summary",
      title: "Summary",
      // LISTEN
      localMedia: `local-media/images/skills/listening/audiobooks/elementary/.../cover.avif`,
      r2: `${imageBase}/cover.avif`,
      imageAlt: "Cover of Project Omega.",
      mediaPosition: "left",
      prose: "",
    },
    {
      id: "chapter-1",
      title: "chapter 1 a rich man desappears",
      // LISTEN
      localMedia: `local-media/images/skills/listening/audiobooks/elementary/.../chapter-1.avif`,
      r2: `${imageBase}/chapter-1.avif`,
      imageAlt: "",
      mediaPosition: "left",
      prose: "",
      // ANSWER
      questions: [""],
      answers: [""],
    },
  ] satisfies AudiobookSection[],
};
