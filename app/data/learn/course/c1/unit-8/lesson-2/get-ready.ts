import type { GetReadyData } from "../../../lesson-step-types";

export const getReady = {
  type: "get-ready",
  slug: "get-ready",
  label: "Get ready",
  slides: [
    {
      image:
        "/media/images/learn/course/c1/unit-8/lesson-2-behind-the-marketing-message/get-ready/lead-in.avif?v=1",
      audio: false,
      quote: "",
      discuss: {
        interaction: ["pairs", "teacher-class"],
        questions: [
          {
            prompt:
              "What is this advertisement or campaign encouraging people to do?",
            support: ["It seems to be asking people to …", "The message implies that …"],
          },
          {
            prompt:
              "What information should be disclosed so consumers can judge the message fairly?",
            support: ["Consumers should be told …", "At the very least, the advert ought to …"],
          },
          {
            prompt:
              "Where should the line fall between persuasion and manipulation?",
            support: ["I’d draw the line at …", "Persuasion becomes manipulation when …"],
          },
        ],
      },
    },
  ],
} satisfies GetReadyData;
