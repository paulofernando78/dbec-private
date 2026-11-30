import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction:
    "Choose the answer that matches the meaning in context. Use the whole sentence, not only the highlighted words.",
  questions: [
    {
      context:
        "Provided that expectations remain transparent, autonomy improves motivation.",
      question: "What does provided that do in this sentence?",
      options: [
        "It suggests the condition is unlikely to be met.",
        "It denies that autonomy has any effect.",
        "It makes autonomy depend on one firm condition.",
      ],
      answer: "It makes autonomy depend on one firm condition.",
    },
    {
      context:
        "Even if a company offers generous benefits, poor management will undermine retention.",
      question: "What does even if imply?",
      options: [
        "Generous benefits will not be enough to prevent the problem.",
        "The company does not actually offer generous benefits.",
        "Generous benefits always keep employees in their jobs.",
      ],
      answer: "Generous benefits will not be enough to prevent the problem.",
    },
    {
      context:
        "A resilient workplace succeeds insofar as people feel safe to challenge decisions.",
      question: "How strong is the link the speaker makes?",
      options: [
        "Success depends on that safety, and the claim goes no further than that.",
        "Safety and success are completely unrelated.",
        "Safety guarantees success in every respect.",
      ],
      answer:
        "Success depends on that safety, and the claim goes no further than that.",
    },
    {
      context:
        "A manager reports: “Since we started reviewing outcomes instead of hours, people have begun proposing changes of their own.”",
      question: "Which sentence best describes the situation?",
      options: [
        "Employees are accountable only for visible busyness.",
        "Employees are flourishing because success is now measured by meaningful outcomes.",
        "Employees are undermining retention because of the benefits package.",
      ],
      answer:
        "Employees are flourishing because success is now measured by meaningful outcomes.",
    },
    {
      context:
        "___ managers make expectations explicit, autonomy turns into confusion.",
      question: "Which word completes the sentence?",
      options: [
        "Insofar as",
        "Unless",
        "Even if",
      ],
      answer: "Unless",
    },
  ],
} satisfies ConceptCheckData;
