import type { ListenData } from "../../../lesson-step-types";
import { mark } from "@/helpers/content";

export const listen = {
  type: "listen",
  slug: "listen",
  label: "Listen",
  instruction:
    "Listen to two teachers choosing a nominee for a community award.",
  audio: "",
  hideImagePlaceholder: true,
  dialogue: [
    ["Hugo", ["We have to nominate someone for the community award by Friday. Any thoughts?"]],
    ["Sofia", ["Rosa, who runs the food bank. She’s been doing it for eleven years."]],
    [
      "Hugo",
      ["Isn’t there someone more visible? The chair of the fundraising committee, perhaps."],
    ],
    [
      "Sofia",
      [
        "That’s exactly why I’d choose Rosa. ",
        mark("Everyday heroism often consists of stepping up"),
        " repeatedly when attention and recognition are unlikely.",
      ],
    ],
    ["Hugo", ["True. And she never mentions it. I only found out from a parent."]],
    [
      "Sofia",
      [
        "She ",
        mark("comes across as"),
        " ",
        mark("self-effacing"),
        ", but she won’t back down on a principle. Last year she refused a donation with conditions attached.",
      ],
    ],
    ["Hugo", ["That’s the sort of thing students should see."]],
    [
      "Sofia",
      [
        "I ",
        mark("look up to"),
        " people who remain principled when doing so comes at a genuine personal cost. She lost her funding over that decision.",
      ],
    ],
    ["Hugo", ["Would she even accept an award? She might find it embarrassing."]],
    [
      "Sofia",
      [
        "Then frame it as recognition for the team. An effective ",
        mark("role model"),
        " acknowledges mistakes instead of constructing an image of effortless perfection, and she’s open about what the food bank still can’t do.",
      ],
    ],
    ["Hugo", ["Right. I’ll write the nomination tonight and ask her before I submit it."]],
  ],
  questionInstruction: "Listen once. Choose the correct answer.",
  question: "Why does Sofia prefer Rosa for the award?",
  options: [
    "She is the most senior teacher at the school.",
    "Her contribution is sustained and receives no attention.",
    "She has raised more money than anyone else.",
  ],
  answer: "Her contribution is sustained and receives no attention.",
  followUpInstruction:
    "Listen again. Answer in one short sentence, then compare with a partner.",
  followUp: [
    {
      question: "How long has Rosa run the food bank?",
      answer: "Eleven years.",
    },
    {
      question: "Who told Hugo about Rosa’s work?",
      answer: "A parent.",
    },
    {
      question: "What did Rosa refuse last year?",
      answer: "A donation with conditions attached.",
    },
    {
      question: "What did that decision cost her?",
      answer: "Her funding.",
    },
    {
      question: "How does Sofia suggest framing the award?",
      answer: "As recognition for the team.",
    },
  ],
} satisfies ListenData;
