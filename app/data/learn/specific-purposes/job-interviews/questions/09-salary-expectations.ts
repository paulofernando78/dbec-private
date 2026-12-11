import type { JobInterviewQuestion } from "../types";

export const salaryExpectations: JobInterviewQuestion = {
  id: "salary-expectations",
  question: "What are your salary expectations?",
  translation: "Qual é a sua pretensão salarial?",
  focus:
    "A empresa quer saber se suas expectativas estão dentro do orçamento — e se você sabe negociar.",
  starters: [
    {
      en: "Based on my experience with …, I’m looking for X to Y.",
      pt: "Com base na minha experiência com …, procuro X a Y.",
    },
    {
      en: "I’m open to discussing …",
      pt: "Estou aberto a discutir …",
    },
    {
      en: "Could you tell me how … is handled?",
      pt: "Você poderia me dizer como … é tratado?",
    },
    {
      en: "The complete package matters to me because …",
      pt: "O pacote completo importa para mim porque …",
    },
  ],
  areas: [
    {
      profession: "Desenvolvedor de software",
      subtitle: "Frontend",
      examples: [
        {
          text: "Based on my experience with React and TypeScript and the responsibilities of this role, I’m looking for a salary in the range of X to Y. I’m open to discussing the complete package, including remote work and training.",
          note: "Faixa salarial e pacote completo (trabalho remoto e treinamento).",
        },
        {
          text: "I checked salaries for frontend roles in São Paulo and, with four years of React experience, I’m looking for something between X and Y. I’m flexible if the benefits and the learning budget are strong.",
          note: "Pesquisa de mercado, faixa e flexibilidade por benefícios.",
        },
        {
          text: "I’m currently paid at the top of my range, so I’m looking for X to Y in this role. That reflects the extra responsibility for design systems and the mentoring this position includes.",
          note: "Salário atual, nova faixa e justificativa pelas responsabilidades.",
        },
      ],
    },
    {
      profession: "Desenvolvedor de software",
      subtitle: "Backend",
      examples: [
        {
          text: "Based on my experience with Node.js and PostgreSQL and the responsibilities of this role, I’m looking for a salary in the range of X to Y. I’m open to discussing the complete package, including remote work and training.",
          note: "Faixa salarial e pacote completo (trabalho remoto e treinamento).",
        },
        {
          text: "I compared salaries for backend roles with my five years of experience and I’m looking for X to Y. I’m open to a lower base if there is a solid budget for courses and conferences.",
          note: "Comparação de mercado e troca de salário por formação.",
        },
        {
          text: "My current salary is at the low end of the range for my role, so I’m looking for X to Y here. The architecture work and the on-call schedule matter more to me than a big jump.",
          note: "Salário atual e prioridade no trabalho, não só no valor.",
        },
      ],
    },
    {
      profession: "Desenvolvedor de software",
      subtitle: "Fullstack",
      examples: [
        {
          text: "Based on my experience with React and Node.js and the responsibilities of this role, I’m looking for a salary in the range of X to Y. I’m open to discussing the complete package, including remote work and training.",
          note: "Faixa salarial e pacote completo (trabalho remoto e treinamento).",
        },
        {
          text: "With six years across React and Node.js, I’m looking for X to Y for this role. I’d also like to understand how the company reviews salaries, because I plan to stay and grow here.",
          note: "Faixa salarial e interesse em crescimento de longo prazo.",
        },
        {
          text: "I’m interviewing for two full-stack roles and my range is X to Y. I’m telling you this openly because I’d prefer to compare the work, the team and the benefits, not only the salary.",
          note: "Transparência sobre outras propostas e comparação do pacote.",
        },
      ],
    },
    {
      profession: "Cozinheiro",
      examples: [
        {
          text: "Based on my experience in high-volume kitchens and the hours of this position, I’m looking for a salary in the range of X to Y. I’d also like to understand how overtime and meals are handled.",
          note: "Faixa salarial e dúvidas sobre horas extras e refeições.",
        },
        {
          text: "I know the market for cooks in this area, and for a role with this many hours I’m looking for X to Y. I’m also interested in how meals and transport are handled.",
          note: "Conhecimento do mercado local e benefícios práticos.",
        },
        {
          text: "For a cook position with this responsibility I’m looking for X to Y per month. I’d like to know if the kitchen pays extra for night shifts and Sundays, because that changes the total.",
          note: "Faixa mensal e pagamento extra por turnos e domingos.",
        },
      ],
      starters: [
        {
          en: "For a kitchen with this schedule, I’m looking for X to Y.",
          pt: "Para uma cozinha com essa escala, procuro X a Y.",
        },
        {
          en: "Is there extra pay for …?",
          pt: "Há pagamento extra por …?",
        },
      ],
    },
    {
      profession: "Analista de mercado financeiro",
      examples: [
        {
          text: "Based on my three years of equity research and the scope of this role, I’m looking for a salary in the range of X to Y. I’m open to discussing the bonus structure and the complete package.",
          note: "Faixa salarial e estrutura de bônus.",
        },
        {
          text: "With three years in equity research I’m looking for X to Y, plus the bonus. I’d like to understand how the bonus is calculated before I give you a final number.",
          note: "Faixa com bônus e pedido de clareza no cálculo.",
        },
        {
          text: "My research shows that analysts with my experience earn X to Y in this market. That is my range for this role, and I’m open to discussing the rest of the package.",
          note: "Referência de mercado e abertura para negociar o pacote.",
        },
      ],
      starters: [
        {
          en: "How is the … calculated?",
          pt: "Como o … é calculado?",
        },
      ],
    },
    {
      profession: "Vendedor",
      examples: [
        {
          text: "Based on my sales results and the size of the accounts in this role, I’m looking for a base salary in the range of X to Y, plus the commission structure. I’m happy to discuss the complete package.",
          note: "Salário base e comissão.",
        },
        {
          text: "For this role I’m looking for a base salary of X to Y, and I’d like to see the commission plan. My last two years were above target, so I expect the variable part to matter.",
          note: "Base salarial, comissão e histórico acima da meta.",
        },
        {
          text: "I’m looking for a base of X to Y with a commission that rewards long-term accounts. I’d rather earn less on the first sale and more when the client renews next year.",
          note: "Comissão ligada a contas de longo prazo e renovação.",
        },
      ],
      starters: [
        {
          en: "Could you show me the … plan?",
          pt: "Você poderia me mostrar o plano de …?",
        },
      ],
    },
    {
      profession: "Enfermeiro",
      examples: [
        {
          text: "Based on my hospital experience and the shift pattern of this position, I’m looking for a salary in the range of X to Y. I’d also like to ask about overtime and training opportunities.",
          note: "Faixa salarial e dúvidas sobre turnos e treinamento.",
        },
        {
          text: "For a hospital role with night shifts I’m looking for X to Y. I’d like to know how the shift bonus works and whether the hospital pays for specialization courses.",
          note: "Turno noturno, adicional e apoio à especialização.",
        },
        {
          text: "After four years in emergency care I’m looking for X to Y, and I’m flexible if the hospital supports my specialization. The training and the schedule matter as much as the salary to me.",
          note: "Experiência em emergência e prioridade em formação e escala.",
        },
      ],
      starters: [
        {
          en: "Does the hospital pay for …?",
          pt: "O hospital paga por …?",
        },
      ],
    },
  ],
  expressions: [
    { en: "salary range", pt: "faixa salarial" },
    { en: "complete package", pt: "pacote completo (salário + benefícios)" },
    { en: "commission structure", pt: "estrutura de comissão" },
    { en: "shift pattern", pt: "escala de turnos" },
  ],
  tip: "Pesquise a média do mercado antes da entrevista. Dê uma faixa, não um número fechado, e lembre de benefícios, treinamento e férias.",
};
