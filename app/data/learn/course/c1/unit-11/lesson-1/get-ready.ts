import type { GetReadyData } from "../../../lesson-step-types";

export const getReady = {
  type: "get-ready",
  slug: "get-ready",
  label: "Get ready",
  slides: [
    {
      image:
        "/media/images/learn/course/c1/unit-11/lesson-1-what-drives-high-achievers/get-ready/lead-in.avif?v=1",
      audio: false,
      quote: "",
      discuss: {
        interaction: ["pairs", "teacher-class"],
        questions: [
          {
            prompt: "What sustained effort might have led to the achievement shown?",
            support: ["It probably took …", "Behind the result, there may have been …"],
          },
          {
            prompt: "Why might collaboration matter more here than individual recognition?",
            support: ["The credit may belong to …", "Individual brilliance can’t explain …"],
          },
          {
            prompt:
              "Which is harder to sustain: talent or persistence? Give an example.",
            support: ["Talent fades unless …", "In my experience, persistence …"],
          },
        ],
      },
    },
  ],
} satisfies GetReadyData;
