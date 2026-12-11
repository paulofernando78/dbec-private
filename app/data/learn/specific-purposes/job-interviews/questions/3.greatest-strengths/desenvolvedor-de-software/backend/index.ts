import type { InterviewArea } from "@/data/learn/specific-purposes/job-interviews/types";

export const backend: InterviewArea = {
  profession: "Desenvolvedor de software",
  subtitle: "Backend",
  examples: [
    {
      text: "I’m good at designing APIs that are easy to maintain. In my last job I split a legacy system into smaller services, and we reduced deployment failures by half.",
      note: "Habilidade de arquitetura com exemplo de estabilidade e resultado.",
    },
    {
      text: "I’m good at finding slow queries. In my last job a report took almost a minute to load, and I added two indexes and changed one query. Now it runs in four seconds and the support team gets fewer complaints.",
      note: "Otimização de banco de dados com comparação antes e depois.",
    },
    {
      text: "I’m calm during incidents. When our database went down at night, I followed the runbook, called the right people and wrote a clear update every fifteen minutes. We restored the service in forty minutes and nobody panicked.",
      note: "Calma em incidentes, processo seguido e comunicação frequente.",
    },
  ],
};
