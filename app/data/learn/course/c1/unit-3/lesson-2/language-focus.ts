import type { LanguageFocusData } from "../../../lesson-step-types";
import { bold } from "@/helpers/content";

export const languageFocus = {
  type: "language-focus",
  slug: "language-focus",
  label: "Language focus",
  supportLanguage: "pt-BR",
  instruction:
    "Describe technology problems, discuss attitudes toward new technology, and evaluate its impact on everyday life using -ing clauses and collocations that express different attitudes.",
  items: [
    [
      [
        bold("Having outsourced routine decisions to algorithms"),
        ", we may gradually ",
        bold("lose confidence in"),
        " our own judgment.",
      ],
      "A perfect participle clause names an action completed before the main one: first we handed decisions over, then confidence weakened. Lose confidence in means become less sure of something.",
      "Stress outsourced, gradually, confidence, and judgment, and pause clearly after the comma.",
      "Having + past participle + main clause · outsource + noun + to + noun · lose confidence in + noun",
      undefined,
      "Tendo terceirizado decisões rotineiras para algoritmos, podemos perder gradualmente a confiança no nosso próprio julgamento.",
      "Perfect participle clauses",
    ],
    [
      [
        "I approach new technology with ",
        bold("guarded optimism"),
        " rather than either enthusiasm or ",
        bold("outright suspicion"),
        ".",
      ],
      "Guarded optimism is cautious hope: you expect some benefit but keep your reservations. Outright suspicion is complete distrust with no willingness to be persuaded. The rather than either … or … frame places the speaker between two extremes.",
      "Stress guarded, optimism, enthusiasm, and suspicion, and give the three attitudes equal weight.",
      "approach + noun + with + noun · rather than either X or Y · guarded optimism / outright suspicion",
      undefined,
      "Encaro novas tecnologias com otimismo cauteloso, em vez de entusiasmo ou desconfiança total.",
      "Collocations for attitudes",
    ],
    [
      [
        bold("Constantly being prompted to upgrade"),
        " creates the impression that existing tools are ",
        bold("prematurely obsolete"),
        ".",
      ],
      "Being prompted is a passive -ing clause, and here the whole clause is the subject of creates. Prematurely obsolete means treated as out of date before it genuinely is.",
      "Stress constantly, prompted, impression, and prematurely, and keep being weak.",
      "adverb + being + past participle as subject · create the impression that + clause · be prematurely obsolete",
      undefined,
      "Ser constantemente instado a atualizar cria a impressão de que as ferramentas existentes estão obsoletas antes do tempo.",
      "-ing clauses as subjects",
    ],
    [
      [
        "Technology becomes genuinely useful when it ",
        bold("recedes into the background"),
        " ",
        bold("instead of demanding attention"),
        ".",
      ],
      "Recede into the background means become unobtrusive, almost unnoticed. Instead of + gerund names the behaviour that is rejected. The sentence defines good design by its invisibility.",
      "Stress genuinely, background, and attention, and link instead of.",
      "when + present simple · recede into the background · instead of + gerund",
      undefined,
      "A tecnologia se torna realmente útil quando recua para o segundo plano em vez de exigir atenção.",
      "-ing clauses after prepositions",
    ],
    [
      [
        bold("Not having read"),
        " the terms, most users accept them with ",
        bold("quiet resignation"),
        ".",
      ],
      "Not having read is a negative perfect participle: the users did not read the terms before accepting. Quiet resignation means accepting something without protest, even without agreement.",
      "Stress read, terms, users, quiet, and resignation, and place the main stress on resignation.",
      "Not having + past participle + main clause · accept + noun + with + noun",
      undefined,
      "Sem ter lido os termos, a maioria dos usuários os aceita com uma resignação silenciosa.",
      "Perfect participle clauses",
    ],
    [
      [
        bold("Far from making"),
        " life simpler, the app added a layer of administration nobody had asked for.",
      ],
      "Far from + gerund denies the expected result and often introduces a surprising opposite. A layer of administration is an extra set of steps that feels bureaucratic.",
      "Stress far, simpler, layer, and administration, and pause after simpler.",
      "far from + gerund, + main clause · a layer of + noun",
      undefined,
      "Longe de simplificar a vida, o aplicativo acrescentou uma camada de burocracia que ninguém tinha pedido.",
      "-ing clauses after prepositions",
    ],
  ],
} satisfies LanguageFocusData;
