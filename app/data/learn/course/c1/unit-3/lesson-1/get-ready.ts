import type { GetReadyData } from "../../../lesson-step-types";

export const getReady = {
  type: "get-ready",
  slug: "get-ready",
  label: "Get ready",
  slides: [
    {
      image:
        "/media/images/learn/course/c1/unit-3/lesson-1-the-promise-and-risk-of-innovation/get-ready/lead-in.avif?v=1",
      audio: false,
      quote: "",
      discuss: {
        interaction: ["pairs", "teacher-class"],
        questions: [
          {
            prompt:
              "What benefit and potential risk could come from the innovation shown?",
            support: ["It could make … possible.", "The risk is that …"],
          },
          {
            prompt:
              "Who should have a say in deciding whether it is safe to use?",
            support: [
              "The decision should involve …",
              "I’d want … to be consulted.",
            ],
          },
          {
            prompt:
              "Can something be genuinely useful and still too risky to release? Who should decide?",
            support: ["In my view, …", "That depends on how …"],
          },
        ],
      },
    },
  ],
} satisfies GetReadyData;
