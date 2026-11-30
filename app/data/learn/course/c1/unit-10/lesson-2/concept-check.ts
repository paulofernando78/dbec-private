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
        "A great deal of informal language is systematic, even when traditional guides label it incorrect.",
      question: "What does the sentence claim about informal language?",
      options: [
        "It follows its own patterns rather than lacking patterns.",
        "It has no rules of any kind.",
        "It should be avoided in every context.",
      ],
      answer: "It follows its own patterns rather than lacking patterns.",
    },
    {
      context:
        "Neither regional variation nor conversational grammar is evidence of careless thinking.",
      question: "What is being denied?",
      options: [
        "That grammar can ever be described.",
        "That variation and conversational grammar show laziness.",
        "That regional accents exist.",
      ],
      answer: "That variation and conversational grammar show laziness.",
    },
    {
      context:
        "The majority of speakers adjust their language instinctively according to context and relationship.",
      question: "What do most speakers do?",
      options: [
        "They speak the same way in every situation.",
        "They plan every sentence before speaking.",
        "They change their language automatically to suit the situation.",
      ],
      answer: "They change their language automatically to suit the situation.",
    },
    {
      context:
        "Appropriateness depends on purpose: what works in a message may undermine a formal proposal.",
      question: "What does this tell us about language choice?",
      options: [
        "The same wording can succeed in one genre and fail in another.",
        "Formal proposals are always better written.",
        "Messages and proposals follow identical conventions.",
      ],
      answer: "The same wording can succeed in one genre and fail in another.",
    },
    {
      context: "A number of linguists argue that correctness is a matter of convention.",
      question: "Which pattern does the sentence use?",
      options: [
        "a number of + plural noun + singular verb",
        "the number of + plural noun + plural verb",
        "a number of + plural noun + plural verb",
      ],
      answer: "a number of + plural noun + plural verb",
    },
  ],
} satisfies ConceptCheckData;
