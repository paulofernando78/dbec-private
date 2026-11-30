import type { GetReadyData } from "../../../lesson-step-types";

export const getReady = {
  type: "get-ready",
  slug: "get-ready",
  label: "Get ready",
  slides: [
    {
      image:
        "/media/images/learn/course/c1/unit-1/lesson-2-building-lasting-friendships/get-ready/lead-in.avif?v=1",
      audio: false,
      quote: "",
      discuss: {
        interaction: ["pairs", "teacher-class"],
        questions: [
          {
            prompt:
              "How might these people have reconnected or built their friendship?",
            support: ["They might have …", "It’s possible that …"],
          },
          {
            prompt:
              "What advice could help them disagree without damaging trust?",
            support: ["They could …", "It might help if …"],
          },
          {
            prompt:
              "Which is harder: making friends or keeping them? Why?",
            support: ["I’d say … is harder because …"],
          },
        ],
      },
    },
  ],
} satisfies GetReadyData;
