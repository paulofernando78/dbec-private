import type { GetReadyData } from "../../../lesson-step-types";

export const getReady = {
  type: "get-ready",
  slug: "get-ready",
  label: "Get ready",
  slides: [
    {
      image:
        "/media/images/learn/course/c1/unit-12/lesson-2-the-workplace-we-want/get-ready/lead-in.avif?v=1",
      audio: false,
      quote: "",
      discuss: {
        interaction: ["pairs", "teacher-class"],
        questions: [
          {
            prompt:
              "What workplace condition might help employees feel motivated and accountable?",
            support: [
              "Employees tend to … when …",
              "One condition that matters is …",
            ],
          },
          {
            prompt:
              "What detail would show that people can safely challenge a bad decision?",
            support: ["You’d know because …", "It would show if …"],
          },
          {
            prompt:
              "How much autonomy should a new employee receive, and on what should it depend?",
            support: ["Provided that …, …", "I’d give them … as long as …"],
          },
        ],
      },
    },
  ],
} satisfies GetReadyData;
