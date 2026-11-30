import type { UseItData } from "../../../lesson-step-types";

export const useIt = {
  type: "use-it",
  slug: "use-it",
  label: "Use it",
  instruction:
    "Work in pairs. One of you has seen the film on your card; the other has read only the reviews. Reconstruct a balanced verdict together. Read the model once, then cover it and use your own ideas.",
  prompts: [
    "Student A: you have seen the film. Describe two things it does well and one thing it does badly, without using the review vocabulary on your card.",
    "Student B: you have read the reviews. Summarise the critical consensus, then say which part of it you now doubt.",
    "Student A: respond to the review you doubt. Use admittedly, curiously, or honestly to mark your stance.",
    "Student B: ask about the ending. Did it resolve the story, refuse to resolve it, or something in between?",
    "Together: write one sentence that both of you would sign and one reservation you would add, then swap cards and repeat with the second film.",
  ],
  model: [
    ["A", "I saw it last night. The photography is extraordinary, and the two leads are restrained without being cold."],
    ["B", "The reviews call it visually arresting but narratively thin. Would you accept that?"],
    ["A", "Admittedly, the plot repeats itself in the second hour. But the repetition is doing something — it makes the waiting feel endless."],
    ["B", "So the weakness is deliberate? That’s a generous reading."],
    ["A", "Honestly, it’s a partial one. What I found most compelling was its refusal to offer a tidy resolution, and that refusal is also why the middle drags."],
    ["B", "Then I’d sign a sentence praising the ending and warning about the pacing."],
  ],
} satisfies UseItData;
