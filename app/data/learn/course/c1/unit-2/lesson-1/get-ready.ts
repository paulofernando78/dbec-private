import type { GetReadyData } from "../../../lesson-step-types";

export const getReady = {
  type: "get-ready",
  slug: "get-ready",
  label: "Get ready",
  slides: [
    {
      image:
        "/media/images/learn/course/c1/unit-2/lesson-1-fashion-choices-and-identity/get-ready/lead-in.avif?v=1",
      audio: false,
      quote: "",
      discuss: {
        interaction: ["pairs", "teacher-class"],
        questions: [
          {
            prompt:
              "What does the clothing in the scene communicate about personal style?",
            support: ["The outfit suggests …", "I’d read that as …"],
          },
          {
            prompt:
              "Which choice looks practical, expressive, or influenced by a trend? Explain.",
            support: [
              "The … looks practical because …",
              "It seems influenced by …",
            ],
          },
          {
            prompt:
              "Does dressing to fit a situation limit self-expression, or is it a form of it?",
            support: ["I’d argue that …", "It depends on whether …"],
          },
        ],
      },
    },
  ],
} satisfies GetReadyData;
