import type { JobInterviewQuestion } from "@/data/learn/specific-purposes/job-interviews/types";

import { frontend } from "./desenvolvedor-de-software/frontend";
import { backend } from "./desenvolvedor-de-software/backend";
import { fullstack } from "./desenvolvedor-de-software/fullstack";
import { cozinheiro } from "./cozinheiro";
import { analistaDeMercadoFinanceiro } from "./analista-de-mercado-financeiro";
import { vendedor } from "./vendedor";
import { enfermeiro } from "./enfermeiro";

export const questionsForUs: JobInterviewQuestion = {
  id: "questions-for-us",
  question: "Do you have any questions for us?",
  translation: "Você tem alguma pergunta para nós?",
  focus:
    "É a sua chance de mostrar interesse e descobrir se a vaga combina com você.",
  starters: [
    {
      en: "Yes. How does the team handle …?",
      pt: "Sim. Como a equipe lida com …?",
    },
    {
      en: "Could you tell me more about …?",
      pt: "Você poderia me contar mais sobre …?",
    },
    {
      en: "What does success look like in …?",
      pt: "Como é o sucesso em …?",
    },
    {
      en: "How do you measure …?",
      pt: "Como vocês medem …?",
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
    { en: "next steps", pt: "próximas etapas" },
    { en: "code review", pt: "revisão de código" },
    {
      en: "nurse-to-patient ratio",
      pt: "proporção de enfermeiros por paciente",
    },
    { en: "training opportunities", pt: "oportunidades de treinamento" },
  ],
  tip: "Prepare sempre duas ou três perguntas. Dizer que não tem nenhuma pode passar a impressão de pouco interesse.",
};
