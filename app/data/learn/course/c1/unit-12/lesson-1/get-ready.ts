import type { GetReadyData } from "../../../lesson-step-types";

export const getReady = {
  type: "get-ready",
  slug: "get-ready",
  label: "Get ready",
  slides: [
    {
      image:
        "/media/images/learn/course/c1/unit-12/lesson-1-from-idea-to-enterprise/get-ready/lead-in.avif?v=1",
      audio: false,
      quote: "",
      discuss: {
        interaction: ["pairs", "teacher-class"],
        questions: [
          {
            prompt:
              "What decision could help this company grow without losing what makes it distinctive?",
            support: ["They could …", "One option might be to …"],
          },
          {
            prompt:
              "Which risk in the scene would you address before expanding?",
            support: [
              "Before expanding, I’d …",
              "The first risk I’d address is …",
            ],
          },
          {
            prompt:
              "If the founders had made one different decision early on, how might the company look today?",
            support: ["Had they …", "The company might have …"],
          },
        ],
      },
    },
  ],
} satisfies GetReadyData;
