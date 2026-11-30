import type { GetReadyData } from "../../../lesson-step-types";

const imageRoot =
  "/media/images/learn/course/a1/unit-15/lesson-1-family-history/get-ready";

export const getReady = {
  type: "get-ready",
  slug: "get-ready",
  label: "Get ready",
  slides: [
    {
      audio: false,
      quote: "",
      discuss: {
        interaction: ["pairs", "teacher-class"],
        questions: [
          { prompt: "Are these family photos?", support: ["Yes, they are."] },
          { prompt: "Who’s in one of your family photos?", support: ["My mother and my brother are in this photo."] },
          { prompt: "Where were you born?", support: ["I was born in Recife."] },
        ],
      },

      image: `${imageRoot}/family-album-discussion.avif?v=1`,
      },
  ],
} satisfies GetReadyData;
