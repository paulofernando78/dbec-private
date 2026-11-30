import type { LanguageFocusData } from "../../../lesson-step-types";
import { bold } from "@/helpers/content";

export const languageFocus = {
  type: "language-focus",
  slug: "language-focus",
  label: "Language focus",
  supportLanguage: "pt-BR",
  instruction:
    "Discuss business decisions and hypothetical outcomes, and describe working relationships, using inverted conditionals and prepositions that follow work.",
  items: [
    [
      [
        bold("Had the founders scaled more aggressively"),
        ", the company might have sacrificed the trust that distinguished it.",
      ],
      "The founders did not scale that aggressively. The sentence imagines the opposite past and its likely consequence. Had replaces if in a third conditional and removes the need for a comma after if.",
      "Stress scaled and sacrificed, keep had weak (/həd/), and pause briefly after aggressively.",
      "Had + subject + past participle, subject + might/would/could have + past participle · no if",
      undefined,
      "Tivessem os fundadores crescido de forma mais agressiva, a empresa talvez tivesse sacrificado a confiança que a distinguia.",
      "Inverted third conditional",
    ],
    [
      [
        bold("Were demand to fall suddenly"),
        ", their dependence on a single market would become a serious liability.",
      ],
      "Demand has not fallen. The sentence imagines a possible future fall and its consequence. Were to is a formal alternative to if demand fell and sounds more remote and hypothetical.",
      "Stress demand and liability, keep were to light (/wə tə/), and let the voice fall on liability.",
      "Were + subject + to + infinitive, subject + would + infinitive · no if",
      undefined,
      "Caso a demanda caísse de repente, a dependência de um único mercado se tornaria um risco sério.",
      "Inverted second conditional",
    ],
    [
      [
        bold("Should the partnership proceed"),
        ", both companies will need to work toward a genuinely shared strategy.",
      ],
      "The partnership may or may not go ahead. Should presents the possibility neutrally: it does not suggest that the deal is likely, desirable, or already agreed.",
      "Stress partnership and strategy, keep should weak (/ʃəd/), and pause after proceed.",
      "Should + subject + infinitive, subject + will + infinitive · no if",
      undefined,
      "Caso a parceria avance, as duas empresas precisarão trabalhar em direção a uma estratégia genuinamente compartilhada.",
      "Inverted first conditional",
    ],
    [
      [
        "The team ",
        bold("worked through"),
        " several prototypes before ",
        bold("arriving at"),
        " a commercially viable design.",
      ],
      "Work through means deal with something step by step until it is finished. Arrive at means reach a decision, solution, or design after thought or discussion.",
      "Stress through and viable, link worked through, and keep at weak in arriving at.",
      "work through + noun · arrive at + noun (a decision, an agreement, a design)",
      undefined,
      "A equipe analisou vários protótipos até chegar a um design comercialmente viável.",
      "Prepositions after work",
    ],
    [
      [
        "She ",
        bold("works for"),
        " a manufacturer in Leeds, where she ",
        bold("works on"),
        " product design alongside the founders.",
      ],
      "Work for names your employer. Work on names the project, product, or task you spend your time improving.",
      "Stress Leeds and design, keep for and on weak, and link works on smoothly.",
      "work for + employer · work on + project or task · work with + people",
      undefined,
      "Ela trabalha para uma fabricante em Leeds, onde atua no design de produtos ao lado dos fundadores.",
      "Prepositions after work",
    ],
    [
      [
        "It took three meetings to ",
        bold("work out"),
        " who would own the intellectual property.",
      ],
      "Work out means resolve a problem or reach an answer after effort or discussion. It is common in business contexts for calculations, agreements, and ownership.",
      "Stress out in work out, and stress property at the end of the sentence.",
      "work out + clause or noun · work something out (separable)",
      undefined,
      "Foram necessárias três reuniões para definir quem seria dono da propriedade intelectual.",
      "Phrasal verbs with work",
    ],
  ],
} satisfies LanguageFocusData;
