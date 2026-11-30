import type { GetReadyData } from "../../../lesson-step-types";

export const getReady = {
  type: "get-ready",
  slug: "get-ready",
  label: "Get ready",
  slides: [
    {
      image:
        "/media/images/learn/course/c1/unit-6/lesson-2-finding-your-place-in-music/get-ready/lead-in.avif?v=1",
      audio: false,
      quote: "",
      discuss: {
        interaction: ["pairs", "teacher-class"],
        questions: [
          {
            prompt: "What kind of work might happen behind this performance?",
            support: ["Before the show, they probably …", "It might involve …"],
          },
          {
            prompt: "How would you define success for the musician in the scene?",
            support: ["Success for them could mean …", "I’d measure it by …"],
          },
          {
            prompt:
              "Would you rather have critical respect or a large audience? Why?",
            support: ["I’d rather have … because …", "Ideally both, but …"],
          },
        ],
      },
    },
  ],
} satisfies GetReadyData;
