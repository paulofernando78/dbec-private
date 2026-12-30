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
      title: "Summary",
      // LISTEN
      localMedia: `local-media/images/skills/listening/audiobooks/starter/.../cover.avif`,
      r2: `${imageBase}/cover.avif`,
      imageAlt: "Cover of title",
      mediaPosition: "left",
      prose: "",
    },
    {
      id: "page-1",
      title: "Page 1",
      // LISTEN
      localMedia: `local-media/images/skills/listening/audiobooks/starter/.../page-1.avif`,
      r2: `${imageBase}/page-1.avif`,
      imageAlt: "",
      mediaPosition: "left",
      prose: ``,
      // SENTENCE BY SENTENCE
      sentences: sentenceTracks("page-1", [
        {
          segments: [
            { word: "" },
          ],
        },
      ]),
      // ANSWER
      questions: ["",],
      answers: ["",],
    },
  ] satisfies AudiobookSection[],
};
