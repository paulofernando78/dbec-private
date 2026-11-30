import type { ListenData } from "../../../lesson-step-types";
import { mark } from "@/helpers/content";

export const listen = {
  type: "listen",
  slug: "listen",
  label: "Listen",
  instruction:
    "Listen to a team leader and a human resources director discussing why people keep leaving.",
  audio: "",
  hideImagePlaceholder: true,
  dialogue: [
    [
      "Josephine",
      [
        "Rafa, three people from your team have resigned this quarter. What’s going on?",
      ],
    ],
    [
      "Rafa",
      [
        "The workload, mostly. We keep adding projects without removing any, and people are exhausted.",
      ],
    ],
    [
      "Josephine",
      [
        "The exit interviews mention the benefits package, though. We offer private healthcare and a generous training budget.",
      ],
    ],
    [
      "Rafa",
      [
        mark("Even if a company offers generous benefits"),
        ", poor management will eventually undermine retention. Nobody leaves over a gym membership.",
      ],
    ],
    ["Josephine", ["That’s blunt, but fair. What would you change first?"]],
    [
      "Rafa",
      [
        "How we judge performance. ",
        mark(
          "Employees flourish when success is measured by meaningful outcomes",
        ),
        " rather than ",
        mark("visible busyness"),
        ". At the moment the person who stays latest looks the most committed.",
      ],
    ],
    ["Josephine", ["So you’d scrap the hours-based review?"]],
    [
      "Rafa",
      [
        "I’d replace it. ",
        mark("Provided that expectations remain transparent"),
        ", considerable autonomy can improve both motivation and accountability.",
      ],
    ],
    ["Josephine", ["And who decides what counts as a meaningful outcome?"]],
    [
      "Rafa",
      [
        "The team, with me. ",
        mark("A resilient workplace succeeds insofar as"),
        " people feel safe enough to challenge ineffective decisions, including mine.",
      ],
    ],
    ["Josephine", ["Would you say that in front of the board?"]],
    ["Rafa", ["I already have. Twice."]],
  ],
  questionInstruction: "Listen once. Choose the correct answer.",
  question: "What does Rafa identify as the main reason people are leaving?",
  options: [
    "Josephine’s refusal to conduct exit interviews",
    "An unrelenting workload and a review system that rewards visible busyness",
    "A benefits package that compares badly with competitors",
  ],
  answer:
    "An unrelenting workload and a review system that rewards visible busyness",
  followUpInstruction:
    "Listen again. Answer in one short sentence, then compare with a partner.",
  followUp: [
    {
      question: "What do the exit interviews mention?",
      answer: "The benefits package.",
    },
    {
      question: "Which behaviour does the current review reward?",
      answer: "Staying late.",
    },
    {
      question: "Who does Rafa say should define a meaningful outcome?",
      answer: "The team, together with him.",
    },
    {
      question: "What does Rafa want to do with the hours-based review?",
      answer: "Replace it.",
    },
    {
      question: "What has Rafa already done twice?",
      answer: "Said this in front of the board.",
    },
  ],
} satisfies ListenData;
