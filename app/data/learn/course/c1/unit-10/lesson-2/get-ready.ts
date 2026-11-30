import type { GetReadyData } from "../../../lesson-step-types";

export const getReady = {
  type: "get-ready",
  slug: "get-ready",
  label: "Get ready",
  slides: [
    {
      image:
        "/media/images/learn/course/c1/unit-10/lesson-2-language-in-everyday-life/get-ready/lead-in.avif?v=1",
      audio: false,
      quote: "",
      discuss: {
        interaction: ["pairs", "teacher-class"],
        questions: [
          {
            prompt:
              "What makes the language in this scene appropriate or inappropriate for its audience?",
            support: ["It strikes me as … because …", "The register seems …"],
          },
          {
            prompt:
              "How might the same message need to change in a formal proposal?",
            support: ["In a proposal, I’d replace … with …", "The tone would need to …"],
          },
          {
            prompt:
              "Is a message that breaks the rules still effective? Give an example.",
            support: ["It can be effective if …", "The question is whether …"],
          },
        ],
      },
    },
  ],
} satisfies GetReadyData;
