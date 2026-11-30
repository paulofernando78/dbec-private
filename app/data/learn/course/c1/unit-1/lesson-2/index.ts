import type { LessonContent } from "../../../a1/skeleton-lessons";
import { canYou } from "./can-you";
import { conceptCheck } from "./concept-check";
import { getReady } from "./get-ready";
import { languageFocus } from "./language-focus";
import { listen } from "./listen";
import { tryIt } from "./try-it";
import { useIt } from "./use-it";

export const c1Unit1Lesson2: LessonContent = {
  level: "c1",
  unit: { number: 1, title: "Friendship and Connection" },
  lesson: { number: 2, title: "Building Lasting Friendships" },
  finalTask:
    "Exchange a friendship problem with a partner, respond to their advice politely, and agree on two practical next steps using gerunds, infinitives, and re- verbs.",
  successCriteria: [
    "describes a friendship problem clearly and summarises a partner’s problem accurately",
    "gives advice using at least two gerund or infinitive patterns",
    "disagrees politely and supports the response with a reason",
  ],
  celtaPlan: {
    objective:
      "Discuss ways to meet people and maintain friendships, disagree politely, and share advice using gerund and infinitive constructions and verbs with the prefix re-.",
    evidence:
      "Learners summarise a partner’s problem, give two pieces of advice using gerund or infinitive patterns, and respond to advice with a polite qualification and a reason.",
    stages: [
      {
        name: "Lead-in (5 min)",
        interaction: "pairs, then class",
        purpose:
          "Interpret the picture and elicit ideas about reconnecting, disagreeing well, and maintaining trust.",
      },
      {
        name: "Listening for gist and stance (10 min)",
        interaction: "individual, then pairs",
        purpose:
          "Identify Priya’s worry, Sam’s advice, and the polite concession in I take your point, though ….",
      },
      {
        name: "Language analysis (15 min)",
        interaction: "teacher-class, then pairs",
        purpose:
          "Clarify meaning, form, and pronunciation of gerund and infinitive patterns and seven re- verbs; check meaning.",
      },
      {
        name: "Controlled practice (10 min)",
        interaction: "individual, then pairs",
        purpose:
          "Rebuild key sentences, attending to gerund versus infinitive choice.",
      },
      {
        name: "Communicative task (15 min)",
        interaction: "pairs",
        purpose:
          "Exchange a friendship problem, summarise it, give advice, and negotiate two next steps.",
      },
      {
        name: "Feedback and retry (5 min)",
        interaction: "teacher-class, then pairs",
        purpose:
          "Correct one priority error, then repeat the exchange with a new problem.",
      },
    ],
    feedbackFocus:
      "Prioritize gerund versus infinitive choice after mean, worth, agree, and rather than, and the polite disagreement frame I take your point, though ….",
  },
  steps: [getReady, listen, languageFocus, conceptCheck, tryIt, useIt, canYou],
};
