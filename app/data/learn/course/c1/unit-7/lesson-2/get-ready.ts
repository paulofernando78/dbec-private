import type { GetReadyData } from "../../../lesson-step-types";

export const getReady = {
  type: "get-ready",
  slug: "get-ready",
  label: "Get ready",
  slides: [
    {
      image:
        "/media/images/learn/course/c1/unit-7/lesson-2-change-with-purpose/get-ready/lead-in.avif?v=1",
      audio: false,
      quote: "",
      discuss: {
        interaction: ["pairs", "teacher-class"],
        questions: [
          {
            prompt: "What change are the people responding to?",
            support: ["They seem to be reacting to …", "The change appears to involve …"],
          },
          {
            prompt:
              "How could involving the affected community make that change last?",
            support: ["If residents help shape it, …", "It might last longer because …"],
          },
          {
            prompt: "When has a change you resisted turned out to be worth it?",
            support: ["At first I …, but later …", "I resisted it because …"],
          },
        ],
      },
    },
  ],
} satisfies GetReadyData;
