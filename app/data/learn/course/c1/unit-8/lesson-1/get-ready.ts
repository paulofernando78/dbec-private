import type { GetReadyData } from "../../../lesson-step-types";

export const getReady = {
  type: "get-ready",
  slug: "get-ready",
  label: "Get ready",
  slides: [
    {
      image:
        "/media/images/learn/course/c1/unit-8/lesson-1-how-we-decide-what-to-buy/get-ready/lead-in.avif?v=1",
      audio: false,
      quote: "",
      discuss: {
        interaction: ["pairs", "teacher-class"],
        questions: [
          {
            prompt:
              "What need or impulse might be influencing the shopping choice?",
            support: ["I can see …", "This might suggest that …"],
          },
          {
            prompt:
              "How would you tell the difference between a genuine bargain and an unnecessary purchase?",
            support: ["For me, a bargain is …", "It only counts as a bargain if …"],
          },
          {
            prompt:
              "What advice would you give someone who keeps buying things they don’t need?",
            support: ["I’d suggest that they …", "It might help to …"],
          },
        ],
      },
    },
  ],
} satisfies GetReadyData;
