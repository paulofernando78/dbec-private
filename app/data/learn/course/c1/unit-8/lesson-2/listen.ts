import type { ListenData } from "../../../lesson-step-types";
import { mark } from "@/helpers/content";

export const listen = {
  type: "listen",
  slug: "listen",
  label: "Listen",
  instruction:
    "Listen to two colleagues reviewing a campaign on the day before it launches.",
  audio: "",
  hideImagePlaceholder: true,
  dialogue: [
    [
      "Deborah",
      [
        "The launch campaign goes live on Monday. I want to be sure we can defend every claim in it.",
      ],
    ],
    [
      "Kai",
      [
        "The creative is strong. The headline “Upgrade before you’re left behind” ",
        mark("subtly implies"),
        " that responsible consumers ",
        mark("ought to replace"),
        " perfectly functional products.",
      ],
    ],
    [
      "Deborah",
      [
        "That’s exactly what worries me. ",
        mark("It is essential that sponsored content be identified"),
        " clearly enough for audiences to recognize it.",
      ],
    ],
    [
      "Kai",
      [
        "Agreed. And the committee ",
        mark("recommended that advertisers disclose"),
        " how personal data shapes individual offers, so the targeting has to be transparent.",
      ],
    ],
    [
      "Deborah",
      ["Then we label the partnership and add one line explaining how the audience was selected."],
    ],
    [
      "Kai",
      [
        "Fine. But I’d also query the influencer brief. Effective marketing ",
        mark("need not be manipulative"),
        ", but its persuasive methods should ",
        mark("remain open to scrutiny"),
        ".",
      ],
    ],
    ["Deborah", ["So no fake urgency and no invented stock limits."]],
    [
      "Kai",
      [
        "And no green claims we can’t evidence. Half the audience now assumes sustainability language is greenwashing.",
      ],
    ],
    ["Deborah", ["Let’s cut the eco wording entirely rather than defend it."]],
    [
      "Kai",
      [
        "One more thing: the ",
        mark("call to action"),
        " is quite aggressive. “Buy now or miss out” pressures people who are still deciding.",
      ],
    ],
    [
      "Deborah",
      ["I’ll soften it. “See the full range” gives them room to choose."],
    ],
    [
      "Kai",
      [
        "That feels honest. Persuasion and manipulation aren’t the same thing, and the audience can tell the difference.",
      ],
    ],
  ],
  questionInstruction: "Listen once. Choose the correct answer.",
  question: "What are Deborah and Kai doing?",
  options: [
    "Designing a logo for a new brand",
    "Complaining about a competitor’s advert",
    "Reviewing a campaign before it launches",
  ],
  answer: "Reviewing a campaign before it launches",
  followUpInstruction:
    "Listen again. Answer in one short sentence, then compare with a partner.",
  followUp: [
    {
      question: "Which headline do they criticise, and what does it imply?",
      answer: "“Upgrade before you’re left behind”, which implies functional products should be replaced.",
    },
    {
      question: "What does the committee recommend advertisers disclose?",
      answer: "How personal data shapes individual offers.",
    },
    {
      question: "Why do they remove the sustainability language?",
      answer: "Consumers now assume such claims are greenwashing.",
    },
    {
      question: "How will they change the call to action?",
      answer: "Replace “Buy now or miss out” with “See the full range”.",
    },
    {
      question: "What distinction does Kai make at the end?",
      answer: "Between persuasion and manipulation.",
    },
  ],
} satisfies ListenData;
