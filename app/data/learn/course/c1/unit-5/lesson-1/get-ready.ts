import type { GetReadyData } from "../../../lesson-step-types";

export const getReady = {
  type: "get-ready",
  slug: "get-ready",
  label: "Get ready",
  slides: [
    {
      image:
        "/media/images/learn/course/c1/unit-5/lesson-1-films-that-shape-the-moment/get-ready/lead-in.avif?v=1",
      audio: false,
      quote: "",
      discuss: {
        interaction: ["pairs", "teacher-class"],
        questions: [
          {
            prompt: "What makes the film or scene visually compelling?",
            support: ["What strikes me is …", "It’s the way … that …"],
          },
          {
            prompt:
              "Which element might explain why some viewers enjoy it while others do not?",
            support: ["Some people respond to …, whereas others …", "It probably depends on …"],
          },
          {
            prompt:
              "Can a film be worth watching even if you dislike it? What would make that possible?",
            support: ["Even if I didn’t enjoy it, …", "It would still be worth … if …"],
          },
        ],
      },
    },
  ],
} satisfies GetReadyData;
