import type { GetReadyData } from "../../../lesson-step-types";

export const getReady = {
  type: "get-ready",
  slug: "get-ready",
  label: "Get ready",
  slides: [
    {
      image:
        "/media/images/learn/course/c1/unit-10/lesson-1-speaking-with-impact/get-ready/lead-in.avif?v=1",
      audio: false,
      quote: "",
      discuss: {
        interaction: ["pairs", "teacher-class"],
        questions: [
          {
            prompt:
              "How is the speaker adapting a complex idea for this audience?",
            support: ["She seems to be …", "The way she … suggests that …"],
          },
          {
            prompt:
              "What could make the message clearer without removing important uncertainty?",
            support: ["They could …", "It might help to …"],
          },
          {
            prompt:
              "Which matters more to you in a presentation: clarity or conviction? Why?",
            support: ["I’d rather listen to someone who …", "Conviction without clarity …"],
          },
        ],
      },
    },
  ],
} satisfies GetReadyData;
