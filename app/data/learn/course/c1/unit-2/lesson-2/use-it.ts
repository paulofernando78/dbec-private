import type { UseItData } from "../../../lesson-step-types";

export const useIt = {
  type: "use-it",
  slug: "use-it",
  label: "Use it",
  instruction:
    "Work in pairs. You are debriefing after an interview. Student A has notes on the candidate’s appearance and posture; Student B has notes on the candidate’s behaviour. Do not show your notes. Read the model once, then cover it and use your own details.",
  prompts: [
    "Student A: describe the candidate’s dress, posture, and manner of speaking in three sentences, without reading your notes word for word.",
    "Student B: ask two questions about details that might complicate A’s description.",
    "Student B: reveal one behaviour that confirmed the first impression and one that contradicted it.",
    "Together: use two cleft sentences to say what really shaped the impression and what it may have concealed.",
    "Decide whether to invite the candidate back, and name the one quality you would test at a second interview.",
  ],
  model: [
    [
      "A",
      "He arrived early, in a dark suit that was immaculate but slightly out of date. He stood very straight and waited to be invited to sit.",
    ],
    [
      "B",
      "Did he make eye contact when he answered, or did he look at his notes?",
    ],
    [
      "A",
      "He looked at each of us in turn. The effect was formal, almost guarded.",
    ],
    [
      "B",
      "That matches my notes, until the last question. What struck me wasn’t his preparation, but how funny he was about his own mistake.",
    ],
    [
      "A",
      "So the formality wasn’t coldness. It may have been nerves, and the humour only appeared once he relaxed.",
    ],
    [
      "B",
      "Then let’s invite him back. What I want to test is how he handles disagreement, not how well he dresses.",
    ],
  ],
} satisfies UseItData;
