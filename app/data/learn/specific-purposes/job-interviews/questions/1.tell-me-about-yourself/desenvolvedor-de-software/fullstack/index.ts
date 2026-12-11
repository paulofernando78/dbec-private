import type { InterviewArea } from "@/data/learn/specific-purposes/job-interviews/types";

const fullstackExampleAudio =
  "/media/audio/learn/specific-purposes/job-interviews/1-tell-me-about-yourself/desenvolvedor-de-software/fullstack";

export const fullstack: InterviewArea = {
  profession: "Desenvolvedor de software",
  subtitle: "Fullstack",
  examples: [
    {
      text: "I’m a full-stack developer with four years of experience building complete web applications. I work across React on the frontend and Node.js on the backend, and I enjoy understanding a feature from the database to the screen. I’m now looking for a product team where I can own features end to end.",
      note: "Frontend e backend, visão completa do produto e entrega de ponta a ponta.",
      audio: `${fullstackExampleAudio}/exemplo-1.mp3`,
    },
    {
      text: "I’m a full-stack developer with six years of experience in small startups. I’ve launched three products from scratch, from the database model to the first customers, and I’m comfortable working alone or with a small team. I’d like to join a company where my ideas reach real users.",
      note: "Startups, criação de produtos do zero e autonomia.",
      audio: `${fullstackExampleAudio}/exemplo-2.mp3`,
    },
    {
      text: "I’m a full-stack developer with three years of experience in education software. I build the screens, the APIs and the reports that teachers use every day, and I enjoy talking directly to them to understand what is missing. I’m looking for a team that values that contact with users.",
      note: "Software de educação, contato com usuários e visão do produto.",
      audio: `${fullstackExampleAudio}/exemplo-3.mp3`,
    },
  ],
  starters: [
    {
      en: "I work across … on the frontend and … on the backend.",
      pt: "Trabalho com … no frontend e … no backend.",
    },
  ],
};
