import type { GetReadyData } from "../../../lesson-step-types";

export const getReady = {
  type: "get-ready",
  slug: "get-ready",
  label: "Get ready",
  slides: [
    {
      image:
        "/media/images/learn/course/c1/unit-7/lesson-1-how-lifestyles-evolve/get-ready/lead-in.avif?v=1",
      audio: false,
      quote: "",
      discuss: {
        interaction: ["pairs", "teacher-class"],
        questions: [
          {
            prompt:
              "What assumption about work or lifestyle might these people be questioning?",
            support: ["They may be questioning …", "One assumption is that …"],
          },
          {
            prompt: "Who might experience this change differently, and why?",
            support: [
              "People in … might experience it differently because …",
              "It depends on whether …",
            ],
          },
          {
            prompt:
              "Which routines from your parents’ generation have you kept, and which have you abandoned?",
            support: ["I’ve kept … but I’ve stopped …", "Unlike my parents, I …"],
          },
        ],
      },
    },
  ],
} satisfies GetReadyData;
