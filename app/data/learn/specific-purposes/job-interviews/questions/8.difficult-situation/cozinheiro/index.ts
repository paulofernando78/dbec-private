import type { InterviewArea } from "@/data/learn/specific-purposes/job-interviews/types";

export const cozinheiro: InterviewArea = {
  profession: "Cozinheiro",
  examples: [
    {
      text: "Two cooks called in sick before a fully booked dinner service. I reorganized the stations, simplified two dishes and asked the manager for extra help. We served every table and the feedback was positive.",
      note: "Problema de equipe e reorganização da cozinha.",
    },
    {
      text: "A supplier delivered the wrong fish two hours before service. I changed two dishes on the menu, used what we had in the fridge and told the waiters what to say to guests. Nobody complained and we sold everything.",
      note: "Fornecedor errado, mudança de menu e comunicação com o salão.",
    },
    {
      text: "A new cook was struggling during his first busy night and plates were leaving late. I moved him to the cold section, showed him the order again and checked every plate with him. The service finished on time.",
      note: "Cozinheiro novo em noite cheia, reorganização e apoio.",
    },
  ],
  starters: [
    {
      en: "Two cooks called in sick before …",
      pt: "Dois cozinheiros avisaram que estavam doentes antes de …",
    },
    {
      en: "I reorganized the stations and …",
      pt: "Reorganizei as praças e …",
    },
  ],
};
