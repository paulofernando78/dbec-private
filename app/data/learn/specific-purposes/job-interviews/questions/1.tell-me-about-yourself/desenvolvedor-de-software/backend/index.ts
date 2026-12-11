import type { InterviewArea } from "@/data/learn/specific-purposes/job-interviews/types";

const backendExampleAudio =
  "/media/audio/learn/specific-purposes/job-interviews/1-tell-me-about-yourself/desenvolvedor-de-software/backend";

export const backend: InterviewArea = {
  profession: "Desenvolvedor de software",
  subtitle: "Backend",
  examples: [
    {
      text: "I’m a backend developer with four years of experience building APIs and services. I work mainly with Node.js and PostgreSQL, and I enjoy designing systems that stay reliable as they grow. I’m now looking for a team where I can work on more complex architecture.",
      note: "Servidores, bancos de dados, escalabilidade e objetivo profissional.",
      audio: `${backendExampleAudio}/exemplo-1.mp3`,
    },
    {
      text: "I’m a backend developer with five years of experience in fintech. I’ve built payment services that handle millions of requests a day, and I’m careful about security, monitoring and clear documentation. I want to bring that experience to a product with more users.",
      note: "Fintech, volume de requisições, segurança e documentação.",
      audio: `${backendExampleAudio}/exemplo-2.mp3`,
    },
    {
      text: "I’m a backend developer with three years of experience with Python and cloud services. I enjoy automating manual work and making deployments safer. Last year I cut our infrastructure costs by 30%, and I’m looking for a team where I can keep solving problems at scale.",
      note: "Python, nuvem, automação e resultado com número.",
      audio: `${backendExampleAudio}/exemplo-3.mp3`,
    },
  ],
};
