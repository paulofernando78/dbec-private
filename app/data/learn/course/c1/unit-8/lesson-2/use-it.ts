import type { UseItData } from "../../../lesson-step-types";

export const useIt = {
  type: "use-it",
  slug: "use-it",
  label: "Use it",
  instruction:
    "Work in pairs. Student A presents a campaign; Student B reviews it against three ethical criteria. A knows the brief and the targeting method, B knows the criteria. Read the model once, then cover it and use your own campaign.",
  prompts: [
    "Student A: present the campaign in four sentences. Describe the headline, the influencer deal, the targeting method, and the call to action.",
    "Student B: ask one question about labelling and one about how the audience was selected.",
    "Student B: state two requirements using It is essential that … and I would recommend that …, and explain why each matters.",
    "Student A: accept one requirement, resist the other, and give a commercial reason.",
    "Student B: decide whether the campaign is persuasive or manipulative, and say what would have to change.",
  ],
  model: [
    ["A", "Our campaign uses influencer endorsement and targeted advertising, and I believe both are legitimate."],
    ["B", "I accept that. But it is essential that paid partnerships be labelled clearly, not hidden among hashtags."],
    ["A", "We do label them. The committee recommended that we disclose how personal data shapes individual offers, and we followed that."],
    ["B", "Then explain the targeting to me in plain language. Why does a customer who bought a pram start seeing adverts for nappies?"],
    ["A", "Because the data suggests a likely need. Effective marketing need not be manipulative, but I agree it should remain open to scrutiny."],
    ["B", "Show me the call to action, then. If it manufactures urgency, I’ll recommend that the wording be changed."],
  ],
} satisfies UseItData;
