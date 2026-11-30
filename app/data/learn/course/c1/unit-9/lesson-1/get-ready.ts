import type { GetReadyData } from "../../../lesson-step-types";

export const getReady = {
  type: "get-ready",
  slug: "get-ready",
  label: "Get ready",
  slides: [
    {
      image:
        "/media/images/learn/course/c1/unit-9/lesson-1-our-lives-with-animals/get-ready/lead-in.avif?v=1",
      audio: false,
      quote: "",
      discuss: {
        interaction: ["pairs", "teacher-class"],
        questions: [
          {
            prompt:
              "What tension between animal welfare and conservation might this scene raise?",
            support: ["On one hand, …; on the other, …", "The scene suggests a conflict between …"],
          },
          {
            prompt:
              "What evidence would help people make a responsible decision?",
            support: ["They would need to know …", "Evidence about … would make the decision clearer."],
          },
          {
            prompt: "Should people keep wild animals as pets? Why or why not?",
            support: ["I don’t think it’s fair to … because …", "It depends on whether …"],
          },
        ],
      },
    },
  ],
} satisfies GetReadyData;
