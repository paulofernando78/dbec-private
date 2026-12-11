import type { JobInterviewQuestion } from "@/data/learn/specific-purposes/job-interviews/types";

import { frontend } from "./desenvolvedor-de-software/frontend";
import { backend } from "./desenvolvedor-de-software/backend";
import { fullstack } from "./desenvolvedor-de-software/fullstack";
import { cozinheiro } from "./cozinheiro";
import { analistaDeMercadoFinanceiro } from "./analista-de-mercado-financeiro";
import { vendedor } from "./vendedor";
import { enfermeiro } from "./enfermeiro";

export const difficultSituation: JobInterviewQuestion = {
  id: "difficult-situation",
  question: "Tell me about a difficult situation and how you handled it.",
  translation: "Conte sobre uma situação difícil e como você lidou com ela.",
  focus:
    "A empresa quer ver como você pensa, se comunica e resolve problemas na prática.",
  starters: [
    {
      en: "Last year … happened during …",
      pt: "No ano passado, … aconteceu durante …",
    },
    {
      en: "First, I …",
      pt: "Primeiro, eu …",
    },
    {
      en: "Then I …",
      pt: "Depois eu …",
    },
    {
      en: "In the end, we …",
      pt: "No fim, nós …",
    },
  ],
  areas: [
    frontend,
    backend,
    fullstack,
    cozinheiro,
    analistaDeMercadoFinanceiro,
    vendedor,
    enfermeiro,
  ],
  expressions: [
    { en: "deployment", pt: "implantação/publicação de software" },
    { en: "reorganize the stations", pt: "reorganizar as praças da cozinha" },
    { en: "outdated data", pt: "dados desatualizados" },
    { en: "renew the contract", pt: "renovar o contrato" },
  ],
  tip: "Use o método STAR: Situation (situação), Task (tarefa), Action (ação) e Result (resultado).",
};
