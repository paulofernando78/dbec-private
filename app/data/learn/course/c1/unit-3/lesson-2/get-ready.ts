import type { GetReadyData } from "../../../lesson-step-types";

export const getReady = {
  type: "get-ready",
  slug: "get-ready",
  label: "Get ready",
  slides: [
    {
      image:
        "/media/images/learn/course/c1/unit-3/lesson-2-living-with-technology/get-ready/lead-in.avif?v=1",
      audio: false,
      quote: "",
      discuss: {
        interaction: ["pairs", "teacher-class"],
        questions: [
          {
            prompt:
              "How does the technology in this scene shape the people’s attention or choices?",
            support: [
              "It seems to draw them toward …",
              "The device decides … so they don’t have to.",
            ],
          },
          {
            prompt:
              "When does a useful tool start to feel intrusive or unnecessary?",
            support: [
              "It becomes intrusive when …",
              "I stop noticing it until …",
            ],
          },
          {
            prompt:
              "Which piece of technology has earned a permanent place in your day, and why that one?",
            support: [
              "I keep using … because …",
              "What makes it different is …",
            ],
          },
        ],
      },
    },
  ],
} satisfies GetReadyData;
