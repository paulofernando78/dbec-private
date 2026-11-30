import type { GetReadyData } from "../../../lesson-step-types";

export const getReady = {
  type: "get-ready",
  slug: "get-ready",
  label: "Get ready",
  slides: [
    {
      image:
        "/media/images/learn/course/c1/unit-2/lesson-2-the-image-we-project/get-ready/lead-in.avif?v=1",
      audio: false,
      quote: "",
      discuss: {
        interaction: ["pairs", "teacher-class"],
        questions: [
          {
            prompt:
              "What impression might someone form from this person’s appearance and posture?",
            support: ["At first glance, they seem …", "The posture suggests …"],
          },
          {
            prompt:
              "Which detail might challenge or complicate that first impression?",
            support: ["Look at …; it hints that …", "What complicates it is …"],
          },
          {
            prompt:
              "How quickly do you revise a first impression once someone behaves differently?",
            support: ["I usually revise it when …", "It takes … before I …"],
          },
        ],
      },
    },
  ],
} satisfies GetReadyData;
