import type { ListenData } from "../../../lesson-step-types";
import { mark } from "@/helpers/content";

export const listen = {
  type: "listen",
  slug: "listen",
  label: "Listen",
  instruction:
    "Listen to a student asking a field ecologist about a coastal survey placement.",
  audio: "",
  hideImagePlaceholder: true,
  dialogue: [
    [
      "Leila",
      [
        "I’ve applied for the coastal survey placement. Honestly, I’m not sure I’m practical enough for fieldwork.",
      ],
    ],
    [
      "Ruth",
      [
        "Nobody is, at first. ",
        mark("Wherever field researchers work"),
        ", they must adapt their methods to local ecological conditions.",
      ],
    ],
    [
      "Leila",
      ["That’s the part I’d worry about. I’ve never done community work."],
    ],
    [
      "Ruth",
      [
        "You’ll learn. ",
        mark("Whenever communities participate"),
        " in conservation, projects tend to achieve more durable results than ones imposed from outside.",
      ],
    ],
    ["Leila", ["What does a normal week look like?"]],
    [
      "Ruth",
      [
        "There isn’t one. ",
        mark("When funding becomes uncertain"),
        ", nature-based careers demand both practical versatility and resilience.",
      ],
    ],
    ["Leila", ["So the job security is as unpredictable as the weather."]],
    [
      "Ruth",
      [
        "More or less. In my first post the team repaired its own equipment, counted birds, and ran school visits in the same week.",
      ],
    ],
    ["Leila", ["And the research itself?"]],
    [
      "Ruth",
      [
        "The reserve ",
        mark("where I trained"),
        " showed me how science and local knowledge can reinforce each other. You’ll see it for yourself.",
      ],
    ],
    ["Leila", ["It sounds like ", mark("a labour of love"), "."]],
    [
      "Ruth",
      [
        "It is. You ",
        mark("go off the beaten track"),
        " for weeks, get your hands dirty, and come back with data nobody else has. Wherever you end up, ask questions early.",
      ],
    ],
  ],
  questionInstruction: "Listen once. Choose the correct answer.",
  question: "What is Leila mainly worried about?",
  options: [
    "Whether Ruth will recommend her",
    "Whether she has the practical skills for fieldwork",
    "Whether the placement pays enough",
  ],
  answer: "Whether she has the practical skills for fieldwork",
  followUpInstruction:
    "Listen again. Answer in one short sentence, then compare with a partner.",
  followUp: [
    {
      question: "What must researchers do wherever they work?",
      answer: "Adapt their methods to local ecological conditions.",
    },
    {
      question: "Why does Ruth value community participation?",
      answer: "Projects tend to produce more durable results.",
    },
    {
      question: "What does Ruth say uncertain funding demands?",
      answer: "Practical versatility and resilience.",
    },
    {
      question: "What did Ruth’s first team do in the same week?",
      answer: "Repaired equipment, counted birds, and ran school visits.",
    },
    {
      question: "What advice does Ruth give at the end?",
      answer: "Ask questions early.",
    },
  ],
} satisfies ListenData;
