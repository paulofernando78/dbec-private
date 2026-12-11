import type { JobInterviewQuestion } from "@/data/learn/specific-purposes/job-interviews/types";

import { frontend } from "./desenvolvedor-de-software/frontend";
import { backend } from "./desenvolvedor-de-software/backend";
import { fullstack } from "./desenvolvedor-de-software/fullstack";
import { cozinheiro } from "./cozinheiro";
import { analistaDeMercadoFinanceiro } from "./analista-de-mercado-financeiro";
import { vendedor } from "./vendedor";
import { enfermeiro } from "./enfermeiro";

export const salaryExpectations: JobInterviewQuestion = {
  id: "salary-expectations",
  question: "What are your salary expectations?",
  translation: "Qual é a sua pretensão salarial?",
  focus:
    "A empresa quer saber se suas expectativas estão dentro do orçamento — e se você sabe negociar.",
  starters: [
    {
      en: "Based on my experience with …, I’m looking for X to Y.",
      pt: "Com base na minha experiência com …, procuro X a Y.",
    },
    {
      en: "I’m open to discussing …",
      pt: "Estou aberto a discutir …",
    },
    {
      en: "Could you tell me how … is handled?",
      pt: "Você poderia me dizer como … é tratado?",
    },
    {
      en: "The complete package matters to me because …",
      pt: "O pacote completo importa para mim porque …",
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
    { en: "salary range", pt: "faixa salarial" },
    { en: "complete package", pt: "pacote completo (salário + benefícios)" },
    { en: "commission structure", pt: "estrutura de comissão" },
    { en: "shift pattern", pt: "escala de turnos" },
  ],
  tip: "Pesquise a média do mercado antes da entrevista. Dê uma faixa, não um número fechado, e lembre de benefícios, treinamento e férias.",
};
