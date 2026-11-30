import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction:
    "Choose the answer that matches the meaning in context. Use the whole sentence, not only the highlighted words.",
  questions: [
    {
      context: "It is essential that sponsored content be identified clearly.",
      question: "Why is be used rather than is?",
      options: [
        "Because sponsored content is plural.",
        "Because the subjunctive follows It is essential that.",
        "Because the sentence is passive.",
      ],
      answer: "Because the subjunctive follows It is essential that.",
    },
    {
      context: "The committee recommended that advertisers disclose their methods.",
      question: "What does the sentence mean?",
      options: [
        "The committee proved that advertisers disclosed their methods.",
        "The committee advises advertisers to disclose their methods.",
        "The committee denied that advertisers disclose their methods.",
      ],
      answer: "The committee advises advertisers to disclose their methods.",
    },
    {
      context: "The advert implies that you ought to replace your phone.",
      question: "What does the advert do?",
      options: [
        "It suggests, without saying it outright, that a replacement is expected.",
        "It states directly that phones must be replaced.",
        "It criticises people who keep old phones.",
      ],
      answer: "It suggests, without saying it outright, that a replacement is expected.",
    },
    {
      context: "Effective marketing need not be manipulative.",
      question: "What does this mean?",
      options: [
        "Effective marketing is not necessarily manipulative.",
        "Effective marketing must not be manipulative.",
        "Effective marketing cannot be manipulative.",
      ],
      answer: "Effective marketing is not necessarily manipulative.",
    },
    {
      context: "The claim should remain open to scrutiny.",
      question: "What should happen to the claim?",
      options: [
        "It should be removed from the campaign.",
        "It should be accepted without question.",
        "It should be examined and challenged publicly.",
      ],
      answer: "It should be examined and challenged publicly.",
    },
  ],
} satisfies ConceptCheckData;
