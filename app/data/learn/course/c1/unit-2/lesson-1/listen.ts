import type { ListenData } from "../../../lesson-step-types";
import { mark } from "@/helpers/content";

export const listen = {
  type: "listen",
  slug: "listen",
  label: "Listen",
  instruction:
    "Listen to two flatmates discussing what one of them should wear to an interview at a design studio.",
  audio: "",
  hideImagePlaceholder: true,
  dialogue: [
    [
      "Ines",
      [
        "You’ve been staring at that wardrobe for ten minutes. What’s the problem?",
      ],
    ],
    [
      "Tomas",
      [
        "Interviews at design studios make me nervous. I ",
        mark("tend to invest in"),
        " safe clothes, and then I look like everyone else.",
      ],
    ],
    [
      "Ines",
      ["Isn’t that the point? You want them to remember you, not your jacket."],
    ],
    [
      "Tomas",
      [
        "Exactly. But people who ",
        mark("claim to disregard fashion"),
        " entirely are still ",
        mark("making a statement"),
        " about identity.",
      ],
    ],
    [
      "Ines",
      [
        "So don’t disregard it. Wear the grey trousers and the dark overshirt. Both are ",
        mark("understated"),
        ", and both fit properly.",
      ],
    ],
    [
      "Tomas",
      [
        "I’ve ",
        mark("grown to appreciate"),
        " clothes like that. Practical, but with a ",
        mark("distinctive point of view"),
        ".",
      ],
    ],
    [
      "Ines",
      [
        "Then stop looking for something new. Trends can be creatively stimulating, ",
        mark("provided"),
        " they don’t become a ",
        mark("substitute for personal judgment"),
        ".",
      ],
    ],
    [
      "Tomas",
      [
        "You’re right. I’d rather ",
        mark("stand out"),
        " for something I chose than ",
        mark("blend into"),
        " an outfit I merely bought.",
      ],
    ],
    [
      "Ines",
      [
        "There you are. And if they ask about your style, you’ll have an answer.",
      ],
    ],
    [
      "Tomas",
      [
        "I will. Thanks — I nearly went out and spent money I don’t have on a jacket I don’t need.",
      ],
    ],
  ],
  questionInstruction: "Listen once. Choose the correct answer.",
  question: "Why is Tomas hesitating about his outfit?",
  options: [
    "He wants to impress Ines rather than the interviewers",
    "He thinks safe clothes will make him forgettable",
    "He has nothing clean left to wear",
  ],
  answer: "He thinks safe clothes will make him forgettable",
  followUpInstruction:
    "Listen again. Answer in one short sentence, then compare with a partner.",
  followUp: [
    {
      question: "What event is Tomas preparing for?",
      answer: "An interview at a design studio.",
    },
    {
      question: "What does Ines suggest he wear?",
      answer: "Grey trousers and a dark overshirt.",
    },
    {
      question:
        "What does Tomas say people who disregard fashion are still doing?",
      answer: "Making a statement about identity.",
    },
    {
      question: "What does Ines warn trends can become?",
      answer: "A substitute for personal judgment.",
    },
    {
      question: "What did Tomas nearly do before the conversation?",
      answer: "Buy a jacket he did not need.",
    },
  ],
} satisfies ListenData;
