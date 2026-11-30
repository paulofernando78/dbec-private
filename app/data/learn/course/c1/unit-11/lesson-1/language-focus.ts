import type { LanguageFocusData } from "../../../lesson-step-types";
import { bold } from "@/helpers/content";

export const languageFocus = {
  type: "language-focus",
  slug: "language-focus",
  label: "Language focus",
  supportLanguage: "pt-BR",
  instruction:
    "Discuss people who have made a significant impact, describe the qualities and values behind exceptional achievement, and organise major events chronologically using compound and superlative compound adjectives.",
  items: [
    [
      [
        "Her ",
        bold("long-term, evidence-based"),
        " campaign transformed an issue that policymakers had largely ignored.",
      ],
      "Compound adjectives join two or more words into one modifier before a noun. Long-term describes how long the work lasted; evidence-based describes what the method rests on.",
      "Stress long and evid, and mark the hyphen with a slight break: /ˌlɒŋ ˈtɜːm, ˈevɪdəns beɪst/.",
      "adjective or noun + hyphen + participle + noun · no plural -s inside the compound",
      undefined,
      "Sua campanha de longo prazo e baseada em evidências transformou uma questão que os formuladores de políticas haviam praticamente ignorado.",
      "Compound adjectives",
    ],
    [
      [
        "Rather than pursuing the ",
        bold("highest-profile"),
        " opportunity, he focused on work with the greatest potential impact.",
      ],
      "The superlative of a compound adjective keeps the superlative first and the hyphen intact. Highest-profile ranks opportunities by visibility, not by importance.",
      "Stress high and pro, and keep the superlative ending unstressed: /ˈhaɪɪst ˈprəʊfaɪl/.",
      "the + superlative + hyphenated compound + noun · rather than + -ing",
      undefined,
      "Em vez de buscar a oportunidade de maior visibilidade, ele se concentrou no trabalho com o maior impacto potencial.",
      "Superlative compound adjectives",
    ],
    [
      [
        "The ",
        bold("most far-reaching"),
        " achievements often result from sustained collaboration rather than individual brilliance.",
      ],
      "Most forms the superlative of a multi-word adjective. Far-reaching means having extensive and lasting influence.",
      "Stress far and reach, keep most weak: /məst ˈfɑː riːtʃɪŋ/.",
      "the most + adjective + participle + noun · result from + noun",
      undefined,
      "As conquistas de maior alcance costumam resultar de colaboração sustentada, e não de brilho individual.",
      "Superlative compound adjectives",
    ],
    [
      [
        bold("Only after years of incremental progress"),
        " did the project gain international recognition.",
      ],
      "Only after at the start of a sentence triggers inversion of auxiliary and subject. It emphasises how late the recognition arrived relative to the work.",
      "Stress only and recognition, and let progress fall before the inverted did.",
      "Only after + noun phrase + auxiliary + subject + base verb",
      undefined,
      "Somente depois de anos de progresso incremental o projeto conquistou reconhecimento internacional.",
      "Ordering events chronologically",
    ],
    [
      [
        "It was a ",
        bold("hard-won"),
        ", ",
        bold("slow-burning"),
        " success rather than an overnight one.",
      ],
      "Hard-won means achieved only after considerable effort. Slow-burning means developing gradually over a long period rather than suddenly.",
      "Stress hard and won equally, and keep the hyphen audible as a small break between them.",
      "adjective + past participle · adjective + present participle · hyphenated before a noun",
      undefined,
      "Foi um sucesso conquistado com esforço e de amadurecimento lento, não algo repentino.",
      "Compound adjectives",
    ],
    [
      [
        bold("Having spent a decade building local partnerships"),
        ", she was finally in a position to influence national policy.",
      ],
      "The perfect participle clause places one completed action before the main clause, which compresses a long career into a single frame.",
      "Stress decade and policy, weaken having, and link it to spent: /ˈhævɪŋ spent/.",
      "Having + past participle + object, + main clause",
      undefined,
      "Depois de passar uma década construindo parcerias locais, ela finalmente estava em posição de influenciar a política nacional.",
      "Ordering events chronologically",
    ],
  ],
} satisfies LanguageFocusData;
