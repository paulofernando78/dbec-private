import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction:
    "Choose the answer that matches the meaning in context. Use the whole sentence, not only the highlighted words.",
  questions: [
    {
      context: "The more I listen to the album, the more restrained it sounds.",
      question: "What does the speaker mean?",
      options: [
        "The speaker likes the album less each time.",
        "The album becomes louder with each play.",
        "Closer listening reveals greater control.",
      ],
      answer: "Closer listening reveals greater control.",
    },
    {
      context:
        "The less predictable the rhythm is, the more actively the listener has to engage with it.",
      question: "What is the relationship between the two halves?",
      options: [
        "Predictable rhythms demand more attention.",
        "Attention and predictability are unrelated.",
        "Less predictability demands more attention.",
      ],
      answer: "Less predictability demands more attention.",
    },
    {
      context: "The arrangement is stripped back, but the song is emotionally direct.",
      question: "How would you describe the song?",
      options: [
        "Complex in texture but emotionally cold.",
        "Simple in texture yet immediate in feeling.",
        "Dense in texture and emotionally distant.",
      ],
      answer: "Simple in texture yet immediate in feeling.",
    },
    {
      context: "The more I hear the stripped-back arrangement, the more it grows on me.",
      question: "What is happening to the speaker’s opinion?",
      options: [
        "It has not changed at all.",
        "It is becoming more critical.",
        "It is improving gradually.",
      ],
      answer: "It is improving gradually.",
    },
    {
      context:
        "Her taste has become increasingly eclectic since streaming weakened genre boundaries.",
      question: "What does this say about her listening?",
      options: [
        "She now avoids unfamiliar music.",
        "She listens to a single genre exclusively.",
        "She now listens across many different styles.",
      ],
      answer: "She now listens across many different styles.",
    },
  ],
} satisfies ConceptCheckData;
