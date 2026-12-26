import { createSentenceTracks } from "../sentence-tracks";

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
  sentences?: readonly { text: string; audio: string }[];
  questions?: readonly string[];
  answers?: readonly string[];
};

const imageBase =
  "/media/images/skills/listening/audiobooks/starter/...";

const audioBase =
  "/media/audio/skills/listening/audiobooks/starter/...";
const sentenceTracks = createSentenceTracks(audioBase);

export const aaa = {
  slug: "...",
  title: "title",
  audio: "",
  sections: [
    {
      id: "summary",
      mediaPosition: "left",
      localMedia: `local-media/images/skills/listening/audiobooks/starter/.../cover.avif`,
      imageAlt: "Cover of title",
      r2: `${imageBase}/cover.avif`,
      title: "Summary",
      prose: "",
    },
    {
      id: "page-1",
      mediaPosition: "left",
      localMedia: `local-media/images/skills/listening/audiobooks/starter/.../page-1.avif`,
      imageAlt: "",
      r2: `${imageBase}/page-1.avif`,
      title: "Page 1",
      prose: ``,
      sentences: sentenceTracks("page-1", [
        [
          { text: "", start: 0 },
        ],
      ]),
      questions: ["",],
      answers: ["",],
    },
  ] satisfies AudiobookSection[],
};
