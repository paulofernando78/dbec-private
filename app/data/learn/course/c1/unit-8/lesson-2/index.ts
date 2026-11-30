import type { LessonContent } from "../../../a1/skeleton-lessons";
import { canYou } from "./can-you";
import { conceptCheck } from "./concept-check";
import { getReady } from "./get-ready";
import { languageFocus } from "./language-focus";
import { listen } from "./listen";
import { tryIt } from "./try-it";
import { useIt } from "./use-it";

export const c1Unit8Lesson2: LessonContent = {
  level: "c1",
  unit: { number: 8, title: "Shopping, Influence, and Choice" },
  lesson: { number: 2, title: "Behind the Marketing Message" },
  finalTask:
    "Present a marketing campaign to a reviewer, defend its methods, and negotiate changes that keep it persuasive without becoming manipulative.",
  successCriteria: [
    "describes a campaign’s headline, targeting, and call to action precisely",
    "uses the subjunctive accurately after essential, recommend, and insist at least three times",
    "draws a defensible line between persuasion and manipulation and responds to a challenge",
  ],
  celtaPlan: {
    objective:
      "Discuss advertising strategies, evaluate the ethics of marketing practices, and support opinions about consumer behaviour using verbs in the subjunctive and vocabulary for marketing techniques.",
    evidence:
      "Learners present a campaign, answer two ethical challenges, and agree on at least one concrete change, using subjunctive forms and marketing vocabulary accurately.",
    stages: [
      {
        name: "Lead-in (5 min)",
        interaction: "pairs, then class",
        purpose:
          "Interpret the advert in the picture and elicit where persuasion ends and manipulation begins.",
      },
      {
        name: "Listening for gist and stance (10 min)",
        interaction: "individual, then pairs",
        purpose:
          "Identify the criticised headline, the disclosure requirement, and Kai’s distinction between persuasion and manipulation.",
      },
      {
        name: "Language analysis (15 min)",
        interaction: "teacher-class, then pairs",
        purpose:
          "Clarify meaning, form, and pronunciation of subjunctive patterns and six marketing expressions, then check meaning.",
      },
      {
        name: "Controlled practice (10 min)",
        interaction: "individual, then pairs",
        purpose:
          "Rebuild key sentences, attending to base-form verbs after subjunctive triggers.",
      },
      {
        name: "Communicative task (15 min)",
        interaction: "pairs",
        purpose:
          "Present a campaign, challenge its ethics, and negotiate a concrete change to its wording or targeting.",
      },
      {
        name: "Feedback and retry (5 min)",
        interaction: "teacher-class, then pairs",
        purpose:
          "Correct one priority error, then repeat the review with a different campaign.",
      },
    ],
    feedbackFocus:
      "Prioritize base-form verbs after It is essential that, recommend that, and insist that, and the difference between need not and must not.",
  },
  steps: [getReady, listen, languageFocus, conceptCheck, tryIt, useIt, canYou],
};
