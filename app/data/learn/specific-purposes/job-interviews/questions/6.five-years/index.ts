import type { JobInterviewQuestion } from "@/data/learn/specific-purposes/job-interviews/types";

import { frontend } from "./desenvolvedor-de-software/frontend";
import { backend } from "./desenvolvedor-de-software/backend";
import { fullstack } from "./desenvolvedor-de-software/fullstack";
import { cozinheiro } from "./cozinheiro";
import { analistaDeMercadoFinanceiro } from "./analista-de-mercado-financeiro";
import { vendedor } from "./vendedor";
import { enfermeiro } from "./enfermeiro";

export const fiveYears: JobInterviewQuestion = {
  id: "five-years",
  question: "Where do you see yourself in five years?",
  translation: "Onde você se vê em cinco anos?",
  focus:
    "A empresa quer saber se seus planos combinam com a vaga e se você pretende ficar e crescer.",
  starters: [
    {
      en: "In five years I’d like to …",
      pt: "Em cinco anos, eu gostaria de …",
    },
    {
      en: "I hope to be …",
      pt: "Espero ser …",
    },
    {
      en: "My goal is to …",
      pt: "Meu objetivo é …",
    },
    {
      en: "I want to keep learning …",
      pt: "Quero continuar aprendendo …",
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
    { en: "mentor junior engineers", pt: "orientar desenvolvedores juniores" },
    { en: "sous-chef", pt: "subchefe de cozinha" },
    { en: "become a reference", pt: "tornar-se uma referência" },
    { en: "senior nurse", pt: "enfermeiro sênior" },
  ],
  tip: "Não precisa citar um cargo específico. Fale das habilidades que quer desenvolver e da contribuição que quer dar.",
};
