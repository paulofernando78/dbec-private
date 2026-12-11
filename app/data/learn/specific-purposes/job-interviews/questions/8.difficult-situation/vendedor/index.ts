import type { InterviewArea } from "@/data/learn/specific-purposes/job-interviews/types";

export const vendedor: InterviewArea = {
  profession: "Vendedor",
  examples: [
    {
      text: "A large client threatened to leave after a delivery delay. I listened to their concerns, worked with operations to prioritize the order and offered a clear recovery plan. They renewed the contract.",
      note: "Cliente insatisfeito, solução e retenção.",
    },
    {
      text: "A client signed a contract and then asked for a discount a week later. I reviewed the agreement, offered extra training instead of a lower price and kept the margin. The client accepted and bought again.",
      note: "Pedido de desconto, contraproposta com treinamento e margem mantida.",
    },
    {
      text: "Our biggest client went silent for a month after a bad support experience. I visited their office, listened to the whole story and brought a plan from our support team. They placed a new order in May.",
      note: "Cliente silencioso, visita presencial e novo pedido.",
    },
  ],
  starters: [
    {
      en: "A large client threatened to leave after …",
      pt: "Um grande cliente ameaçou sair depois de …",
    },
  ],
};
