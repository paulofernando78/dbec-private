import type { InterviewArea } from "@/data/learn/specific-purposes/job-interviews/types";

export const fullstack: InterviewArea = {
  profession: "Desenvolvedor de software",
  subtitle: "Fullstack",
  examples: [
    {
      text: "A new feature worked in development but broke the sign-up flow in production on a Friday afternoon. I stopped the release, told the team immediately, traced the problem from the browser to the API and shipped a fix. We restored the flow in two hours and added a test to prevent the same problem.",
      note: "Incidente de ponta a ponta, comunicação e prevenção.",
    },
    {
      text: "The sign-up form worked on desktop but failed on older phones during a campaign. I reproduced the error, fixed the validation on the frontend and changed the endpoint that returned the wrong field. Sign-ups returned to normal the same day.",
      note: "Erro só em celulares antigos, investigação e correção no mesmo dia.",
    },
    {
      text: "A client needed a report that our system could not produce, and the meeting was in three days. I wrote a small script, connected it to the API and built a simple page for the client. We presented it on time.",
      note: "Pedido fora do sistema, solução simples e apresentação no prazo.",
    },
  ],
  starters: [
    {
      en: "A feature worked in development but … in production.",
      pt: "Uma funcionalidade funcionava em desenvolvimento, mas … em produção.",
    },
  ],
};
