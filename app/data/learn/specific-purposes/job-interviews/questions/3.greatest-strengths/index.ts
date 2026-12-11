import type { JobInterviewQuestion } from "@/data/learn/specific-purposes/job-interviews/types";

import { frontend } from "./desenvolvedor-de-software/frontend";
import { backend } from "./desenvolvedor-de-software/backend";
import { fullstack } from "./desenvolvedor-de-software/fullstack";
import { cozinheiro } from "./cozinheiro";
import { analistaDeMercadoFinanceiro } from "./analista-de-mercado-financeiro";
import { vendedor } from "./vendedor";
import { enfermeiro } from "./enfermeiro";

export const greatestStrengths: JobInterviewQuestion = {
  id: "greatest-strengths",
  question: "What are your greatest strengths?",
  translation: "Quais são seus pontos fortes?",
  focus:
    "Escolha duas ou três qualidades que realmente importam para a vaga e comprove cada uma com um exemplo curto.",
  starters: [
    {
      en: "I’m good at …",
      pt: "Eu sou bom em …",
    },
    {
      en: "My main strength is …",
      pt: "Meu principal ponto forte é …",
    },
    {
      en: "In my last job I …",
      pt: "No meu último emprego eu …",
    },
    {
      en: "The result was …",
      pt: "O resultado foi …",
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
    {
      en: "break problems into smaller steps",
      pt: "dividir problemas em etapas menores",
    },
    { en: "stay calm under pressure", pt: "manter a calma sob pressão" },
    { en: "attention to detail", pt: "atenção aos detalhes" },
    { en: "listen well", pt: "saber ouvir" },
  ],
  tip: "Use qualidades que aparecem no anúncio da vaga e sempre traga uma prova: um número, um projeto ou uma situação.",
};
