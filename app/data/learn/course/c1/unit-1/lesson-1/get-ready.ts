import type { GetReadyData } from "../../../lesson-step-types";

export const getReady = {
  type: "get-ready",
  slug: "get-ready",
  label: "Get ready",
  slides: [
    {
      image:
        "/media/images/learn/course/c1/unit-1/lesson-1-what-makes-a-true-friend/get-ready/lead-in.avif?v=1",
      audio: false,
      quote: "",
      discuss: {
        interaction: ["pairs", "teacher-class"],
        questions: [
          {
            prompt:
              "What behavior in the picture suggests trust or reciprocity between these people?",
            support: ["I can see …", "This might suggest that …"],
          },
          {
            prompt:
              "Which quality would matter most to you in a close friend, and why?",
            support: ["For me, … matters most because …"],
          },
          {
            prompt:
              "Can two people be close friends if they have little in common? Why or why not?",
            support: ["In my view, …", "It depends on whether …"],
          },
        ],
      },
    },
  ],
} satisfies GetReadyData;
