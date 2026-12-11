import type { JobInterviewQuestion } from "../types";

export const questionsForUs: JobInterviewQuestion = {
  id: "questions-for-us",
  question: "Do you have any questions for us?",
  translation: "Você tem alguma pergunta para nós?",
  focus:
    "É a sua chance de mostrar interesse e descobrir se a vaga combina com você.",
  areas: [
    {
      profession: "Desenvolvedor de software",
      subtitle: "Frontend",
      examples: [
        {
          text: "Yes. How do designers and developers work together on new features? And how do you keep accessibility and performance in mind as the product grows?",
          note: "Perguntas sobre colaboração com design, acessibilidade e performance.",
        },
        {
          text: "Yes. How do you decide which frontend improvements come first? And what does a typical design review look like? I’d also like to know if developers can suggest changes to the product roadmap.",
          note: "Prioridades de melhoria, revisão de design e participação no roadmap.",
        },
        {
          text: "Yes. What are the next steps in the process? And how big is the frontend team today? I’m curious about how you measure performance and whether there is a plan to improve older screens this year.",
          note: "Próximas etapas, tamanho do time e plano de melhorias.",
        },
      ],
      starters: [
        {
          en: "Yes. How does the team handle …?",
          pt: "Sim. Como a equipe lida com …?",
        },
        {
          en: "And how do designers and developers …?",
          pt: "E como designers e desenvolvedores …?",
        },
        {
          en: "I’d also like to know if developers can …",
          pt: "Também gostaria de saber se os desenvolvedores podem …",
        },
        {
          en: "What are the next steps in the …?",
          pt: "Quais são as próximas etapas no …?",
        },
      ],
    },
    {
      profession: "Desenvolvedor de software",
      subtitle: "Backend",
      examples: [
        {
          text: "Yes. What does the team’s code review process look like? And how do you decide which technical improvements to prioritize?",
          note: "Perguntas sobre processo técnico e prioridades.",
        },
        {
          text: "Yes. How much of the architecture is still built on older services? And what would my first month look like? I’d like to know where you see the biggest technical risks in the next year.",
          note: "Arquitetura legada, primeiro mês e riscos técnicos.",
        },
        {
          text: "Yes. How is on-call organized across the team? And who decides when we invest in performance? I’m also interested in how you handle security reviews and documentation for new services.",
          note: "Plantão, decisões de performance, segurança e documentação.",
        },
      ],
      starters: [
        {
          en: "Yes. What does the code review process look like?",
          pt: "Sim. Como funciona o processo de revisão de código?",
        },
        {
          en: "And how do you decide which … to prioritize?",
          pt: "E como vocês decidem quais … priorizar?",
        },
        {
          en: "How is on-call organized …?",
          pt: "Como o plantão de suporte é organizado …?",
        },
        {
          en: "I’m also interested in how you handle …",
          pt: "Também me interessa como vocês lidam com …",
        },
      ],
    },
    {
      profession: "Desenvolvedor de software",
      subtitle: "Fullstack",
      examples: [
        {
          text: "Yes. How is work divided between frontend and backend developers? And how much ownership does a full-stack developer have over a feature?",
          note: "Perguntas sobre divisão do trabalho e autonomia de ponta a ponta.",
        },
        {
          text: "Yes. Would I work more on the product or on the platform side? And how do you keep the frontend and backend teams aligned on the same feature? I’d also like to know what my first project could be.",
          note: "Foco do trabalho, alinhamento entre times e primeiro projeto.",
        },
        {
          text: "Yes. How many people would I work with every day? And is there room to specialize later, for example in security or data? I’d like to understand how you support that kind of move.",
          note: "Time no dia a dia, especialização futura e apoio da empresa.",
        },
      ],
      starters: [
        {
          en: "Yes. How is the work divided between … and …?",
          pt: "Sim. Como o trabalho é dividido entre … e …?",
        },
        {
          en: "And how much ownership does a full-stack developer have over …?",
          pt: "E quanta autonomia um desenvolvedor full-stack tem sobre …?",
        },
        {
          en: "What would my first month look like …?",
          pt: "Como seria meu primeiro mês …?",
        },
        {
          en: "I’d like to understand how the team …",
          pt: "Gostaria de entender como a equipe …",
        },
      ],
    },
    {
      profession: "Cozinheiro",
      examples: [
        {
          text: "Yes. How does the kitchen handle menu changes during the year? And what training do you offer to new team members?",
          note: "Perguntas sobre menu e treinamento.",
        },
        {
          text: "Yes. How many covers do you serve on a normal Saturday? And how does the head chef give feedback to the team? I’d like to know what a first month looks like in this kitchen.",
          note: "Volume de atendimento, feedback do chefe e primeiro mês.",
        },
        {
          text: "Yes. Will I have the chance to suggest dishes for the menu? And how do you handle the schedule during holidays? I’m also curious about the suppliers you work with and the seasonal products you use.",
          note: "Participação no menu, escala em feriados e fornecedores.",
        },
      ],
      starters: [
        {
          en: "Yes. How does the kitchen handle … during the year?",
          pt: "Sim. Como a cozinha lida com … durante o ano?",
        },
        {
          en: "And what training do you offer to …?",
          pt: "E que treinamento vocês oferecem para …?",
        },
        {
          en: "Will I have the chance to suggest …?",
          pt: "Terei a chance de sugerir …?",
        },
        {
          en: "How do you organize the schedule during …?",
          pt: "Como vocês organizam a escala durante …?",
        },
      ],
    },
    {
      profession: "Analista de mercado financeiro",
      examples: [
        {
          text: "Yes. How is research divided across the team? And how do you measure the success of an analyst’s recommendations?",
          note: "Perguntas sobre divisão da pesquisa e métricas de sucesso.",
        },
        {
          text: "Yes. How often do analysts publish new reports? And who uses them inside the company? I’d also like to understand how the team shares information when the market moves quickly.",
          note: "Frequência dos relatórios, leitores internos e troca rápida.",
        },
        {
          text: "Yes. What sectors would I cover in the first year? And how do you evaluate an analyst’s work beyond the return of the recommendations? I’d like to know the next steps in this process as well.",
          note: "Setores, critérios de avaliação e próximas etapas.",
        },
      ],
      starters: [
        {
          en: "Yes. How is research divided across …?",
          pt: "Sim. Como a pesquisa é dividida entre …?",
        },
        {
          en: "And how do you measure the success of …?",
          pt: "E como vocês medem o sucesso de …?",
        },
        {
          en: "What sectors would I cover in …?",
          pt: "Que setores eu cobriria em …?",
        },
        {
          en: "I’d also like to understand how the team …",
          pt: "Também gostaria de entender como a equipe …",
        },
      ],
    },
    {
      profession: "Vendedor",
      examples: [
        {
          text: "Yes. What does success look like in the first six months? And how are accounts divided across the sales team?",
          note: "Perguntas sobre sucesso inicial e divisão da carteira.",
        },
        {
          text: "Yes. How are leads distributed across the team? And how long is the average sales cycle here? I’d also like to know how you support new sellers in their first three months.",
          note: "Distribuição de leads, ciclo de venda e apoio inicial.",
        },
        {
          text: "Yes. What targets would I have in the first quarter? And how do you handle a client who wants to renegotiate a contract? I’d like to understand the commission plan and the next steps.",
          note: "Metas, renegociação de contrato e plano de comissão.",
        },
      ],
      starters: [
        {
          en: "Yes. What does success look like in …?",
          pt: "Sim. Como é o sucesso em …?",
        },
        {
          en: "And how are accounts divided across …?",
          pt: "E como as contas são divididas entre …?",
        },
        {
          en: "What targets would I have in …?",
          pt: "Que metas eu teria em …?",
        },
        {
          en: "I’d like to understand the commission plan and …",
          pt: "Gostaria de entender o plano de comissão e …",
        },
      ],
    },
    {
      profession: "Enfermeiro",
      examples: [
        {
          text: "Yes. What is the nurse-to-patient ratio on this ward? And what opportunities are there for training and specialization?",
          note: "Perguntas sobre proporção enfermeiro-paciente e especialização.",
        },
        {
          text: "Yes. How many patients does each nurse look after on a night shift? And what training do new nurses receive in the first month? I’d also like to know how the ward handles handovers.",
          note: "Proporção no turno noturno, treinamento e passagem de plantão.",
        },
        {
          text: "Yes. Is there a budget for continuing education this year? And how is the schedule organized over the holidays? I’d like to understand how nurses move between wards when they want to specialize.",
          note: "Verba de formação, escala em feriados e mudança de ala.",
        },
      ],
      starters: [
        {
          en: "Yes. What is the nurse-to-patient ratio on …?",
          pt: "Sim. Qual é a proporção de enfermeiros por paciente em …?",
        },
        {
          en: "And what opportunities are there for …?",
          pt: "E que oportunidades existem para …?",
        },
        {
          en: "Is there a budget for … this year?",
          pt: "Há verba para … este ano?",
        },
        {
          en: "I’d also like to know how the ward …",
          pt: "Também gostaria de saber como a ala …",
        },
      ],
    },
  ],
  expressions: [
    { en: "next steps", pt: "próximas etapas" },
    { en: "code review", pt: "revisão de código" },
    {
      en: "nurse-to-patient ratio",
      pt: "proporção de enfermeiros por paciente",
    },
    { en: "training opportunities", pt: "oportunidades de treinamento" },
  ],
  tip: "Prepare sempre duas ou três perguntas. Dizer que não tem nenhuma pode passar a impressão de pouco interesse.",
};
