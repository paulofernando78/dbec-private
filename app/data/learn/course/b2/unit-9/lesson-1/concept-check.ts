import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction: "Choose the answer. Use meaning, stance, and context—not only the grammar form.",
  questions: [
    {
      context:
        "While students in my country usually wait to be invited, people here jump into the discussion.",
      question: "What does while signal here?",
      options: [
        "A contrast between two groups of students",
        "A period of time during a seminar",
        "A cause and its result",
      ],
      answer: "A contrast between two groups of students",
    },
    {
      context:
        "Unlike people who accept every tradition, I think questioning a custom can lead to positive change.",
      question: "What does the speaker imply about people who accept every tradition?",
      options: [
        "They differ from her in their attitude to customs.",
        "They agree with her about the value of change.",
        "They have never discussed customs with her.",
      ],
      answer: "They differ from her in their attitude to customs.",
    },
    {
      context:
        "In contrast to my previous school, disagreement is encouraged—as long as it’s respectful.",
      question: "What is being compared?",
      options: [
        "Her previous school and her current one",
        "Disagreement and respect",
        "Two teachers at the same school",
      ],
      answer: "Her previous school and her current one",
    },
    {
      context: "Most students seem fairly conventional, except for a few who enjoy challenging every rule.",
      question: "Who is excluded from the general statement?",
      options: [
        "A few students who challenge rules",
        "All the conventional students",
        "The teachers in the seminar",
      ],
      answer: "A few students who challenge rules",
    },
    {
      context: "The groups behave similarly, except that one is more formal.",
      question: "Why is except that used instead of except for?",
      options: [
        "Because a complete clause follows.",
        "Because a noun phrase follows.",
        "Because the statement is negative.",
      ],
      answer: "Because a complete clause follows.",
    },
  ],
} satisfies ConceptCheckData;
