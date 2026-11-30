import type { ListenData } from "../../../lesson-step-types";
import { mark } from "@/helpers/content";

export const listen = {
  type: "listen",
  slug: "listen",
  label: "Listen",
  instruction:
    "Listen to a researcher rehearsing a keynote with a communications coach.",
  audio: "",
  hideImagePlaceholder: true,
  dialogue: [
    ["Clara", ["How’s the keynote coming along? You looked uneasy when we spoke on Friday."]],
    [
      "Ravi",
      [
        "Honestly, I’m still writing it for the wrong room. I keep explaining my methodology as if everyone there were a specialist.",
      ],
    ],
    [
      "Clara",
      [
        "That’s the first thing to fix. A persuasive argument is ",
        mark("strengthened by being framed"),
        " around the audience’s concerns rather than the speaker’s expertise.",
      ],
    ],
    [
      "Ravi",
      [
        "I know, but the findings are complicated. I don’t want to simplify them until they’re inaccurate.",
      ],
    ],
    [
      "Clara",
      [
        "Complex findings ",
        mark("should be communicated"),
        " accurately without ",
        mark("being buried"),
        " beneath technical terminology. Say what changed for patients, then show the mechanism.",
      ],
    ],
    ["Ravi", ["And if half the room disagrees with my conclusions?"]],
    [
      "Clara",
      [
        mark("Having established common ground"),
        ", you can introduce disagreement without ",
        mark("alienating"),
        " anyone. Open with the problem you all recognise.",
      ],
    ],
    ["Ravi", ["So I earn the right to be controversial."]],
    [
      "Clara",
      [
        "Exactly. Crucially, uncertainty ",
        mark("must be acknowledged"),
        "; otherwise, confidence may be ",
        mark("mistaken for"),
        " credibility.",
      ],
    ],
    [
      "Ravi",
      [
        "That matches my instinct. I’d rather say what we still don’t know than pretend the evidence is settled.",
      ],
    ],
    [
      "Clara",
      ["Then say it early. If it arrives at the end, it sounds like an afterthought."],
    ],
    [
      "Ravi",
      ["Understood. I’ll restructure the opening tonight and rehearse the first three minutes tomorrow."],
    ],
  ],
  questionInstruction: "Listen once. Choose the correct answer.",
  question: "What is Clara’s main piece of advice?",
  options: [
    "Avoid mentioning any uncertainty in the findings.",
    "Build the talk around what matters to the audience.",
    "Remove every technical detail from the talk.",
  ],
  answer: "Build the talk around what matters to the audience.",
  followUpInstruction:
    "Listen again. Answer in one short sentence, then compare with a partner.",
  followUp: [
    {
      question: "Why does Ravi say he is writing for the wrong room?",
      answer: "He explains his methodology as if everyone were a specialist.",
    },
    {
      question: "What does Clara want him to explain before the mechanism?",
      answer: "What changed for patients.",
    },
    {
      question: "How can Ravi introduce disagreement safely?",
      answer: "By opening with a problem the audience recognises.",
    },
    {
      question: "Which impression does Clara want him to avoid?",
      answer: "Confidence being mistaken for credibility.",
    },
    {
      question: "When should the uncertainty appear?",
      answer: "Early in the talk.",
    },
  ],
} satisfies ListenData;
