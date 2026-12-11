import type { InterviewArea } from "@/data/learn/specific-purposes/job-interviews/types";

export const enfermeiro: InterviewArea = {
  profession: "Enfermeiro",
  examples: [
    {
      text: "Yes. What is the nurse-to-patient ratio on this ward? And what opportunities are there for training and specialization?",
      note: "Perguntas sobre proporção enfermeiro-paciente e especialização.",
    },
    {
      text: "Yes. How many patients does each nurse look after on a night shift? And what training do new nurses receive in the first month? I’d also like to know how the ward handles handovers.",
      note: "Proporção no turno noturno, treinamento e passagem de plantão.",
    },
    {
      text: "Yes. Is there a budget for continuing education this year? And how is the schedule organized over the holidays? I’d like to understand how nurses move between wards when they want to specialize.",
      note: "Verba de formação, escala em feriados e mudança de ala.",
    },
  ],
  starters: [
    {
      en: "Yes. What is the nurse-to-patient ratio on …?",
      pt: "Sim. Qual é a proporção de enfermeiros por paciente em …?",
    },
    {
      en: "I’d also like to know how the ward …",
      pt: "Também gostaria de saber como a ala …",
    },
  ],
};
