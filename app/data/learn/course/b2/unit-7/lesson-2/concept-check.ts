import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction: "Choose the answer. Use meaning, stance, and context—not only the grammar form.",
  questions: [
    {
      context: "Isn’t it strange how often people check their phones during a conversation?",
      question: "What is Lila doing?",
      options: [
        "Offering an opinion and inviting Andre to agree",
        "Asking for a fact that she does not know",
        "Criticising Andre directly",
      ],
      answer: "Offering an opinion and inviting Andre to agree",
    },
    {
      context: "It is distracting, isn’t it?",
      question: "What does the tag question do?",
      options: [
        "It invites Andre to confirm the statement.",
        "It turns the statement into a command.",
        "It shows that Andre disagrees with himself.",
      ],
      answer: "It invites Andre to confirm the statement.",
    },
    {
      context: "That may be true, but aren’t we receiving more information than we can process?",
      question: "What is Lila’s stance?",
      options: [
        "She partly agrees and then challenges the point.",
        "She completely agrees with Andre.",
        "She refuses to discuss the topic.",
      ],
      answer: "She partly agrees and then challenges the point.",
    },
    {
      context: "Furthermore, misinformation spreads quickly through social platforms.",
      question: "What does furthermore do?",
      options: [
        "It adds another supporting point.",
        "It introduces a contrast.",
        "It gives a concrete example.",
      ],
      answer: "It adds another supporting point.",
    },
    {
      context: "Clearer standards would help; therefore, users could make better-informed choices.",
      question: "What relationship does therefore express?",
      options: ["Result", "Contrast", "Example"],
      answer: "Result",
    },
  ],
} satisfies ConceptCheckData;
