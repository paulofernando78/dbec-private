import type { JobInterviewQuestion } from "@/data/learn/specific-purposes/job-interviews/types";

import { frontend } from "./desenvolvedor-de-software/frontend";
import { backend } from "./desenvolvedor-de-software/backend";
import { fullstack } from "./desenvolvedor-de-software/fullstack";
import { cozinheiro } from "./cozinheiro";
import { analistaDeMercadoFinanceiro } from "./analista-de-mercado-financeiro";
import { vendedor } from "./vendedor";
import { enfermeiro } from "./enfermeiro";

export const greatestWeakness: JobInterviewQuestion = {
  id: "greatest-weakness",
  question: "What is your greatest weakness?",
  translation: "Qual é o seu maior ponto fraco?",
  focus:
    "A empresa quer ver autoconhecimento e ação concreta para melhorar — não uma qualidade disfarçada de defeito.",
  starters: [
    {
      en: "I used to …",
      pt: "Eu costumava …",
    },
    {
      en: "What I’m working on is …",
      pt: "No que eu estou trabalhando é …",
    },
    {
      en: "Now I …",
      pt: "Agora eu …",
    },
    {
      en: "I’m still working on …",
      pt: "Ainda estou trabalhando em …",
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
    { en: "ask for feedback", pt: "pedir feedback" },
    { en: "clear instructions", pt: "instruções claras" },
    { en: "set a deadline", pt: "definir um prazo" },
    { en: "ask for help", pt: "pedir ajuda" },
  ],
  tip: "Evite “I’m a perfectionist” sem explicar. Prefira uma fraqueza verdadeira e mostre o que você está fazendo para superá-la.",
};
