import type { ListenData } from "../../../lesson-step-types";
import { mark } from "@/helpers/content";

export const listen = {
  type: "listen",
  slug: "listen",
  label: "Listen",
  instruction:
    "Listen to a session musician and a producer talking in a studio about touring, timing, and what counts as success.",
  audio: "",
  hideImagePlaceholder: true,
  dialogue: [
    [
      "Marco",
      ["You’ve been on the road for four months. Does it still feel worth it?"],
    ],
    [
      "Dee",
      [
        "Most nights, yes. A ",
        mark("seasoned performer"),
        " ",
        mark("will treat"),
        " a flat show as information rather than a verdict.",
      ],
    ],
    [
      "Marco",
      [
        "That’s a healthy attitude. Most people ",
        mark("would take"),
        " a bad review personally and spiral for a week.",
      ],
    ],
    [
      "Dee",
      [
        "I did, at twenty-two. Back then I ",
        mark("would rehearse"),
        " for ten hours and still assume I wasn’t ready.",
      ],
    ],
    ["Marco", ["And now?"]],
    [
      "Dee",
      [
        "Now I’d rather play a small venue with an attentive crowd than a half-empty arena.",
      ],
    ],
    [
      "Marco",
      [
        "People assume a ",
        mark("big break"),
        " changes everything. Does it?",
      ],
    ],
    [
      "Dee",
      [
        "It changes your schedule, not your standards. ",
        mark("Overnight success"),
        " usually means a decade of ",
        mark("paying your dues"),
        " that nobody filmed.",
      ],
    ],
    ["Marco", ["So what keeps you going when the tour is exhausting?"]],
    [
      "Dee",
      [
        "The work itself. Being able to choose the projects I say yes to matters more than the fee. That’s ",
        mark("creative independence"),
        ", and it’s rarer than people assume.",
      ],
    ],
    [
      "Marco",
      [
        "Plenty of musicians ",
        mark("will tell you"),
        " the same thing once the cameras have gone.",
      ],
    ],
    [
      "Dee",
      [
        "And the ones who ",
        mark("broke into the industry"),
        " later tend to say it loudest.",
      ],
    ],
  ],
  questionInstruction: "Listen once. Choose the correct answer.",
  question: "What does Dee say she values most now?",
  options: [
    "Playing the largest venues available",
    "Recognition from newspaper critics",
    "The freedom to choose which projects she takes",
  ],
  answer: "The freedom to choose which projects she takes",
  followUpInstruction:
    "Listen again. Answer in one short sentence, then compare with a partner.",
  followUp: [
    {
      question: "How long has Dee been touring?",
      answer: "Four months.",
    },
    {
      question: "How did she react to setbacks at twenty-two?",
      answer: "She assumed she wasn’t ready.",
    },
    {
      question: "What does a big break change, according to Dee?",
      answer: "Her schedule, not her standards.",
    },
    {
      question: "What does overnight success usually involve?",
      answer: "A decade of paying dues that nobody filmed.",
    },
    {
      question: "Who does Dee say repeats her view most loudly?",
      answer: "Musicians who broke into the industry later.",
    },
  ],
} satisfies ListenData;
