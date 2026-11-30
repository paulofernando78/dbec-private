import type { LanguageFocusData } from "../../../lesson-step-types";
import { bold } from "@/helpers/content";

export const languageFocus = {
  type: "language-focus",
  slug: "language-focus",
  label: "Language focus",
  supportLanguage: "pt-BR",
  instruction:
    "Compare workplace conditions, qualify claims about what makes a job worth staying in, and discuss what success at work should mean, using adverb clauses of condition.",
  items: [
    [
      [
        bold("Provided that expectations remain transparent"),
        ", considerable autonomy can improve both motivation and accountability.",
      ],
      "Provided that sets a firm condition: autonomy helps only if people know exactly what is expected of them. It is stricter and more formal than if.",
      "Stress transparent and accountability, pause after the condition, and keep that weak.",
      "Provided that + present simple, subject + can/may/will + infinitive · provided (that) = only if",
      undefined,
      "Desde que as expectativas permaneçam transparentes, uma autonomia considerável pode melhorar tanto a motivação quanto a responsabilização.",
      "Condition clause: provided that",
    ],
    [
      [
        bold("Even if a company offers generous benefits"),
        ", poor management will eventually undermine retention.",
      ],
      "Even if means whether or not something is true: the generous benefits make no difference to the result. Even though would accept the fact as true and contrast with it instead.",
      "Stress generous and undermine, and give even if a slight rise before the main clause.",
      "Even if + present simple, subject + will + infinitive · even if ≠ even though",
      undefined,
      "Mesmo que uma empresa ofereça benefícios generosos, uma gestão ruim acabará minando a retenção.",
      "Condition clause: even if",
    ],
    [
      [
        bold("A resilient workplace succeeds insofar as"),
        " people feel safe enough to challenge ineffective decisions.",
      ],
      "Insofar as limits the claim: the workplace succeeds to that extent and no further. It signals a careful, academic stance rather than a simple cause and effect.",
      "Stress resilient and ineffective, and keep insofar as as one unit: /ɪnsəˈfɑːr əz/.",
      "insofar as + clause · formal · limits the extent of the main claim",
      undefined,
      "Um ambiente de trabalho resiliente tem sucesso na medida em que as pessoas se sentem seguras o bastante para contestar decisões ineficazes.",
      "Condition clause: insofar as",
    ],
    [
      [
        "Employees ",
        bold("flourish when"),
        " success is ",
        bold("measured by"),
        " meaningful outcomes rather than visible busyness.",
      ],
      "Flourish means grow, develop, and do well. When introduces the condition that allows this. Measured by names the standard used to judge success.",
      "Stress flourish and outcomes, and keep the two halves of rather than parallel.",
      "flourish when + present simple · be measured by + noun · rather than + noun",
      undefined,
      "Os funcionários prosperam quando o sucesso é medido por resultados significativos e não por uma agitação visível.",
      "Condition clause: when",
    ],
    [
      [
        bold("Unless managers make expectations explicit"),
        ", autonomy quickly turns into confusion.",
      ],
      "Unless means if not: in every case where expectations are not explicit, confusion follows. It already contains the negative, so a second not is wrong.",
      "Stress explicit and confusion, and pause after the condition.",
      "Unless + present simple, subject + verb · unless = if not",
      undefined,
      "A menos que os gestores deixem as expectativas explícitas, a autonomia rapidamente se transforma em confusão.",
      "Condition clause: unless",
    ],
    [
      [
        "She earned a promotion by ",
        bold("taking ownership of"),
        " a failing product and ",
        bold("holding herself accountable for"),
        " the recovery.",
      ],
      "Take ownership of means accept full responsibility for something. Hold yourself accountable for means accept that you will answer for the result, not merely the effort.",
      "Stress promotion and accountable, and link taking ownership and holding herself.",
      "earn + noun (a promotion, trust) · take ownership of + noun · hold someone accountable for + noun or -ing",
      undefined,
      "Ela conquistou uma promoção ao assumir a responsabilidade por um produto fracassado e se responsabilizar pela recuperação.",
      "Success at work",
    ],
  ],
} satisfies LanguageFocusData;
