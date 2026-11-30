import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction: "Choose the answer. Use meaning, stance, and context—not only the grammar form.",
  questions: [
    {
      context: "It’s a city that has incredible nightlife and an efficient transportation system.",
      question: "What does the clause that has incredible nightlife do?",
      options: [
        "It identifies what kind of city Seoul is.",
        "It adds optional extra information about Seoul.",
        "It contrasts Seoul with another city.",
      ],
      answer: "It identifies what kind of city Seoul is.",
    },
    {
      context: "Kyoto, which is famous for its temples, might be calmer in the fall.",
      question: "What do the commas around which tell you?",
      options: [
        "The information is extra rather than essential.",
        "The clause defines which city is meant.",
        "The speaker is unsure about the temples.",
      ],
      answer: "The information is extra rather than essential.",
    },
    {
      context: "The neighborhoods where the traditional houses are located do look beautiful.",
      question: "What does where refer to?",
      options: ["A place", "A time", "A reason"],
      answer: "A place",
    },
    {
      context: "October is also the month when the autumn colors are at their best.",
      question: "Why does Elena use when?",
      options: ["To define a time", "To define a place", "To add a contrast"],
      answer: "To define a time",
    },
    {
      context: "I know what you mean, but I care more about historic neighborhoods and green spaces than shopping.",
      question: "What is Elena doing?",
      options: [
        "Disagreeing politely and stating her priority",
        "Agreeing completely with Marcus",
        "Changing the subject away from cities",
      ],
      answer: "Disagreeing politely and stating her priority",
    },
  ],
} satisfies ConceptCheckData;
