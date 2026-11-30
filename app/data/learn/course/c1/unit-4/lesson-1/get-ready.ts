import type { GetReadyData } from "../../../lesson-step-types";

export const getReady = {
  type: "get-ready",
  slug: "get-ready",
  label: "Get ready",
  slides: [
    {
      image:
        "/media/images/learn/course/c1/unit-4/lesson-1-why-we-believe/get-ready/lead-in.avif?v=1",
      audio: false,
      quote: "",
      discuss: {
        interaction: ["pairs", "teacher-class"],
        questions: [
          {
            prompt:
              "What belief or ritual might explain the behavior in this scene?",
            support: ["It looks as though …", "This might be a way of …"],
          },
          {
            prompt:
              "How could the same action be viewed as superstition in one culture and caution in another?",
            support: ["In one context …, whereas in another …", "It depends on whether …"],
          },
          {
            prompt:
              "Do you follow any small rituals even though you doubt they affect the outcome?",
            support: ["I tend to …", "I know it’s irrational, but …"],
          },
        ],
      },
    },
  ],
} satisfies GetReadyData;
