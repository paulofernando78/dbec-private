import type { InterviewArea } from "@/data/learn/specific-purposes/job-interviews/types";

export const enfermeiro: InterviewArea = {
  profession: "Enfermeiro",
  examples: [
    {
      text: "Based on my hospital experience and the shift pattern of this position, I’m looking for a salary in the range of X to Y. I’d also like to ask about overtime and training opportunities.",
      note: "Faixa salarial e dúvidas sobre turnos e treinamento.",
    },
    {
      text: "For a hospital role with night shifts I’m looking for X to Y. I’d like to know how the shift bonus works and whether the hospital pays for specialization courses.",
      note: "Turno noturno, adicional e apoio à especialização.",
    },
    {
      text: "After four years in emergency care I’m looking for X to Y, and I’m flexible if the hospital supports my specialization. The training and the schedule matter as much as the salary to me.",
      note: "Experiência em emergência e prioridade em formação e escala.",
    },
  ],
  starters: [
    {
      en: "Does the hospital pay for …?",
      pt: "O hospital paga por …?",
    },
  ],
};
