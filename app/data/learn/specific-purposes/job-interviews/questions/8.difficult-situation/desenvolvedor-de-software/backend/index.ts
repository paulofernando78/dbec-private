import type { InterviewArea } from "@/data/learn/specific-purposes/job-interviews/types";

export const backend: InterviewArea = {
  profession: "Desenvolvedor de software",
  subtitle: "Backend",
  examples: [
    {
      text: "A release caused an outage in our payment service on a Friday afternoon. I rolled back the deployment, told the team immediately, found the cause in the database and wrote a fix. We restored the service in two hours and added a test to prevent the same problem.",
      note: "Incidente de servidor, comunicação e prevenção.",
    },
    {
      text: "A slow query was making our dashboard time out during the morning peak. I measured the database, added two indexes and rewrote the query. Response time dropped from nine seconds to under one.",
      note: "Consulta lenta, indexação e melhora medida no tempo de resposta.",
    },
    {
      text: "Two teams needed the same service at the same time, and the deadline was tight. I organized a short meeting, we agreed on one API contract and I delivered the shared version first. Both teams launched on schedule.",
      note: "Dois times, um contrato de API e prazo curto.",
    },
  ],
  starters: [
    {
      en: "A release caused an outage in …",
      pt: "Um lançamento causou uma queda em …",
    },
    {
      en: "I rolled back the deployment and …",
      pt: "Eu reverti a implantação e …",
    },
  ],
};
