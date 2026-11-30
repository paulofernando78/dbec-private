import type { UseItData } from "../../../lesson-step-types";

export const useIt = {
  type: "use-it",
  slug: "use-it",
  label: "Use it",
  instruction:
    "Work in pairs. Student A runs a wildlife sanctuary and presents a case; Student B advises on ethics. A knows the animal and the constraints, B has the welfare criteria. Read the model once, then cover it and use your own case.",
  prompts: [
    "Student A: present the case in four sentences. Say what the animal is, how it was kept, and what your sanctuary can offer.",
    "Student B: ask about the species’ needs, lifespan, and social behaviour before you respond.",
    "Student B: state one non-negotiable requirement with Whoever … must … and one with Whatever … should ….",
    "Student A: explain the funding constraint and propose a compromise that protects the animal’s welfare.",
    "Swap roles and repeat with a different animal and a different constraint.",
  ],
  model: [
    ["A", "We’ve been asked to take in a confiscated parrot. The owner kept it in a small cage for eleven years."],
    ["B", "Whoever takes it on must be prepared to meet its needs for decades. Parrots are long-lived and socially complex."],
    ["A", "We can offer an aviary and a companion bird, but the enclosure needs funding."],
    ["B", "Then be precise about the species. Whatever intelligence we recognize in it should shape the space you build, not just the food you provide."],
    ["A", "Some of our donors argue that money is better spent on wild populations."],
    ["B", "Ethical conservation requires balancing individual welfare against the survival of entire populations. Explain both costs to them and let them choose."],
  ],
} satisfies UseItData;
