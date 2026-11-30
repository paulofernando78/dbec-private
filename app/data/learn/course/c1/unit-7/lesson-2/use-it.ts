import type { UseItData } from "../../../lesson-step-types";

export const useIt = {
  type: "use-it",
  slug: "use-it",
  label: "Use it",
  instruction:
    "Work in pairs. Student A proposes a change; Student B responds as a sceptical stakeholder. Read the model once, then cover it and use your own ideas.",
  prompts: [
    "Student A: present a change you would make to your school, workplace, or neighbourhood. Give the plan, the reason, and the timetable, but do not mention the objections.",
    "Student B: react as a sceptical stakeholder. Say what the plan seems to threaten, using as if or as though.",
    "Student A: respond by describing how the change will alter the way people use the space or the process.",
    "Student B: offer one condition that would make you support the plan from the outset.",
    "Swap roles and repeat with a different proposal.",
  ],
  model: [
    [
      "A",
      "I’d turn the staff car park into a garden and bicycle storage. The work starts in March and finishes before summer.",
    ],
    [
      "B",
      "People will react as if you were taking something away from them, not offering something.",
    ],
    [
      "A",
      "I expect that. But the change alters the way people arrive, not how much space they have.",
    ],
    [
      "B",
      "Some colleagues will behave as though the decision were already made and nobody had consulted them.",
    ],
    [
      "A",
      "Then we consult first. If those affected shape the design from the outset, the change is more likely to endure.",
    ],
    [
      "B",
      "Agreed, on one condition: keep two spaces for staff who cannot cycle. Then I’ll support it.",
    ],
  ],
} satisfies UseItData;
