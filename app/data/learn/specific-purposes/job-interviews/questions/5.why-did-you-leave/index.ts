import type { JobInterviewQuestion } from "@/data/learn/specific-purposes/job-interviews/types";

import { frontend } from "./desenvolvedor-de-software/frontend";
import { backend } from "./desenvolvedor-de-software/backend";
import { fullstack } from "./desenvolvedor-de-software/fullstack";
import { cozinheiro } from "./cozinheiro";
import { analistaDeMercadoFinanceiro } from "./analista-de-mercado-financeiro";
import { vendedor } from "./vendedor";
import { enfermeiro } from "./enfermeiro";

export const whyDidYouLeave: JobInterviewQuestion = {
  id: "why-did-you-leave",
  question: "Why did you leave your last job?",
  translation: "Por que você saiu do seu último emprego?",
  focus:
    "O entrevistador quer entender sua trajetória e ver se você fala de empregos anteriores com maturidade.",
  starters: [
    {
      en: "I left because …",
      pt: "Saí porque …",
    },
    {
      en: "I left on good terms because …",
      pt: "Saí em bons termos porque …",
    },
    {
      en: "I’d learned everything I could at …",
      pt: "Eu tinha aprendido tudo o que podia em …",
    },
    {
      en: "I’m looking for a role where …",
      pt: "Procuro uma função em que …",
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
    { en: "career path", pt: "plano de carreira" },
    { en: "restructured", pt: "passou por reestruturação" },
    { en: "left on good terms", pt: "saí em bons termos" },
    { en: "night shifts", pt: "turnos noturnos" },
  ],
  tip: "Nunca fale mal do chefe ou da empresa. Se foi demitido, explique o contexto com calma e foque no que você aprendeu.",
};
