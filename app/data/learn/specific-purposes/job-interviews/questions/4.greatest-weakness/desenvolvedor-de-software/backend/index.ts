import type { InterviewArea } from "@/data/learn/specific-purposes/job-interviews/types";

export const backend: InterviewArea = {
  profession: "Desenvolvedor de software",
  subtitle: "Backend",
  examples: [
    {
      text: "I used to focus only on making the code work and would postpone documentation. I’ve started writing short notes and diagrams with each feature, so the team can understand and maintain my work.",
      note: "Documentação técnica e evolução para o trabalho em equipe.",
    },
    {
      text: "I used to spend hours alone when I was stuck on a bug. Now I ask for help after thirty minutes and write down what I tried. That habit saved my team two days last month and I learned faster.",
      note: "Dificuldade de pedir ajuda e limite de tempo definido.",
    },
    {
      text: "I didn’t use to write tests for small changes, because I thought they slowed me down. After a bug reached production, I started writing one test for every fix. We now catch most problems before the release.",
      note: "Resistência a testes e mudança depois de um problema real.",
    },
  ],
};
