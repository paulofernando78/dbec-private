import type { UseItData } from "../../../lesson-step-types";

export const useIt = {
  type: "use-it",
  slug: "use-it",
  label: "Use it",
  instruction:
    "Work in pairs. One of you is a producer pitching a new programme; the other is a commissioner with audience data the producer has not seen. Negotiate a version you would both greenlight. Read the model once, then cover it and use your own ideas.",
  prompts: [
    "Student A: pitch your programme in four sentences. Name the genre, the premise, and the decision the audience will make each week.",
    "Student B: share the audience data on your card. Which part of the pitch does it support, and which part does it contradict?",
    "Student B: ask what happens if the audience makes the least interesting choice. How does the format cope?",
    "Student A: answer with the structure so … that or such … that to explain the consequence for the production.",
    "Together: agree on one change to the pitch and one risk you are willing to accept, then swap cards and pitch the second programme.",
  ],
  model: [
    ["A", "It’s a returning drama with a new town each season. The premise is so flexible that we can recast it without losing the title."],
    ["B", "Our data says viewers abandon shows when the cast changes completely. Familiarity is what holds them."],
    ["A", "Then we keep one character across seasons — an investigator who moves from town to town."],
    ["B", "That works. But the format needs uncertainty too, or it becomes a procedural with a new postcode."],
    ["A", "So we let the audience decide which suspect the investigator follows first. It’s such a simple device that it changes every episode."],
    ["B", "Agreed. Greenlight it, provided the finale still belongs to the writers."],
  ],
} satisfies UseItData;
