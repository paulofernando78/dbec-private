import type { InterviewArea } from "@/data/learn/specific-purposes/job-interviews/types";

const frontendExampleAudio =
  "/media/audio/learn/specific-purposes/job-interviews/2-why-do-you-want-to-work-here/desenvolvedor-de-software/frontend";

export const frontend: InterviewArea = {
  profession: "Desenvolvedor de software",
  subtitle: "Frontend",
  examples: [
    {
      text: "I’ve used your app for years and I love how simple it feels even with so many features. This role would let me work on the interface of a product with real users and learn from designers and engineers who care about accessibility.",
      note: "Conecta o uso do produto, a qualidade da interface e a vontade de aprender com designers.",
      audio: `${frontendExampleAudio}/exemplo-1.mp3`,
    },
    {
      text: "I’ve followed your design system since it became open source. I like that the components are simple and well documented, and I’d like to help other teams use them. Working here would let me grow in a team that shares knowledge in public.",
      note: "Design system aberto, documentação e cultura de compartilhar conhecimento.",
      audio: `${frontendExampleAudio}/exemplo-2.mp3`,
    },
    {
      text: "I want to work on a product that people open every day to study or to work. Your team is small, so one frontend developer can really change the experience. I’d like to bring my e-commerce experience to that kind of work.",
      note: "Produto de uso diário, time pequeno e impacto real na experiência.",
      audio: `${frontendExampleAudio}/exemplo-3.mp3`,
    },
  ],
};
