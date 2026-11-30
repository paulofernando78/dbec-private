import type { ListenData } from "../../../lesson-step-types";
import { mark } from "@/helpers/content";

export const listen = {
  type: "listen",
  slug: "listen",
  label: "Listen",
  instruction:
    "Listen to a media coach and her client reviewing the opening seconds of a recorded panel appearance.",
  audio: "",
  hideImagePlaceholder: true,
  dialogue: [
    [
      "Lucia",
      [
        "Watch the first ten seconds again. ",
        mark("What shapes a first impression"),
        " here isn’t your answer — it’s how you enter the room.",
      ],
    ],
    ["Marek", ["I thought I looked nervous."]],
    [
      "Lucia",
      [
        "You looked rushed. Your jacket was ",
        mark("immaculate"),
        ", but you sat down before the host had finished speaking.",
      ],
    ],
    [
      "Marek",
      [
        "What struck me watching it back wasn’t how formally I was dressed, but how completely ",
        mark("at ease"),
        " the other panellist seemed.",
      ],
    ],
    [
      "Lucia",
      [
        "Exactly. A ",
        mark("meticulously presented"),
        " appearance may ",
        mark("project competence"),
        " while unintentionally ",
        mark("creating distance"),
        ".",
      ],
    ],
    ["Marek", ["So should I dress less formally?"]],
    [
      "Lucia",
      [
        "Not necessarily. People respond ",
        mark("not merely to"),
        " what we wear, ",
        mark("but to"),
        " the confidence ",
        mark("with which we inhabit it"),
        ".",
      ],
    ],
    ["Marek", ["Then the suit stays. What I need to change is the pace."]],
    [
      "Lucia",
      [
        "Yes. Pause at the door, greet the host, then sit. ",
        mark("It isn’t"),
        " expensive clothes ",
        mark("that"),
        " create authority; ",
        mark("it’s"),
        " the assurance behind them.",
      ],
    ],
    ["Marek", ["I’ll practise the entrance twice before we record again."]],
    [
      "Lucia",
      [
        "Good. Now let’s record the entrance once more, starting from the door.",
      ],
    ],
  ],
  questionInstruction: "Listen once. Choose the correct answer.",
  question: "What is Lucia’s main point about Marek’s entrance?",
  options: [
    "It is far too formal for the panel",
    "It was the only thing the audience noticed",
    "It weakens the impression his appearance already creates",
  ],
  answer: "It weakens the impression his appearance already creates",
  followUpInstruction:
    "Listen again. Answer in one short sentence, then compare with a partner.",
  followUp: [
    {
      question: "What was Marek’s jacket like?",
      answer: "Immaculate.",
    },
    {
      question: "What did Marek do before the host finished speaking?",
      answer: "He sat down.",
    },
    {
      question: "What impressed Marek about the other panellist?",
      answer: "How completely at ease she seemed.",
    },
    {
      question: "What does Marek decide to keep?",
      answer: "The suit.",
    },
    {
      question: "What will Marek practise before they record again?",
      answer: "The entrance, twice.",
    },
  ],
} satisfies ListenData;
