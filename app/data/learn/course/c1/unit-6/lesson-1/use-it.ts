import type { UseItData } from "../../../lesson-step-types";

export const useIt = {
  type: "use-it",
  slug: "use-it",
  label: "Use it",
  instruction:
    "Work in pairs. Student A recommends an album; Student B decides whether to listen. Read the model once, then cover it and use your own ideas.",
  prompts: [
    "Student A: choose an album or artist you know well, but do not name the genre. Describe the arrangement, the rhythm, and the production in three sentences.",
    "Student B: ask one question about how demanding the album is, and one about how it made A feel.",
    "Student A: answer using at least two double comparatives (the more …, the more …).",
    "Student B: say whether you will listen, and give a condition, such as which track to start with.",
    "Swap roles and repeat with a different album.",
  ],
  model: [
    [
      "A",
      "I’d start with the third track. The arrangement is unusually stripped back for this band, and the production leaves plenty of space.",
    ],
    ["B", "Does it demand much attention, or can it play in the background?"],
    [
      "A",
      "The more closely you listen, the more detail you notice, but the melodies work on a first hearing too.",
    ],
    ["B", "And how did it make you feel the first time?"],
    [
      "A",
      "Honestly, it was emotionally direct in a way I hadn’t expected. It grows on you rather than impressing you immediately.",
    ],
    [
      "B",
      "Then I’ll try the third track tonight, and I’ll give it two listens before I decide.",
    ],
  ],
} satisfies UseItData;
