import type { UseItData } from "../../../lesson-step-types";

export const useIt = {
  type: "use-it",
  slug: "use-it",
  label: "Use it",
  instruction:
    "Work in pairs. Student A has lived with a piece of technology for a year; Student B has a complaint about the same kind of device. Each of you holds information the other needs. Read the model once, then cover it and use your own examples.",
  prompts: [
    "Student A: describe one device you depend on, what it has replaced in your routine, and one thing it does badly.",
    "Student B: ask how often it fails and what you do when it does. Do not describe your own experience yet.",
    "Student B: describe a failure you have had with a similar device and how you responded at the time.",
    "Student A: respond with guarded optimism, outright suspicion, or quiet resignation, and explain where that attitude comes from.",
    "Together: agree on what the device must do to earn its place, and one function you would refuse to hand over to it.",
  ],
  model: [
    [
      "A",
      "I’ve used a smart thermostat for a year. It replaced the timer I never learned to programme, and it heats the flat before I get home.",
    ],
    [
      "B",
      "How often does it get it wrong, and what happens when the internet drops?",
    ],
    [
      "A",
      "Twice this winter it ignored the schedule. When the connection fails, it reverts to a default that’s far too warm.",
    ],
    [
      "B",
      "Mine did the same. Having set it once, I assumed it would learn, but it kept heating an empty room all weekend.",
    ],
    [
      "A",
      "That’s the trade-off. I approach it with guarded optimism rather than outright suspicion, because the flat is warmer than it used to be.",
    ],
    [
      "B",
      "Then keep the thermostat, but leave the radiator valves manual. Far from making life simpler, full automation gave you one more thing to monitor.",
    ],
  ],
} satisfies UseItData;
