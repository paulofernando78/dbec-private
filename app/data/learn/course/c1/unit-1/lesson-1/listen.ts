import type { ListenData } from "../../../lesson-step-types";
import { mark } from "@/helpers/content";

export const listen = {
  type: "listen",
  slug: "listen",
  label: "Listen",
  instruction:
    "Listen to two friends discussing whether one of them can still rely on an old friend.",
  audio: "",
  hideImagePlaceholder: true,
  dialogue: [
    ["Nadia", ["You look preoccupied. Is everything all right?"]],
    [
      "Owen",
      [
        "It’s Daniel. He cancelled again at the last minute, and I’m starting to wonder whether I can ",
        mark("count on"),
        " him.",
      ],
    ],
    [
      "Nadia",
      [
        "That’s frustrating. But you’ve known each other since school, haven’t you? You ",
        mark("have a lot in common"),
        ".",
      ],
    ],
    [
      "Owen",
      [
        "We do. And when things go wrong, he’s always ",
        mark("had my back"),
        ". I just don’t want to become someone who ",
        mark("keeps score"),
        ".",
      ],
    ],
    [
      "Nadia",
      [
        "There’s a difference between keeping score and expecting ",
        mark("reciprocity"),
        ". A friendship should feel balanced.",
      ],
    ],
    [
      "Owen",
      [
        "Exactly. I’d rather he ",
        mark("spoke frankly"),
        " and told me he’s overwhelmed than make excuses.",
      ],
    ],
    ["Nadia", ["Have you said that to him?"]],
    [
      "Owen",
      ["Not yet. I don’t want to sound ", mark("judgmental"), "."],
    ],
    [
      "Nadia",
      [
        "You can be ",
        mark("perceptive"),
        " without being judgmental. Tell him what you’ve noticed and ask what’s going on.",
      ],
    ],
    [
      "Owen",
      [
        "You’re right. I’ll call him tonight. Thanks — I knew I could ",
        mark("fall back on"),
        " you.",
      ],
    ],
    [
      "Nadia",
      ["That’s what friends are for. Just don’t ", mark("take it for granted"), "."],
    ],
  ],
  questionInstruction: "Listen once. Choose the correct answer.",
  question: "What is Owen’s main concern?",
  options: [
    "Whether he should end a friendship at work",
    "Whether he can rely on his friend Daniel",
    "Whether Nadia has been avoiding him",
  ],
  answer: "Whether he can rely on his friend Daniel",
  followUpInstruction:
    "Listen again. Answer in one short sentence, then compare with a partner.",
  followUp: [
    {
      question: "Why is Owen disappointed?",
      answer: "Daniel cancelled again at the last minute.",
    },
    {
      question: "What does Owen say Daniel does when things go wrong?",
      answer: "He has Owen’s back.",
    },
    {
      question: "What distinction does Nadia draw?",
      answer: "Between keeping score and expecting reciprocity.",
    },
    {
      question: "What does Nadia advise Owen to do?",
      answer: "Tell Daniel what he has noticed and ask what is going on.",
    },
    {
      question: "What does Owen decide to do?",
      answer: "Call Daniel that night.",
    },
  ],
} satisfies ListenData;
