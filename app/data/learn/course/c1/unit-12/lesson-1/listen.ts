import type { ListenData } from "../../../lesson-step-types";
import { mark } from "@/helpers/content";

export const listen = {
  type: "listen",
  slug: "listen",
  label: "Listen",
  instruction:
    "Listen to a founder and an early investor discussing whether to accept a partnership offer.",
  audio: "",
  hideImagePlaceholder: true,
  dialogue: [
    [
      "Mira",
      [
        "Tomas, thanks for coming in early. Halden Group sent their partnership proposal last night, and I haven’t slept since.",
      ],
    ],
    [
      "Tomas",
      [
        "It’s a serious offer. They’re proposing distribution across three markets, which we couldn’t build alone in five years.",
      ],
    ],
    [
      "Mira",
      [
        "They also want us to triple output within eighteen months. ",
        mark("Had we scaled"),
        " that fast two years ago, we would have sacrificed the trust that distinguishes us.",
      ],
    ],
    [
      "Tomas",
      [
        "Possibly. But that was before we ",
        mark("worked through"),
        " the production problems. We know where the bottlenecks are now.",
      ],
    ],
    [
      "Mira",
      [
        "True. Still, ",
        mark("Were demand to fall"),
        " suddenly, our dependence on a single retail partner would become a serious liability.",
      ],
    ],
    [
      "Tomas",
      [
        "Halden wouldn’t be our only channel yet, but you’re right that it would quickly become one. What does their legal team want?",
      ],
    ],
    [
      "Mira",
      [
        "Exclusivity for the first two years. Our people have been ",
        mark("working through"),
        " the terms since Monday.",
      ],
    ],
    ["Tomas", ["And? Have you ", mark("arrived at"), " a position?"]],
    [
      "Mira",
      [
        "Not yet. I make better decisions once I’ve heard from the people who will actually run the line.",
      ],
    ],
    [
      "Tomas",
      [
        mark("Should the partnership proceed"),
        ", both sides will need to ",
        mark("work toward"),
        " a genuinely shared strategy, not merely a distribution deal.",
      ],
    ],
    [
      "Mira",
      [
        "Agreed. I’ll ask Halden to spend a day on the factory floor before anyone signs anything.",
      ],
    ],
  ],
  questionInstruction: "Listen once. Choose the correct answer.",
  question: "What are Mira and Tomas deciding?",
  options: [
    "Whether to accept a partnership that requires rapid expansion",
    "Whether to replace the company’s legal team",
    "Whether to close one of their production sites",
  ],
  answer: "Whether to accept a partnership that requires rapid expansion",
  followUpInstruction:
    "Listen again. Answer in one short sentence, then compare with a partner.",
  followUp: [
    {
      question: "What does Halden Group offer?",
      answer: "Distribution across three markets.",
    },
    {
      question: "Why is Mira uneasy about scaling so quickly?",
      answer: "She fears losing the trust that distinguishes the company.",
    },
    {
      question: "Which condition in the proposal concerns her?",
      answer: "Exclusivity for the first two years.",
    },
    {
      question: "What does Tomas say both sides will need?",
      answer: "A genuinely shared strategy.",
    },
    {
      question: "What will Mira ask Halden to do first?",
      answer: "Spend a day on the factory floor.",
    },
  ],
} satisfies ListenData;
