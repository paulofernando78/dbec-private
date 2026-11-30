import type { ListenData } from "../../../lesson-step-types";
import { mark } from "@/helpers/content";

export const listen = {
  type: "listen",
  slug: "listen",
  label: "Listen",
  instruction:
    "Listen to two flatmates discussing the smart lock that their building has just installed.",
  audio: "",
  hideImagePlaceholder: true,
  dialogue: [
    [
      "Clara",
      [
        "The building has installed a smart lock. You now need an app to get into your own flat.",
      ],
    ],
    [
      "Yusuf",
      [
        "That’s exactly the kind of thing I approach with ",
        mark("guarded optimism"),
        " rather than either enthusiasm or ",
        mark("outright suspicion"),
        ".",
      ],
    ],
    [
      "Clara",
      ["Optimism? It stopped recognising my phone twice this morning."],
    ],
    [
      "Yusuf",
      [
        mark("Having outsourced routine decisions to algorithms"),
        ", we may gradually ",
        mark("lose confidence"),
        " in our own judgment. But the lock does mean nobody has to carry keys.",
      ],
    ],
    [
      "Clara",
      [
        mark("Constantly being prompted to upgrade"),
        " creates the impression that existing tools are ",
        mark("prematurely obsolete"),
        ".",
      ],
    ],
    ["Yusuf", ["That’s fair. The last update only added a redesigned menu."]],
    [
      "Clara",
      [
        mark("Far from making"),
        " life simpler, it added a layer of administration nobody had asked for.",
      ],
    ],
    [
      "Yusuf",
      [
        "Still, technology becomes genuinely useful when it ",
        mark("recedes into the background"),
        " ",
        mark("instead of demanding attention"),
        ". A lock should be invisible.",
      ],
    ],
    ["Clara", ["Then let’s ask the building to keep the keypad as a backup."]],
    [
      "Yusuf",
      [
        "Good idea. ",
        mark("Not having read the terms"),
        ", I’d rather not depend on the app alone.",
      ],
    ],
    ["Clara", ["Agreed. I’ll write to the management company this evening."]],
  ],
  questionInstruction: "Listen once. Choose the correct answer.",
  question: "What do Clara and Yusuf agree on?",
  options: [
    "The smart lock should be removed completely",
    "The latest update has improved the app",
    "The building should keep a way in that does not depend on the app",
  ],
  answer: "The building should keep a way in that does not depend on the app",
  followUpInstruction:
    "Listen again. Answer in one short sentence, then compare with a partner.",
  followUp: [
    {
      question: "What does Clara now need in order to enter her flat?",
      answer: "An app on her phone.",
    },
    {
      question: "How many times did the lock fail this morning?",
      answer: "Twice.",
    },
    {
      question: "What did the last update actually change?",
      answer: "A redesigned menu.",
    },
    {
      question: "What does Yusuf say a lock should be?",
      answer: "Invisible.",
    },
    {
      question: "What will Clara do this evening?",
      answer: "Write to the management company.",
    },
  ],
} satisfies ListenData;
