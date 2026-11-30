import type { ListenData } from "../../../lesson-step-types";
import { mark } from "@/helpers/content";

export const listen = {
  type: "listen",
  slug: "listen",
  label: "Listen",
  instruction:
    "Listen to a woman who left a city career talking to a friend who is considering the same move.",
  audio: "",
  hideImagePlaceholder: true,
  dialogue: [
    [
      "Caleb",
      ["You gave up a permanent contract in the city. Do you ever regret it?"],
    ],
    [
      "Ruth",
      [
        "Not for a moment, though the ",
        mark("lifestyle that looks liberating from the outside"),
        " involves considerable ",
        mark("economic insecurity"),
        ".",
      ],
    ],
    [
      "Caleb",
      [
        "That’s the part people underestimate. ",
        mark("The routines we once associated with stability"),
        " are precisely what I’ve started to question.",
      ],
    ],
    [
      "Ruth",
      [
        "And yet the assumptions ",
        mark("on which my old job rested"),
        " were increasingly ",
        mark("unsustainable"),
        ". Sixty-hour weeks were treated as commitment.",
      ],
    ],
    [
      "Caleb",
      [
        "My parents, ",
        mark("who worked the same hours for thirty years"),
        ", find my restlessness ",
        mark("incomprehensible"),
        ".",
      ],
    ],
    [
      "Ruth",
      [
        "Mine too. They assume that a career which doesn’t progress annually is a career that has failed.",
      ],
    ],
    [
      "Caleb",
      [
        "Though ",
        mark("the changes affecting urban professionals"),
        " are not necessarily ",
        mark("the ones"),
        " rural communities experience.",
      ],
    ],
    [
      "Ruth",
      [
        "Agreed. The village ",
        mark("where I live"),
        " has an ageing population and almost no public transport. Flexibility looks quite different there.",
      ],
    ],
    [
      "Caleb",
      [
        "So what would you say to someone ",
        mark("whose contract"),
        " is about to end?",
      ],
    ],
    [
      "Ruth",
      [
        "That a period which feels like failure may turn out to be the point at which you stop doing work you were never suited to.",
      ],
    ],
    [
      "Caleb",
      ["That’s more reassuring than anything my parents have said all year."],
    ],
  ],
  questionInstruction: "Listen once. Choose the correct answer.",
  question: "Why did Ruth leave her city job?",
  options: [
    "She was offered a better salary in the countryside",
    "She found its demands incompatible with a sustainable life",
    "She wanted to live closer to her parents",
  ],
  answer: "She found its demands incompatible with a sustainable life",
  followUpInstruction:
    "Listen again. Answer in one short sentence, then compare with a partner.",
  followUp: [
    {
      question: "What does Ruth admit about her new life?",
      answer: "It involves economic insecurity.",
    },
    {
      question: "How were sixty-hour weeks described at her old job?",
      answer: "As commitment.",
    },
    {
      question: "How do Ruth’s parents interpret a career that does not progress annually?",
      answer: "As a failure.",
    },
    {
      question: "What is unusual about the village she lives in?",
      answer: "It has an ageing population and little public transport.",
    },
    {
      question: "What might a period of apparent failure become?",
      answer: "The point where you stop doing unsuitable work.",
    },
  ],
} satisfies ListenData;
