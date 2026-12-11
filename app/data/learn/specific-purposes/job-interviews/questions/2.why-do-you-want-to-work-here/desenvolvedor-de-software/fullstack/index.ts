import type { InterviewArea } from "@/data/learn/specific-purposes/job-interviews/types";

const fullstackExampleAudio =
  "/media/audio/learn/specific-purposes/job-interviews/2-why-do-you-want-to-work-here/desenvolvedor-de-software/fullstack";

export const fullstack: InterviewArea = {
  profession: "Desenvolvedor de software",
  subtitle: "Fullstack",
  examples: [
    {
      text: "I’ve used your app for years and I admire how quickly your team ships new features from the database to the interface. This role would let me own features end to end and learn from engineers who care about clean code and good products.",
      note: "Conecta o uso do produto, a velocidade do time e a vontade de trabalhar de ponta a ponta.",
      audio: `${fullstackExampleAudio}/exemplo-1.mp3`,
    },
    {
      text: "Your team is small and ships features every week, and I prefer that pace to a big company with many approval steps. I’ve launched two products from scratch, and I’d like to do the same here from the database to the screen.",
      note: "Ritmo de entrega, autonomia e criação de produtos do zero.",
      audio: `${fullstackExampleAudio}/exemplo-2.mp3`,
    },
    {
      text: "I’ve been a customer of your platform since last year. I noticed a few small problems in the sign-up flow, and I’d like to help fix that kind of detail. This role would let me work on the whole product, not only one layer.",
      note: "Experiência como cliente, atenção a detalhes e visão completa do produto.",
      audio: `${fullstackExampleAudio}/exemplo-3.mp3`,
    },
  ],
};
