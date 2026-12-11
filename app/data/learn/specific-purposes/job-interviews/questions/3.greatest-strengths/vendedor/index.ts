import type { InterviewArea } from "@/data/learn/specific-purposes/job-interviews/types";

export const vendedor: InterviewArea = {
  profession: "Vendedor",
  examples: [
    {
      text: "I’m persistent and I listen well. When a client said no to our first offer, I asked more questions, changed the proposal and closed the deal three weeks later.",
      note: "Persistência, escuta e resultado comercial.",
    },
    {
      text: "I’m organized with my pipeline. I review my CRM every Friday, call the clients who went quiet and plan the next week. Last quarter I recovered six accounts that we thought were lost.",
      note: "Organização do funil e recuperação de contas perdidas.",
    },
    {
      text: "I know the product deeply. Clients often ask me technical questions, and I can answer most of them without calling support. That builds trust, and two clients last year told me they bought because of it.",
      note: "Conhecimento técnico do produto e confiança gerada no cliente.",
    },
  ],
  starters: [
    {
      en: "One client told me …",
      pt: "Um cliente me disse …",
    },
    {
      en: "My numbers show that …",
      pt: "Meus números mostram que …",
    },
  ],
};
