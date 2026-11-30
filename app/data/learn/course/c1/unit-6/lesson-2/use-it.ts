import type { UseItData } from "../../../lesson-step-types";

export const useIt = {
  type: "use-it",
  slug: "use-it",
  label: "Use it",
  instruction:
    "Work in pairs. Student A asks for career advice; Student B responds as an experienced mentor. Read the model once, then cover it and use your own ideas.",
  prompts: [
    "Student A: describe your situation in three sentences. Say what you do now, what you want, and what is holding you back. Keep the details to yourself until B asks.",
    "Student B: ask about A’s definition of success and about how long they could sustain unpaid or badly paid work.",
    "Student B: give advice using will or would for typical behaviour, and at least two industry idioms (pay your dues, big break, overnight success, break into the industry).",
    "Student A: push back on one piece of advice and say what you would do differently.",
    "Swap roles and repeat with a different ambition.",
  ],
  model: [
    [
      "A",
      "I play in a wedding band four nights a week and write my own songs on Sundays. I want to tour properly, but I’m thirty-one and my savings are thin.",
    ],
    [
      "B",
      "What would success look like in three years — a label, a support slot, or simply playing your own material?",
    ],
    [
      "A",
      "Playing my own material to rooms of two hundred people. I don’t need a big break, just an audience.",
    ],
    [
      "B",
      "Then treat the wedding band as funding, not failure. Most musicians will tell you that paying your dues includes work nobody claps for.",
    ],
    [
      "A",
      "I worry that I’d spend another five years waiting for an opportunity that never comes.",
    ],
    [
      "B",
      "A seasoned performer would set a deadline rather than wait. Give yourself eighteen months, release three songs, and reassess.",
    ],
  ],
} satisfies UseItData;
