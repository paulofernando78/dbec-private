import type { GetReadyData } from "../../../lesson-step-types";

const imagePath =
  "/media/images/learn/course/a2-b1/unit-1/lesson-1-asking-about-the-past/get-ready";

export const getReady = {
  type: "get-ready",
  slug: "get-ready",
  label: "Get ready",
  slides: [
    {
      audio: false,
      quote: "",
      discuss: {
        interaction: ["pairs", "teacher-class"],
        questions: [
          {
            prompt:
              "Which details in the picture could help you ask Laura and Eric about their past?",
            support: ["They might be looking at an old photo or a souvenir."],
          },
          {
            prompt:
              "What past question would you ask them first, and what answer might you expect?",
            support: [
              "I would ask, “Where were you born?” They might say, “I was born in Argentina.”",
            ],
          },
        ],
      },
      image: `${imagePath}/laura-eric-looking-back.avif?v=4`,
    },
  ],
} satisfies GetReadyData;
