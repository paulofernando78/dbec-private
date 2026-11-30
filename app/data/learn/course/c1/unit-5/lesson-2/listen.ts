import type { ListenData } from "../../../lesson-step-types";
import { mark } from "@/helpers/content";

export const listen = {
  type: "listen",
  slug: "listen",
  label: "Listen",
  instruction:
    "Listen to two television producers working out how to follow up a successful series.",
  audio: "",
  hideImagePlaceholder: true,
  dialogue: [
    [
      "Jonas",
      ["So the streaming service wants a follow-up to The Long Count. Same premise, new cast."],
    ],
    [
      "Meera",
      [
        "The premise was ",
        mark("so adaptable that"),
        " it generated entirely different stories each season. That’s rare.",
      ],
    ],
    [
      "Jonas",
      [
        "It also featured ",
        mark("such morally ambiguous characters that"),
        " viewers constantly reassessed their loyalties.",
      ],
    ],
    [
      "Meera",
      [
        "Which is why the audience stayed. A successful format gives them ",
        mark("familiarity"),
        " while leaving enough uncertainty to ",
        mark("sustain curiosity"),
        ".",
      ],
    ],
    ["Jonas", ["Agreed. So what do we change?"]],
    [
      "Meera",
      [
        "Our ",
        mark("concept combines"),
        " investigative storytelling with live audience decisions that ",
        mark("alter the outcome"),
        ".",
      ],
    ],
    ["Jonas", ["Live decisions? That’s ambitious. What if the audience votes for the dullest option?"]],
    [
      "Meera",
      ["Then the writers have to make it interesting. The uncertainty is the format, not a risk to it."],
    ],
    [
      "Jonas",
      [
        "And the budget? Live episodes are ",
        mark("so expensive that"),
        " we’d need a ",
        mark("co-production"),
        ".",
      ],
    ],
    ["Meera", ["I’ve already spoken to two. Neither said no."]],
    [
      "Jonas",
      ["Then let’s take it to the commissioning editor. If she asks about endings, we say the audience writes them."],
    ],
    ["Meera", ["Carefully. We promise a shape, not a guarantee."]],
  ],
  questionInstruction: "Listen once. Choose the correct answer.",
  question: "What are Jonas and Meera deciding?",
  options: [
    "Whether to cancel a series because its ratings have fallen",
    "Which actors to cast in a period drama",
    "How to develop a new format in which the audience shapes the story",
  ],
  answer: "How to develop a new format in which the audience shapes the story",
  followUpInstruction:
    "Listen again. Answer in one short sentence, then compare with a partner.",
  followUp: [
    {
      question: "What does the streaming service want?",
      answer: "A follow-up to The Long Count.",
    },
    {
      question: "Why did viewers keep reassessing their loyalties?",
      answer: "The characters were morally ambiguous.",
    },
    {
      question: "What keeps an audience curious, according to Meera?",
      answer: "Enough uncertainty alongside familiarity.",
    },
    {
      question: "What worries Jonas about live decisions?",
      answer: "The audience might choose something dull.",
    },
    {
      question: "What will they do next?",
      answer: "Take the idea to the commissioning editor.",
    },
  ],
} satisfies ListenData;
