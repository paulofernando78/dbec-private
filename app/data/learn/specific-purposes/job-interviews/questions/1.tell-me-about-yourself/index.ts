import type { JobInterviewQuestion } from "@/data/learn/specific-purposes/job-interviews/types";

import { frontend } from "./desenvolvedor-de-software/frontend";
import { backend } from "./desenvolvedor-de-software/backend";
import { fullstack } from "./desenvolvedor-de-software/fullstack";
import { cozinheiro } from "./cozinheiro";
import { analistaDeMercadoFinanceiro } from "./analista-de-mercado-financeiro";
import { vendedor } from "./vendedor";
import { enfermeiro } from "./enfermeiro";

export const tellMeAboutYourself: JobInterviewQuestion = {
  id: "tell-me-about-yourself",
  question: "Tell me about yourself.",
  translation: "Fale sobre você.",
  audio:
    "/media/audio/learn/specific-purposes/job-interviews/1.tell-me-about-yourself/tell-me-about-yourself.mp3",
  focus:
    "O entrevistador quer um resumo profissional curto: quem você é, o que faz bem e por que está ali. Não é um resumo da sua vida pessoal.",
  starters: [
    {
      en: "I’m a … with … years of experience in …",
      pt: "Sou … com … anos de experiência em …",
    },
    {
      en: "I specialize in …",
      pt: "Eu me especializo em …",
    },
    {
      en: "Most of my work has been on …",
      pt: "A maior parte do meu trabalho foi em …",
    },
    {
      en: "Right now I’m looking for …",
      pt: "No momento, estou procurando …",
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
    { en: "professional summary", pt: "resumo profissional" },
    { en: "hands-on experience", pt: "experiência prática" },
    { en: "grow into a role", pt: "crescer/evoluir para um cargo" },
    { en: "a good fit for the role", pt: "a pessoa certa para a vaga" },
  ],
  tip: "Mantenha a resposta com menos de dois minutos e conecte sua experiência à vaga. Evite contar detalhes pessoais.",
};
