import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction:
    "Choose the answer that matches the meaning in context. Read the whole sentence, not only the highlighted words.",
  questions: [
    {
      context:
        "A persuasive argument is strengthened by being framed around the audience’s concerns.",
      question: "What makes the argument stronger?",
      options: [
        "It demonstrates how much the speaker knows.",
        "It avoids any reference to the audience.",
        "It addresses what the audience already cares about.",
      ],
      answer: "It addresses what the audience already cares about.",
    },
    {
      context:
        "Complex findings should be communicated accurately without being buried beneath technical terminology.",
      question: "What does the sentence recommend?",
      options: [
        "Remove all detail so the talk stays simple.",
        "Use as much technical language as possible.",
        "Keep the detail but remove the jargon that hides it.",
      ],
      answer: "Keep the detail but remove the jargon that hides it.",
    },
    {
      context:
        "Having established common ground, the speaker can introduce disagreement without alienating the audience.",
      question: "When does the disagreement come?",
      options: [
        "Instead of establishing any agreement.",
        "After the speaker has shown what they share with the audience.",
        "Before the speaker has explained the topic at all.",
      ],
      answer: "After the speaker has shown what they share with the audience.",
    },
    {
      context:
        "Uncertainty must be acknowledged; otherwise, confidence may be mistaken for credibility.",
      question: "What is the risk of hiding uncertainty?",
      options: [
        "The presentation may become too short.",
        "The audience may read confidence as proof of expertise.",
        "The audience may ask too many questions.",
      ],
      answer: "The audience may read confidence as proof of expertise.",
    },
    {
      context: "Complex findings should be communicated accurately.",
      question: "Which pattern does the sentence use?",
      options: [
        "modal + being + past participle",
        "modal + be + past participle",
        "modal + past participle without be",
      ],
      answer: "modal + be + past participle",
    },
  ],
} satisfies ConceptCheckData;
