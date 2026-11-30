import type { LessonContent } from "../../../a1/skeleton-lessons";
import { canYou } from "./can-you";
import { conceptCheck } from "./concept-check";
import { getReady } from "./get-ready";
import { languageFocus } from "./language-focus";
import { listen } from "./listen";
import { tryIt } from "./try-it";
import { useIt } from "./use-it";

export const c1Unit4Lesson2: LessonContent = {
  level: "c1",
  unit: { number: 4, title: "Beliefs, Luck, and the Unexplained" },
  lesson: { number: 2, title: "Truth, Hoaxes, and Doubt" },
  finalTask:
    "Present an unusual claim to a partner, test it with questions about its source, and agree on which claim you would publish and what you would add to protect readers, using passive reporting clauses and adjectives of truth and fabrication.",
  successCriteria: [
    "reports a claim without naming a source, using two passive reporting structures accurately",
    "places the reported action before the report with to have been or to have plus past participle",
    "distinguishes unfounded, unsubstantiated, and fabricated when judging evidence",
  ],
  celtaPlan: {
    objective:
      "Report what other people believe, tell stories about unusual claims, and analyze hoaxes and why people create them using passive reporting clauses and adjectives related to truth and fabrication.",
    evidence:
      "Learners present a claim in three sentences, use at least three passive reporting structures accurately, and justify one judgement about whether the claim is credible, unsubstantiated, or fabricated.",
    stages: [
      {
        name: "Lead-in (5 min)",
        interaction: "pairs, then class",
        purpose:
          "Interpret the picture and elicit which details would make a claim seem credible or suspicious.",
      },
      {
        name: "Listening for gist and stance (10 min)",
        interaction: "individual, then pairs",
        purpose:
          "Identify why the video convinced Callum and what Ruth means by a claim that remains culturally durable.",
      },
      {
        name: "Language analysis (15 min)",
        interaction: "teacher-class, then pairs",
        purpose:
          "Clarify meaning, form, and pronunciation of six passive reporting structures and truth adjectives, then check meaning.",
      },
      {
        name: "Controlled practice (10 min)",
        interaction: "individual, then pairs",
        purpose:
          "Rebuild key sentences, attending to the perfect infinitive after passive reports.",
      },
      {
        name: "Communicative task (15 min)",
        interaction: "pairs",
        purpose:
          "Present two competing claims, question their sources, and agree on which one is publishable.",
      },
      {
        name: "Feedback and retry (5 min)",
        interaction: "teacher-class, then pairs",
        purpose:
          "Correct one priority error, then repeat the task with the second claim card.",
      },
    ],
    feedbackFocus:
      "Prioritize the perfect infinitive in passive reports (is believed to have been edited) and the difference between unfounded, unsubstantiated, and fabricated.",
  },
  steps: [getReady, listen, languageFocus, conceptCheck, tryIt, useIt, canYou],
};
