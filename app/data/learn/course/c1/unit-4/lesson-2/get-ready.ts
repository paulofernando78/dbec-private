import type { GetReadyData } from "../../../lesson-step-types";

export const getReady = {
  type: "get-ready",
  slug: "get-ready",
  label: "Get ready",
  slides: [
    {
      image:
        "/media/images/learn/course/c1/unit-4/lesson-2-truth-hoaxes-and-doubt/get-ready/lead-in.avif?v=1",
      audio: false,
      quote: "",
      discuss: {
        interaction: ["pairs", "teacher-class"],
        questions: [
          {
            prompt:
              "What details would make a claim in this scene seem credible or suspicious?",
            support: ["The fact that … makes it seem …", "I’d be suspicious of …"],
          },
          {
            prompt:
              "How could someone verify the story before sharing it?",
            support: ["They could check whether …", "One way would be to …"],
          },
          {
            prompt:
              "Why do people share stories they have not verified themselves?",
            support: ["Partly because …", "It’s easier to … than to …"],
          },
        ],
      },
    },
  ],
} satisfies GetReadyData;
