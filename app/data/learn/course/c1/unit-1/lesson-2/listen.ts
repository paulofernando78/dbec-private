import type { ListenData } from "../../../lesson-step-types";
import { mark } from "@/helpers/content";

export const listen = {
  type: "listen",
  slug: "listen",
  label: "Listen",
  instruction:
    "Listen to two friends discussing how to maintain a friendship when contact has become irregular.",
  audio: "",
  hideImagePlaceholder: true,
  dialogue: [
    [
      "Priya",
      ["I haven’t heard from Elena in months. I’m starting to think she’s lost interest."],
    ],
    [
      "Sam",
      [
        "I take your point, but ",
        mark("reconnecting"),
        " after a long gap can feel awkward for both people.",
      ],
    ],
    [
      "Priya",
      ["Maybe. I just don’t want to be the one who always reaches out."],
    ],
    [
      "Sam",
      [
        "Maintaining a friendship often means ",
        mark("making room for it"),
        " rather than ",
        mark("waiting"),
        " for the other person to act.",
      ],
    ],
    [
      "Priya",
      ["That sounds reasonable, though I don’t want to seem desperate."],
    ],
    [
      "Sam",
      [
        "Reaching out once isn’t desperate. It’s ",
        mark("worth sending"),
        " a short message without expecting an immediate reply.",
      ],
    ],
    ["Priya", ["And if she doesn’t answer?"]],
    [
      "Sam",
      [
        "Then you can ",
        mark("reconsider"),
        " how much effort you want to invest. But don’t assume the worst before you’ve tried.",
      ],
    ],
    [
      "Priya",
      [
        "You’re right. ",
        mark("Learning to disagree"),
        " without becoming defensive is essential to sustaining trust.",
      ],
    ],
    [
      "Sam",
      [
        "Exactly. And if a misunderstanding arises, ",
        mark("revisiting the conversation"),
        " usually prevents resentment from building.",
      ],
    ],
    ["Priya", ["I’ll message her tonight. Thanks for helping me think it through."]],
  ],
  questionInstruction: "Listen once. Choose the correct answer.",
  question: "What is Priya’s main worry?",
  options: [
    "That Sam has been avoiding her",
    "That she has forgotten Elena’s birthday",
    "That Elena no longer wants to be friends",
  ],
  answer: "That Elena no longer wants to be friends",
  followUpInstruction:
    "Listen again. Answer in one short sentence, then compare with a partner.",
  followUp: [
    {
      question: "What does Sam say can feel awkward?",
      answer: "Reconnecting after a long gap.",
    },
    {
      question: "What does Sam say maintaining a friendship often means?",
      answer: "Making room for it rather than waiting.",
    },
    {
      question: "What does Sam suggest Priya send?",
      answer: "A short message without expecting an immediate reply.",
    },
    {
      question: "What should Priya avoid doing before she tries?",
      answer: "Assuming the worst.",
    },
    {
      question: "What will Priya do that night?",
      answer: "Message Elena.",
    },
  ],
} satisfies ListenData;
