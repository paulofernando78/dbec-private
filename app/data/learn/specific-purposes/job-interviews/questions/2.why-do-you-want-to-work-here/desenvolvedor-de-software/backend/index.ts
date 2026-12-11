import type { InterviewArea } from "@/data/learn/specific-purposes/job-interviews/types";

const backendExampleAudio =
  "/media/audio/learn/specific-purposes/job-interviews/2-why-do-you-want-to-work-here/desenvolvedor-de-software/backend";

export const backend: InterviewArea = {
  profession: "Desenvolvedor de software",
  subtitle: "Backend",
  examples: [
    {
      text: "I’ve used your app for years and I’m impressed by how stable it stays during peak hours. This role would let me work on the services behind a product with real users and learn from engineers who care about scalable systems.",
      note: "Elogia a estabilidade do produto e o estilo de engenharia da empresa.",
      audio: `${backendExampleAudio}/exemplo-1.mp3`,
    },
    {
      text: "I read your engineering blog and I liked the article about moving to smaller services. Your team explains decisions clearly and tests them, and that is the kind of place where I learn fastest. I’d like to be part of that work.",
      note: "Blog de engenharia, decisões explicadas e ambiente de aprendizado.",
      audio: `${backendExampleAudio}/exemplo-2.mp3`,
    },
    {
      text: "Your company processes payments for small shops, and I’ve worked with payment systems for four years. I know how important reliability is in that area, and I’d like to help a team that serves businesses in my region.",
      note: "Pagamentos, confiabilidade e vontade de servir a região.",
      audio: `${backendExampleAudio}/exemplo-3.mp3`,
    },
  ],
  starters: [
    {
      en: "I read your engineering blog and I …",
      pt: "Li o blog de engenharia de vocês e eu …",
    },
  ],
};
