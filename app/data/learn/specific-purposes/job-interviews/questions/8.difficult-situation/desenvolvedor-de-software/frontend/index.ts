import type { InterviewArea } from "@/data/learn/specific-purposes/job-interviews/types";

export const frontend: InterviewArea = {
  profession: "Desenvolvedor de software",
  subtitle: "Frontend",
  examples: [
    {
      text: "A bug broke the mobile layout of our checkout page on a Friday afternoon. I stopped the release, told the team immediately, found the CSS issue and shipped a fix. We restored the page in two hours and added a visual test to prevent the same problem.",
      note: "Incidente de interface, comunicação e prevenção.",
    },
    {
      text: "A product manager asked for a new filter two days before launch, and it would have broken the mobile layout. I showed the trade-offs with quick mockups, agreed on a simpler version and delivered it on time.",
      note: "Pedido de última hora, negociação de escopo e entrega no prazo.",
    },
    {
      text: "Our homepage failed an accessibility audit three weeks before a client event. I organized the fixes with the team, started with keyboard navigation and color contrast, and we passed the audit on the second review.",
      note: "Auditoria de acessibilidade, priorização dos ajustes e resultado.",
    },
  ],
};
