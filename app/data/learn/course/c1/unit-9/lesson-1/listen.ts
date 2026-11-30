import type { ListenData } from "../../../lesson-step-types";
import { mark } from "@/helpers/content";

export const listen = {
  type: "listen",
  slug: "listen",
  label: "Listen",
  instruction:
    "Listen to a wildlife vet and a reserve warden discussing a herd of goats on a small island.",
  audio: "",
  hideImagePlaceholder: true,
  dialogue: [
    [
      "Anika",
      [
        "The goats have stripped the hillside again. Gerard, we can’t keep postponing the decision.",
      ],
    ],
    [
      "Gerard",
      [
        "I know. But ",
        mark("whoever takes responsibility for an animal"),
        " must be prepared to meet its needs throughout its life, and these goats depend on us now.",
      ],
    ],
    [
      "Anika",
      [
        "They do. Yet animals ",
        mark("classified as pests"),
        " may nevertheless play an ",
        mark("indispensable role in an ecosystem"),
        " — and here they are destroying one.",
      ],
    ],
    [
      "Gerard",
      [
        mark("Whatever intelligence we recognize"),
        " in other species should influence how we justify using them, but it doesn’t settle this.",
      ],
    ],
    [
      "Anika",
      [
        "There’s also the welfare question. Ethical conservation requires ",
        mark("balancing individual welfare against"),
        " the survival of entire populations.",
      ],
    ],
    ["Gerard", ["So what are the options? Culling, relocation, or contraception."]],
    [
      "Anika",
      [
        "Relocation is expensive and often fails. Fertility control is slower but defensible.",
      ],
    ],
    ["Gerard", ["And if we do nothing, the birds disappear."]],
    [
      "Anika",
      [
        "Then we need evidence, not sentiment. Let’s count the birds, model the grazing pressure, and bring a proposal to the board.",
      ],
    ],
    [
      "Gerard",
      [
        "Agreed. ",
        mark("Whoever writes that proposal"),
        " must be honest about the welfare costs.",
      ],
    ],
    [
      "Anika",
      [
        "I’ll draft it. And we should explain to the public why a pest species still deserves ",
        mark("humane treatment"),
        ".",
      ],
    ],
  ],
  questionInstruction: "Listen once. Choose the correct answer.",
  question: "What decision are the speakers trying to reach?",
  options: [
    "Which seabird species to reintroduce",
    "How to control a goat population while protecting animal welfare",
    "Whether to open the reserve to tourists",
  ],
  answer: "How to control a goat population while protecting animal welfare",
  followUpInstruction:
    "Listen again. Answer in one short sentence, then compare with a partner.",
  followUp: [
    {
      question: "Why does Gerard hesitate to act immediately?",
      answer: "The goats now depend on people.",
    },
    {
      question: "What damage are the goats causing?",
      answer: "They are stripping the hillside and threatening the seabird colony.",
    },
    {
      question: "Which option does Anika consider defensible, and why?",
      answer: "Fertility control, because relocation is expensive and often fails.",
    },
    {
      question: "What evidence do they agree to gather?",
      answer: "A bird count and a model of grazing pressure.",
    },
    {
      question: "What must the proposal acknowledge?",
      answer: "The welfare costs.",
    },
  ],
} satisfies ListenData;
