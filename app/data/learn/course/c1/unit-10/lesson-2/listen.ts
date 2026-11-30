import type { ListenData } from "../../../lesson-step-types";
import { mark } from "@/helpers/content";

export const listen = {
  type: "listen",
  slug: "listen",
  label: "Listen",
  instruction:
    "Listen to two colleagues deciding how formal the language in a bank’s app notifications should be.",
  audio: "",
  hideImagePlaceholder: true,
  dialogue: [
    ["Jonas", ["I’ve had another complaint about our notifications. A customer says the tone is sloppy."]],
    ["Miriam", ["Sloppy in what way? Did she quote anything?"]],
    [
      "Jonas",
      ["We wrote “we’re gonna fix this soon”. She thinks it makes us sound careless with her money."],
    ],
    [
      "Miriam",
      [
        "She has a point about that message. But ",
        mark("a great deal of informal language is systematic"),
        ", even when traditional guides label it incorrect.",
      ],
    ],
    ["Jonas", ["So we rewrite everything in full form and never contract a verb again?"]],
    [
      "Miriam",
      [
        "Not at all. ",
        mark("The majority of speakers adjust their language"),
        " instinctively according to context and relationship. A chat message and a legal notice aren’t the same genre.",
      ],
    ],
    ["Jonas", ["Some of the team still insist that contractions are simply bad English."]],
    [
      "Miriam",
      [
        mark("Neither regional variation nor conversational grammar is"),
        " evidence of careless thinking. Still, ",
        mark("appropriateness depends on purpose"),
        ": what works in a message may undermine a formal proposal.",
      ],
    ],
    ["Jonas", ["Then we need more than one version of every notification."]],
    [
      "Miriam",
      [
        "Three, ideally: one for the app, one for email, one for anything a regulator might read. And a short note explaining why the register changes.",
      ],
    ],
    [
      "Jonas",
      [
        "That will take time, but at least we’ll stop arguing the same point every week. We’ll finally ",
        mark("speak the same language"),
        " about tone.",
      ],
    ],
    ["Miriam", ["Exactly. Put the note in the style guide and I’ll review the first draft on Thursday."]],
  ],
  questionInstruction: "Listen once. Choose the correct answer.",
  question: "What are Jonas and Miriam trying to settle?",
  options: [
    "Whether the customer’s complaint should be answered formally.",
    "How the bank’s tone should change from one kind of message to another.",
    "Whether contractions should be banned throughout the company.",
  ],
  answer: "How the bank’s tone should change from one kind of message to another.",
  followUpInstruction:
    "Listen again. Answer in one short sentence, then compare with a partner.",
  followUp: [
    {
      question: "Which phrase did the customer object to?",
      answer: "“We’re gonna fix this soon.”",
    },
    {
      question: "What does Miriam say traditional guides do?",
      answer: "They label systematic informal language incorrect.",
    },
    {
      question: "How many versions of each notification does Miriam want?",
      answer: "Three.",
    },
    {
      question: "What should the short note explain?",
      answer: "Why the register changes.",
    },
    {
      question: "What does Miriam agree to review?",
      answer: "The first draft of the note.",
    },
  ],
} satisfies ListenData;
