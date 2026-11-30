import type { GetReadyData } from "../../../lesson-step-types";

export const getReady = {
  type: "get-ready",
  slug: "get-ready",
  label: "Get ready",
  slides: [
    {
      image:
        "/media/images/learn/course/c1/unit-11/lesson-2-people-who-inspire-us/get-ready/lead-in.avif?v=1",
      audio: false,
      quote: "",
      discuss: {
        interaction: ["pairs", "teacher-class"],
        questions: [
          {
            prompt: "What makes this person a convincing role model?",
            support: ["What stands out is …", "I’m struck by the way she …"],
          },
          {
            prompt: "How can acknowledging mistakes strengthen someone’s influence?",
            support: ["Admitting an error can …", "It makes people more willing to …"],
          },
          {
            prompt:
              "Who has influenced you without ever receiving public recognition? What did they do?",
            support: ["I’d name … because …", "Nobody outside … would know that …"],
          },
        ],
      },
    },
  ],
} satisfies GetReadyData;
