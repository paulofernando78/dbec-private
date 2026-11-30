import type { GetReadyData } from "../../../lesson-step-types";

const imageRoot =
  "/media/images/learn/course/a2/unit-1/lesson-1-meet-and-connect/get-ready";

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
            prompt: "What are the people doing?",
            support: ["They’re introducing themselves."],
          },
          {
            prompt: "What do you say when you meet someone new?",
            support: ["Hi, I’m ... Nice to meet you."],
          },
        ],
      },

      image: `${imageRoot}/meet-and-connect.avif?v=1`,
      },
  ],
} satisfies GetReadyData;
