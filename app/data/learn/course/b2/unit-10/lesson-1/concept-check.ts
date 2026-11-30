import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction: "Choose the answer. Use meaning, stance, and context—not only the grammar form.",
  questions: [
    {
      context:
        "The thing that drives me up the wall is when people leave trash beside the recycling bins.",
      question: "What is the speaker complaining about?",
      options: [
        "People leaving trash beside the bins",
        "The number of recycling bins in the building",
        "The cost of collecting the trash",
      ],
      answer: "People leaving trash beside the bins",
    },
    {
      context: "What gets on my nerves is that they do it even when the bins are empty.",
      question: "What does gets on my nerves mean?",
      options: ["Irritates the speaker", "Amuses the speaker", "Confuses the speaker"],
      answer: "Irritates the speaker",
    },
    {
      context: "Something that bugs me is people who take up two seats.",
      question: "Which part names the annoying behavior?",
      options: ["people who take up two seats", "Something that bugs me", "two seats"],
      answer: "people who take up two seats",
    },
    {
      context: "The thing that bothers me is when my friends don’t arrive on time.",
      question: "Why is a when-clause used after is?",
      options: [
        "It identifies a situation rather than a person.",
        "It describes one completed past event.",
        "It replaces a missing relative pronoun.",
      ],
      answer: "It identifies a situation rather than a person.",
    },
    {
      context: "I hate to mention this, but the music has been very loud.",
      question: "Why does the speaker use I hate to mention this?",
      options: [
        "To sound tactful before complaining",
        "To apologize for playing music",
        "To refuse to discuss the problem",
      ],
      answer: "To sound tactful before complaining",
    },
  ],
} satisfies ConceptCheckData;
