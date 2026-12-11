import type { JobInterviewQuestion } from "@/data/learn/specific-purposes/job-interviews/types";

import { frontend } from "./desenvolvedor-de-software/frontend";
import { backend } from "./desenvolvedor-de-software/backend";
import { fullstack } from "./desenvolvedor-de-software/fullstack";
import { cozinheiro } from "./cozinheiro";
import { analistaDeMercadoFinanceiro } from "./analista-de-mercado-financeiro";
import { vendedor } from "./vendedor";
import { enfermeiro } from "./enfermeiro";

export const whyShouldWeHireYou: JobInterviewQuestion = {
  id: "why-should-we-hire-you",
  question: "Why should we hire you?",
  translation: "Por que devemos contratar você?",
  focus:
    "A empresa quer ouvir os motivos pelos quais você é a pessoa certa, ligados às necessidades da vaga.",
  starters: [
    {
      en: "You need someone who can …",
      pt: "Vocês precisam de alguém que saiba …",
    },
    {
      en: "I’ve done that for … years",
      pt: "Faço isso há … anos",
    },
    {
      en: "I can start contributing to …",
      pt: "Posso começar a contribuir com …",
    },
    {
      en: "What I bring is …",
      pt: "O que eu trago é …",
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
    { en: "start contributing", pt: "começar a contribuir" },
    { en: "high standards", pt: "padrões elevados" },
    { en: "meet targets", pt: "atingir metas" },
    { en: "emergency department", pt: "pronto-socorro" },
  ],
  tip: "Releia o anúncio e responda como se estivesse preenchendo cada requisito. Não fale apenas de si; fale do que a empresa ganha.",
};
