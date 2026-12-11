import type { InterviewArea } from "@/data/learn/specific-purposes/job-interviews/types";

export const analistaDeMercadoFinanceiro: InterviewArea = {
  profession: "Analista de mercado financeiro",
  examples: [
    {
      text: "A client questioned a recommendation that later proved to be based on outdated data. I reviewed the model, corrected the numbers and presented a new recommendation with a clear explanation. The client stayed with us.",
      note: "Erro de dados, transparência e confiança do cliente.",
    },
    {
      text: "A company we cover announced bad results on the same morning as our report. I called the analyst, reviewed the numbers again and sent a short update to clients before noon. They appreciated the speed.",
      note: "Resultado ruim, atualização rápida e comunicação com clientes.",
    },
    {
      text: "Our team had to cut a long report to four pages for a board meeting. I chose the main charts, removed the repeated comments and rewrote the summary in simple language. The board approved the proposal.",
      note: "Relatório longo, corte para quatro páginas e aprovação do conselho.",
    },
  ],
  starters: [
    {
      en: "A client questioned a recommendation because …",
      pt: "Um cliente questionou uma recomendação porque …",
    },
    {
      en: "I reviewed the model and …",
      pt: "Revisei o modelo e …",
    },
  ],
};
