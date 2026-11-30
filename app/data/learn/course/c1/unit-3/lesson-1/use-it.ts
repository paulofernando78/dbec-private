import type { UseItData } from "../../../lesson-step-types";

export const useIt = {
  type: "use-it",
  slug: "use-it",
  label: "Use it",
  instruction:
    "Work in pairs. You are reviewing a new tool before it is released. Student A leads the research team and has the trial results; Student B represents the people who will be affected and has a separate set of reports. Do not show your notes. Read the model once, then cover it and use your own case.",
  prompts: [
    "Student A: present the tool and its two strongest benefits. Leave the unresolved safety signal for later.",
    "Student B: ask who was excluded from the trial and who will bear the risk if it fails.",
    "Student A: reveal the safety signal and name one group it may affect more than others.",
    "Student B: reveal the reports you hold, then propose one condition for release.",
    "Together: agree on one condition, one safeguard, and one measure you will monitor after release.",
  ],
  model: [
    [
      "A",
      "The tool reads scans faster than a radiologist and flags cases that are easy to miss. In the pilot, it cut reporting time by a third.",
    ],
    [
      "B",
      "Who was in the pilot, and who was left out? I’m asking because the people in this room won’t be the ones using it at night.",
    ],
    [
      "A",
      "The trial excluded patients over eighty. There is also a signal in one subgroup that we haven’t explained.",
    ],
    [
      "B",
      "That matters. The potential is immense, but the safeguards remain unevenly developed, and the people over eighty are the ones who bear the risk.",
    ],
    [
      "A",
      "I accept that. Caution need not impede progress, provided the uncertainty is acknowledged rather than minimized.",
    ],
    [
      "B",
      "Then release it with a mandatory log for every override, and publish the error rates quarterly. A pilot study is not the same as a guarantee.",
    ],
  ],
} satisfies UseItData;
