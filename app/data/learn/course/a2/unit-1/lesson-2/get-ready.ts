import type { GetReadyData } from "../../../lesson-step-types";

const imageRoot =
  "/media/images/learn/course/a2/unit-1/lesson-2-getting-to-know-you/get-ready";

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
          {
            prompt: "Where are they?",
            support: ["They’re at a café."],
          },
          {
            prompt: "What do you ask a new classmate?",
            support: ["Are you free after class?"],
          },
        ],
      },

      image: `${imageRoot}/getting-to-know-you.avif?v=1`,
      },
  ],
} satisfies GetReadyData;
