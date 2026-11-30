import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction: "Choose the answer. Use meaning, stance, and context—not only the grammar form.",
  questions: [
    {
      context: "By this time next year, your confidence will have increased enormously.",
      question: "What does the future perfect emphasize here?",
      options: [
        "The change will be complete by that future point.",
        "The change is happening at this moment.",
        "The change may never happen at all.",
      ],
      answer: "The change will be complete by that future point.",
    },
    {
      context: "By the end of the program, I’ll have been studying French for eighteen months.",
      question: "What does this sentence focus on?",
      options: [
        "How long the activity will have continued by a future point",
        "How many courses he will finish next week",
        "Which level he reached before the program began",
      ],
      answer: "How long the activity will have continued by a future point",
    },
    {
      context: "I’m looking forward to participating in community events and taking advantage of every opportunity.",
      question: "Why is participating in the -ing form?",
      options: [
        "To is a preposition here, so it is followed by a gerund.",
        "It is the present continuous after look forward.",
        "It replaces a past participle in a passive phrase.",
      ],
      answer: "To is a preposition here, so it is followed by a gerund.",
    },
    {
      context: "I’m a little scared of studying in another language.",
      question: "Which preposition completes scared?",
      options: ["of", "about", "with"],
      answer: "of",
    },
    {
      context: "Once you’ve become accustomed to daily life there, you’ll wonder why you were so worried.",
      question: "What does become accustomed to mean?",
      options: [
        "Become familiar with something over time",
        "Refuse to accept a new routine",
        "Forget how a place used to be",
      ],
      answer: "Become familiar with something over time",
    },
  ],
} satisfies ConceptCheckData;
