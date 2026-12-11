import type { InterviewArea } from "@/data/learn/specific-purposes/job-interviews/types";

export const vendedor: InterviewArea = {
  profession: "Vendedor",
  examples: [
    {
      text: "Based on my sales results and the size of the accounts in this role, I’m looking for a base salary in the range of X to Y, plus the commission structure. I’m happy to discuss the complete package.",
      note: "Salário base e comissão.",
    },
    {
      text: "For this role I’m looking for a base salary of X to Y, and I’d like to see the commission plan. My last two years were above target, so I expect the variable part to matter.",
      note: "Base salarial, comissão e histórico acima da meta.",
    },
    {
      text: "I’m looking for a base of X to Y with a commission that rewards long-term accounts. I’d rather earn less on the first sale and more when the client renews next year.",
      note: "Comissão ligada a contas de longo prazo e renovação.",
    },
  ],
  starters: [
    {
      en: "Could you show me the … plan?",
      pt: "Você poderia me mostrar o plano de …?",
    },
  ],
};
