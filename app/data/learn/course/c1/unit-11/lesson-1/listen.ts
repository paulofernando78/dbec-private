import type { ListenData } from "../../../lesson-step-types";
import { mark } from "@/helpers/content";

export const listen = {
  type: "listen",
  slug: "listen",
  label: "Listen",
  instruction:
    "Listen to two podcast producers planning an episode about a public-health reformer.",
  audio: "",
  hideImagePlaceholder: true,
  dialogue: [
    ["Lena", ["Where are we with the episode on Amara Osei?"]],
    [
      "Ade",
      [
        "I’ve mapped the timeline, but the middle still drags. The temptation is to open with the award and work backwards.",
      ],
    ],
    [
      "Lena",
      [
        "Don’t. Her ",
        mark("long-term, evidence-based"),
        " campaign transformed an issue that policymakers had largely ignored. The award came last.",
      ],
    ],
    ["Ade", ["So we start with the clinic records from 1998?"]],
    [
      "Lena",
      [
        "Yes, then the rejection letters. ",
        mark("Only after years of incremental progress"),
        " did the project gain international recognition.",
      ],
    ],
    ["Ade", ["And the colleague who took the flashier job in the capital?"]],
    [
      "Lena",
      [
        "Keep him. ",
        mark("Rather than pursuing the highest-profile opportunity"),
        ", he focused on work with the greatest potential impact. That contrast is the story.",
      ],
    ],
    ["Ade", ["Some listeners will still want a lone genius, though."]],
    [
      "Lena",
      [
        mark("The most far-reaching achievements"),
        " often result from sustained collaboration rather than ",
        mark("individual brilliance"),
        ". Say that plainly, or the episode becomes a fairy tale.",
      ],
    ],
    ["Ade", ["So the through-line is patience rather than talent."]],
    [
      "Lena",
      [
        "Patience with a strategy. She was single-minded about the evidence and flexible about almost everything else.",
      ],
    ],
    ["Ade", ["I’ll restructure the second act tonight and send you the new outline."]],
  ],
  questionInstruction: "Listen once. Choose the correct answer.",
  question: "What problem are Lena and Ade solving?",
  options: [
    "The award ceremony has been postponed.",
    "The episode loses momentum in its middle section.",
    "They cannot find anyone willing to be interviewed.",
  ],
  answer: "The episode loses momentum in its middle section.",
  followUpInstruction:
    "Listen again. Answer in one short sentence, then compare with a partner.",
  followUp: [
    {
      question: "What does Ade want to open with?",
      answer: "The award.",
    },
    {
      question: "Which material does Lena want first?",
      answer: "The clinic records from 1998.",
    },
    {
      question: "Why does Lena keep the colleague in the episode?",
      answer: "To show the contrast between profile and impact.",
    },
    {
      question: "What could turn the episode into a fairy tale?",
      answer: "Presenting the achievement as individual brilliance.",
    },
    {
      question: "How does Lena describe Amara’s approach?",
      answer: "Single-minded about evidence, flexible about everything else.",
    },
  ],
} satisfies ListenData;
