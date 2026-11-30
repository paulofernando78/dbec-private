import type { ListenData } from "../../../lesson-step-types";
import { mark } from "@/helpers/content";

export const listen = {
  type: "listen",
  slug: "listen",
  label: "Listen",
  instruction:
    "Listen to two friends discussing a jacket that has to go back to the shop.",
  audio: "",
  hideImagePlaceholder: true,
  dialogue: [
    [
      "Ivy",
      ["You’ve been on that website for an hour. Are you buying another jacket?"],
    ],
    [
      "Marcus",
      [
        "I’m trying to decide. The retailer ",
        mark("offered me a refund"),
        " on the last one, but I asked them to ",
        mark("exchange the item"),
        " instead.",
      ],
    ],
    ["Ivy", ["So what’s the problem?"]],
    [
      "Marcus",
      [
        "The replacement doesn’t fit either. And honestly, I only bought the first one because it was reduced. A ",
        mark("genuine bargain"),
        " saves you money only if it replaces something you actually intended to buy.",
      ],
    ],
    ["Ivy", ["That sounds like an ", mark("impulse buy"), "."]],
    [
      "Marcus",
      [
        "It was. An impulse buy feels exciting in the moment and produces ",
        mark("buyer’s remorse"),
        " by the weekend.",
      ],
    ],
    [
      "Ivy",
      [
        "Then stop refreshing the page. ",
        mark("Shop around"),
        " before you ",
        mark("splash out on"),
        " anything else.",
      ],
    ],
    [
      "Marcus",
      [
        "I usually do. But work has been stressful, and ",
        mark("compulsive shopping"),
        " provides temporary relief while creating longer-term financial pressure.",
      ],
    ],
    ["Ivy", ["I know that feeling. What did the assistant say when you called?"]],
    [
      "Marcus",
      [
        "She ",
        mark("explained the refund policy to me"),
        ", but she couldn’t recommend a cheaper alternative in my size.",
      ],
    ],
    [
      "Ivy",
      [
        "Before you buy another one, work out what you actually need. Don’t let a sale talk you into a second jacket you never planned on.",
      ],
    ],
    [
      "Marcus",
      ["Fair. I’ll send this one back and wait a week before I decide."],
    ],
  ],
  questionInstruction: "Listen once. Choose the correct answer.",
  question: "Why is Marcus still looking at the website?",
  options: [
    "He is checking the delivery date of an order.",
    "He needs a replacement jacket that actually fits.",
    "He wants to buy a present for Ivy.",
  ],
  answer: "He needs a replacement jacket that actually fits.",
  followUpInstruction:
    "Listen again. Answer in one short sentence, then compare with a partner.",
  followUp: [
    {
      question: "What did Marcus ask the retailer to do?",
      answer: "Exchange the item rather than refund it.",
    },
    {
      question: "Why does he think the first jacket was not a real bargain?",
      answer: "He never intended to buy a jacket.",
    },
    {
      question: "What does he say compulsive shopping provides?",
      answer: "Temporary relief, followed by financial pressure.",
    },
    {
      question: "What does Ivy tell him to do before spending more?",
      answer: "Shop around and wait before deciding.",
    },
    {
      question: "What will he do with the jacket?",
      answer: "Send it back.",
    },
  ],
} satisfies ListenData;
