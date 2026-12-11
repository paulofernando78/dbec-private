import type { InterviewArea } from "@/data/learn/specific-purposes/job-interviews/types";

export const fullstack: InterviewArea = {
  profession: "Desenvolvedor de software",
  subtitle: "Fullstack",
  examples: [
    {
      text: "Yes. How is work divided between frontend and backend developers? And how much ownership does a full-stack developer have over a feature?",
      note: "Perguntas sobre divisão do trabalho e autonomia de ponta a ponta.",
    },
    {
      text: "Yes. Would I work more on the product or on the platform side? And how do you keep the frontend and backend teams aligned on the same feature? I’d also like to know what my first project could be.",
      note: "Foco do trabalho, alinhamento entre times e primeiro projeto.",
    },
    {
      text: "Yes. How many people would I work with every day? And is there room to specialize later, for example in security or data? I’d like to understand how you support that kind of move.",
      note: "Time no dia a dia, especialização futura e apoio da empresa.",
    },
  ],
  starters: [
    {
      en: "Yes. How is the work divided between … and …?",
      pt: "Sim. Como o trabalho é dividido entre … e …?",
    },
    {
      en: "And how much ownership does a full-stack developer have over …?",
      pt: "E quanta autonomia um desenvolvedor full-stack tem sobre …?",
    },
  ],
};
