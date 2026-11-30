import type { GetReadyData } from "../../../lesson-step-types";

export const getReady = {
  type: "get-ready",
  slug: "get-ready",
  label: "Get ready",
  slides: [
    {
      image:
        "/media/images/learn/course/c1/unit-6/lesson-1-the-soundtrack-of-our-lives/get-ready/lead-in.avif?v=1",
      audio: false,
      quote: "",
      discuss: {
        interaction: ["pairs", "teacher-class"],
        questions: [
          {
            prompt:
              "What can you infer about the music from the listener’s reaction?",
            support: ["The listener seems …", "I’d guess the music is …"],
          },
          {
            prompt:
              "How might an unexpected rhythm or arrangement change the experience of listening?",
            support: ["An unexpected rhythm might …", "It could make the listener …"],
          },
          {
            prompt:
              "Which matters more to you in a piece of music: technical sophistication or emotional impact?",
            support: ["For me, … matters more because …", "I’d rather listen to … than …"],
          },
        ],
      },
    },
  ],
} satisfies GetReadyData;
