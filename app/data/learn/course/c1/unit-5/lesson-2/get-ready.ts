import type { GetReadyData } from "../../../lesson-step-types";

export const getReady = {
  type: "get-ready",
  slug: "get-ready",
  label: "Get ready",
  slides: [
    {
      image:
        "/media/images/learn/course/c1/unit-5/lesson-2-what-makes-a-show-work/get-ready/lead-in.avif?v=1",
      audio: false,
      quote: "",
      discuss: {
        interaction: ["pairs", "teacher-class"],
        questions: [
          {
            prompt:
              "What feature of this program could keep an audience curious from one episode to the next?",
            support: ["What would keep me watching is …", "It probably depends on …"],
          },
          {
            prompt:
              "How much uncertainty should a successful story leave unresolved?",
            support: ["Enough to …, but not so much that …", "I’d rather … than …"],
          },
          {
            prompt:
              "Would you rather watch a series that ends cleanly or one that leaves you guessing? Why?",
            support: ["I’d rather … because …", "A clean ending can feel …"],
          },
        ],
      },
    },
  ],
} satisfies GetReadyData;
