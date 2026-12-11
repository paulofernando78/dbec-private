import type { InterviewArea } from "@/data/learn/specific-purposes/job-interviews/types";

export const frontend: InterviewArea = {
  profession: "Desenvolvedor de software",
  subtitle: "Frontend",
  examples: [
    {
      text: "I’m good at turning designs into responsive interfaces. In my last job I rebuilt our checkout page, and we reduced load time by almost half while making it easier to use on mobile.",
      note: "Habilidade de interface com exemplo de performance e uso no celular.",
    },
    {
      text: "I’m good at building components that other developers can reuse. I created a small library with twelve buttons, forms and tables, and three teams started using it. That cut the time we spent on new screens by about a week per feature.",
      note: "Biblioteca de componentes, reuso e ganho de tempo para o time.",
    },
    {
      text: "I’m careful with accessibility. I always test screens with a keyboard and a screen reader, and after a short training I gave, our team fixed forty small issues in one month. Users with low vision said the app felt much easier.",
      note: "Acessibilidade, testes com teclado e leitor de tela, e resultado medido.",
    },
  ],
};
