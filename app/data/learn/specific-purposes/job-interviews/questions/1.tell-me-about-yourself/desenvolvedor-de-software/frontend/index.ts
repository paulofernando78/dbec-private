import type { InterviewArea } from "@/data/learn/specific-purposes/job-interviews/types";

const frontendExampleAudio =
  "/media/audio/learn/specific-purposes/job-interviews/1.tell-me-about-yourself/desenvolvedor-de-software/frontend";

export const frontend: InterviewArea = {
  profession: "Desenvolvedor de software",
  subtitle: "Frontend",
  examples: [
    {
      text: "I’m a frontend developer with four years of experience building interfaces for web applications. I work mainly with React and TypeScript, and I care about accessibility, performance and clean components. I’m now looking for a product team where I can keep improving the user experience.",
      note: "Tecnologias de interface, acessibilidade, performance e foco na experiência do usuário.",
      audio: `${frontendExampleAudio}/exemplo-1.mp3`,
    },
    {
      text: "I’m a frontend developer who specializes in design systems. For the last three years I’ve built component libraries used by four product teams, and I enjoy keeping interfaces consistent and easy to maintain. Now I’d like to work closer to the product.",
      note: "Design systems, consistência e vontade de trabalhar mais perto do produto.",
      audio: `${frontendExampleAudio}/exemplo-2.mp3`,
    },
    {
      text: "I’m a frontend developer with two years of experience in e-commerce. I focus on performance and conversion, and I reduced our checkout page load time by 40%. I’m looking for a bigger team where I can learn from more experienced engineers.",
      note: "E-commerce, performance, resultado com número e busca de mentoria.",
      audio: `${frontendExampleAudio}/exemplo-3.mp3`,
    },
  ],
};
