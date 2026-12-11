import type { InterviewArea } from "@/data/learn/specific-purposes/job-interviews/types";

export const cozinheiro: InterviewArea = {
  profession: "Cozinheiro",
  examples: [
    {
      text: "Based on my experience in high-volume kitchens and the hours of this position, I’m looking for a salary in the range of X to Y. I’d also like to understand how overtime and meals are handled.",
      note: "Faixa salarial e dúvidas sobre horas extras e refeições.",
    },
    {
      text: "I know the market for cooks in this area, and for a role with this many hours I’m looking for X to Y. I’m also interested in how meals and transport are handled.",
      note: "Conhecimento do mercado local e benefícios práticos.",
    },
    {
      text: "For a cook position with this responsibility I’m looking for X to Y per month. I’d like to know if the kitchen pays extra for night shifts and Sundays, because that changes the total.",
      note: "Faixa mensal e pagamento extra por turnos e domingos.",
    },
  ],
  starters: [
    {
      en: "For a kitchen with this schedule, I’m looking for X to Y.",
      pt: "Para uma cozinha com essa escala, procuro X a Y.",
    },
    {
      en: "Is there extra pay for …?",
      pt: "Há pagamento extra por …?",
    },
  ],
};
