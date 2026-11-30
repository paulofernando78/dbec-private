import type { GetReadyData } from "../../../lesson-step-types";

const imageRoot =
  "/media/images/learn/course/a1/unit-5/lesson-1-what-time-is-it-there/get-ready";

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
          { prompt: "Point to the clock." },
          { prompt: "Is it seven o’clock?", support: ["Yes, it is."] },
        ],
      },

      image: `${imageRoot}/seven-oclock.avif?v=2`,
      },
    {
      audio: false,
      quote: "",
      discuss: {
        interaction: ["pairs", "teacher-class"],
        questions: [
          { prompt: "Point to London." },
          { prompt: "Point to the clock in London." },
        ],
      },

      image: `${imageRoot}/sao-paulo-london.avif?v=1`,
      },
    {
      audio: false,
      quote: "",
      discuss: {
        interaction: ["pairs", "teacher-class"],
        questions: [
          { prompt: "Breakfast or lunch?" },
          { prompt: "What time is it?", support: ["It’s twelve thirty."] },
        ],
      },

      image: `${imageRoot}/lunch-at-twelve-thirty.avif?v=2`,
      },
  ],
} satisfies GetReadyData;
