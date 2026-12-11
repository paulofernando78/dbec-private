import type { InterviewArea } from "@/data/learn/specific-purposes/job-interviews/types";

export const vendedor: InterviewArea = {
  profession: "Vendedor",
  examples: [
    {
      text: "Your company is growing in the region where I already have strong client relationships. I’d like to use that network to help you enter new accounts while working for a brand that customers trust.",
      note: "Liga a rede de contatos do candidato à expansão da empresa.",
    },
    {
      text: "I was a client of your company before, and the after-sales support was excellent. People answer fast and solve problems, and I’d like to sell a product that I already trust. This role would let me do that with bigger accounts.",
      note: "Experiência como cliente, confiança no pós-venda e contas maiores.",
    },
    {
      text: "Your team sells to small shops, and most of my clients are small shop owners. I know their routine and their budget limits, so I could start conversations quickly. I’d also like to learn your process for long-term contracts.",
      note: "Venda para pequenos comércios e vontade de aprender contratos longos.",
    },
  ],
  starters: [
    {
      en: "I already have clients in …",
      pt: "Eu já tenho clientes em …",
    },
    {
      en: "I’d like to use my network to …",
      pt: "Eu gostaria de usar minha rede para …",
    },
  ],
};
