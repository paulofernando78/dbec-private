import type { JobInterviewQuestion } from "@/data/learn/specific-purposes/job-interviews/types";

import { frontend } from "./desenvolvedor-de-software/frontend";
import { backend } from "./desenvolvedor-de-software/backend";
import { fullstack } from "./desenvolvedor-de-software/fullstack";
import { cozinheiro } from "./cozinheiro";
import { analistaDeMercadoFinanceiro } from "./analista-de-mercado-financeiro";
import { vendedor } from "./vendedor";
import { enfermeiro } from "./enfermeiro";

export const whyDoYouWantToWorkHere: JobInterviewQuestion = {
  id: "why-do-you-want-to-work-here",
  question: "Why do you want to work here?",
  translation: "Por que você quer trabalhar aqui?",
  audio:
    "/media/audio/learn/specific-purposes/job-interviews/2-why-do-you-want-to-work-here/why-do-you-want-to-work-here.mp3",
  focus:
    "A empresa quer saber se você pesquisou sobre ela e se a vaga faz sentido para o seu momento profissional.",
  starters: [
    {
      en: "I’ve used your … for years and I …",
      pt: "Uso o … de vocês há anos e eu …",
    },
    {
      en: "What I admire about your company is …",
      pt: "O que eu admiro na sua empresa é …",
    },
    {
      en: "This role would let me …",
      pt: "Esta vaga me permitiria …",
    },
    {
      en: "I’d like to work here because …",
      pt: "Eu gostaria de trabalhar aqui porque …",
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
    { en: "research", pt: "pesquisa/análise" },
    { en: "values I share", pt: "valores que compartilho" },
    { en: "training program", pt: "programa de treinamento" },
    { en: "patient care", pt: "cuidado com o paciente" },
  ],
  tip: "Cite algo específico da empresa: um produto, um projeto, a cultura ou uma notícia recente. Falar só de salário ou localização enfraquece a resposta.",
};
