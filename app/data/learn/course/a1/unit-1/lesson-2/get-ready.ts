import type { GetReadyData } from "../../../lesson-step-types";

export const getReady = {
  type: "get-ready",
  slug: "get-ready",
  label: "Get ready",
  slides: [
    {
      audio: false,
      quote: "",
      discuss: {
        interaction: ["teacher-class"],
        questions: [
          { prompt: "Point to the number." },
        ],
      },

      image:
        "/media/images/learn/course/a1/unit-1/lesson-2-stay-in-touch/get-ready/phone-number.avif?v=1",
      },
    {
      audio: false,
      quote: "",
      discuss: {
        interaction: ["teacher-class"],
        questions: [
          { prompt: "Point to the card." },
          { prompt: "Point to the phone." },
        ],
      },

      image:
        "/media/images/learn/course/a1/unit-1/lesson-2-stay-in-touch/get-ready/contact-exchange.avif?v=1",
      },
    {
      audio: false,
      quote: "",
      discuss: {
        interaction: ["pairs", "teacher-class"],
        questions: [
          { prompt: "Say goodbye." },
        ],
      },

      image:
        "/media/images/learn/course/a1/unit-1/lesson-2-stay-in-touch/get-ready/goodbye.avif?v=1",
      },
  ],
} satisfies GetReadyData;
