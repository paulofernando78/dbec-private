import type { ListenData } from "../../../lesson-step-types";
import { mark } from "@/helpers/content";

export const listen = {
  type: "listen",
  slug: "listen",
  label: "Listen",
  instruction:
    "Listen to two members of a film club arguing about a new release called Harbour Lights.",
  audio: "",
  hideImagePlaceholder: true,
  dialogue: [
    ["Iris", ["Well? What did you make of Harbour Lights?"]],
    [
      "Marcus",
      [
        "Admittedly, it’s ",
        mark("visually arresting"),
        "; ",
        mark("narratively, however"),
        ", it never quite ",
        mark("finds its footing"),
        ".",
      ],
    ],
    [
      "Iris",
      ["That’s harsher than I expected. I thought the first hour was extraordinary."],
    ],
    [
      "Marcus",
      [
        "So did I, until the plot began to repeat itself. The images kept me watching, but the story stopped earning them.",
      ],
    ],
    [
      "Iris",
      [
        mark("Curiously"),
        ", audiences have embraced genres that critics had repeatedly declared exhausted. Maybe the familiarity is the point.",
      ],
    ],
    [
      "Marcus",
      [
        "Possibly. The film is ",
        mark("unsettling without being sensationalist"),
        " and ",
        mark("restrained without becoming detached"),
        " — that balance is rare.",
      ],
    ],
    ["Iris", ["And what about the ending? Half the audience seemed to hate it."]],
    [
      "Marcus",
      [
        "Which is precisely why I liked it. What I found ",
        mark("most compelling"),
        " was its ",
        mark("refusal to offer an artificially tidy resolution"),
        ".",
      ],
    ],
    [
      "Iris",
      ["I wanted one more scene. Something to tell me what happened to the sister."],
    ],
    [
      "Marcus",
      [
        mark("Oddly"),
        ", I found her absence more affecting than any explanation would have been. The film trusts us to sit with the uncertainty.",
      ],
    ],
    ["Iris", ["Fine. I’ll concede that. Though I still think the middle drags."]],
    [
      "Marcus",
      [mark("Honestly"), ", so do I. Let’s argue about it properly over coffee."],
    ],
  ],
  questionInstruction: "Listen once. Choose the correct answer.",
  question: "What is Marcus’s overall view of the film?",
  options: [
    "It is the finest film he has seen this year",
    "The images are strong, but the storytelling loses momentum",
    "It fails in every respect and should be avoided",
  ],
  answer: "The images are strong, but the storytelling loses momentum",
  followUpInstruction:
    "Listen again. Answer in one short sentence, then compare with a partner.",
  followUp: [
    {
      question: "What does Iris think of the first hour?",
      answer: "She finds it extraordinary.",
    },
    {
      question: "What does Marcus say the plot does?",
      answer: "It begins to repeat itself.",
    },
    {
      question: "Why does Marcus like the ending?",
      answer: "It refuses to resolve everything tidily.",
    },
    {
      question: "What does Iris still dislike?",
      answer: "The middle of the film.",
    },
    {
      question: "What will they do next?",
      answer: "Continue the argument over coffee.",
    },
  ],
} satisfies ListenData;
