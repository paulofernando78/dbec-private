import type { InterviewArea } from "@/data/learn/specific-purposes/job-interviews/types";

export const backend: InterviewArea = {
  profession: "Desenvolvedor de software",
  subtitle: "Backend",
  examples: [
    {
      text: "Yes. What does the team’s code review process look like? And how do you decide which technical improvements to prioritize?",
      note: "Perguntas sobre processo técnico e prioridades.",
    },
    {
      text: "Yes. How much of the architecture is still built on older services? And what would my first month look like? I’d like to know where you see the biggest technical risks in the next year.",
      note: "Arquitetura legada, primeiro mês e riscos técnicos.",
    },
    {
      text: "Yes. How is on-call organized across the team? And who decides when we invest in performance? I’m also interested in how you handle security reviews and documentation for new services.",
      note: "Plantão, decisões de performance, segurança e documentação.",
    },
  ],
  starters: [
    {
      en: "Yes. What does the code review process look like?",
      pt: "Sim. Como funciona o processo de revisão de código?",
    },
    {
      en: "How is on-call organized …?",
      pt: "Como o plantão de suporte é organizado …?",
    },
  ],
};
