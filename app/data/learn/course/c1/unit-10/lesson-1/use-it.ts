import type { UseItData } from "../../../lesson-step-types";

export const useIt = {
  type: "use-it",
  slug: "use-it",
  label: "Use it",
  instruction:
    "Work in pairs. Student A has an audience profile; Student B has a message to deliver. Prepare a two-minute pitch together, then present it. Read the model once, then cover it.",
  prompts: [
    "Student A: read your audience profile and describe the listeners to B without showing the card. Say what they already believe, what they fear, and what they will resist.",
    "Student B: choose one finding or proposal from your message card and decide what A’s audience needs to hear first.",
    "Together, rewrite the opening so the argument is framed around the audience’s concerns rather than the speaker’s expertise.",
    "Student B: deliver the two-minute pitch. Use at least three passive structures and one discourse marker (crucially, admittedly, even so).",
    "Student A: give feedback on one moment that built credibility and one moment that risked alienating the audience. Then swap roles.",
  ],
  model: [
    ["A", "My audience is a room of clinic managers. They accept the data but they’re exhausted by pilots that never become policy."],
    ["B", "Then I shouldn’t begin with the method. What matters to them is whether this survives contact with a real budget."],
    ["A", "Exactly. If you open with the trial design, you’ll be seen as another researcher asking for patience."],
    ["B", "So the argument can be framed around their workload: the change reduces repeat appointments, and the evidence is presented in one page."],
    ["A", "That works. But don’t hide the uncertainty. If you sound certain about everything, they’ll assume you haven’t read your own data."],
    ["B", "Agreed. Crucially, the limits must be acknowledged early; otherwise, confidence will be mistaken for salesmanship."],
  ],
} satisfies UseItData;
