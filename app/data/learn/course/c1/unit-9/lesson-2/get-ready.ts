import type { GetReadyData } from "../../../lesson-step-types";

export const getReady = {
  type: "get-ready",
  slug: "get-ready",
  label: "Get ready",
  slides: [
    {
      image:
        "/media/images/learn/course/c1/unit-9/lesson-2-careers-close-to-nature/get-ready/lead-in.avif?v=1",
      audio: false,
      quote: "",
      discuss: {
        interaction: ["pairs", "teacher-class"],
        questions: [
          {
            prompt:
              "What challenges might researchers face while working in this environment?",
            support: ["They might struggle with …", "One obvious difficulty is …"],
          },
          {
            prompt:
              "How could local knowledge strengthen the conservation work?",
            support: ["Local people could …", "Their knowledge of … might improve …"],
          },
          {
            prompt: "Would you enjoy a career that kept you outdoors? Why or why not?",
            support: ["I’d enjoy it because …", "I’m not sure I could … for months at a time."],
          },
        ],
      },
    },
  ],
} satisfies GetReadyData;
