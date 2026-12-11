import type { JobInterviewQuestion } from "../types";

export const whyDidYouLeave: JobInterviewQuestion = {
  id: "why-did-you-leave",
  question: "Why did you leave your last job?",
  translation: "Por que você saiu do seu último emprego?",
  focus:
    "O entrevistador quer entender sua trajetória e ver se você fala de empregos anteriores com maturidade.",
  areas: [
    {
      profession: "Desenvolvedor de software",
      subtitle: "Frontend",
      examples: [
        {
          text: "I had learned a lot at my last company, but I was working on the same screens and components every month. I’m looking for a role with more complex products and a team that cares about design systems and accessibility.",
          note: "Falta de desafio na interface e busca por produtos mais complexos.",
        },
        {
          text: "My last startup had to cut the product team, and my role was part of the reduction. I left with a good reference and a finished design system, and now I want to work on a product with a larger user base.",
          note: "Corte no time, boa referência e busca de um produto maior.",
        },
        {
          text: "I moved to a smaller company to learn more about design systems, but the team stayed very small and I missed working with other frontend developers. Now I’d like to be part of a bigger engineering team again.",
          note: "Time pequeno demais e vontade de voltar a uma equipe maior.",
        },
      ],
      starters: [
        {
          en: "I left because …",
          pt: "Saí porque …",
        },
        {
          en: "I’d learned everything I could at …",
          pt: "Eu tinha aprendido tudo o que podia em …",
        },
        {
          en: "My role was eliminated when …",
          pt: "Meu cargo foi eliminado quando …",
        },
        {
          en: "I’m looking for a team where …",
          pt: "Procuro um time em que …",
        },
      ],
    },
    {
      profession: "Desenvolvedor de software",
      subtitle: "Backend",
      examples: [
        {
          text: "I had learned a lot at my last company, but most of my work was fixing the same old systems. I’m looking for a role with more complex architecture and a team that reviews code and shares knowledge.",
          note: "Falta de desafio técnico e busca de aprendizado em arquitetura.",
        },
        {
          text: "My last company moved all its services to a single large team, so I spent most of the year in meetings instead of writing code. I’d rather join a team where engineers still design and review their own systems.",
          note: "Excesso de reuniões e vontade de voltar a projetar sistemas.",
        },
        {
          text: "I left because the company outsourced its infrastructure work to a foreign supplier. My team lost the projects I enjoyed most, so I’m looking for a place where backend development stays in-house.",
          note: "Terceirização da infraestrutura e perda dos projetos preferidos.",
        },
      ],
      starters: [
        {
          en: "I left because …",
          pt: "Saí porque …",
        },
        {
          en: "Most of my work had become …",
          pt: "A maior parte do meu trabalho tinha se tornado …",
        },
        {
          en: "The company decided to …",
          pt: "A empresa decidiu …",
        },
        {
          en: "I’d rather work somewhere that …",
          pt: "Prefiro trabalhar em um lugar que …",
        },
      ],
    },
    {
      profession: "Desenvolvedor de software",
      subtitle: "Fullstack",
      examples: [
        {
          text: "I had learned a lot at my last company, but by the end I was working only on small frontend tasks. I’m looking for a role where I can own features end to end and keep growing on both sides of the stack.",
          note: "Trabalho limitado a uma parte do produto e busca de visão completa.",
        },
        {
          text: "I left my last job after the company was acquired and our product was discontinued. I helped the team migrate the last clients, and now I’m looking for a product with a long roadmap.",
          note: "Aquisição, produto descontinuado e busca de um roadmap longo.",
        },
        {
          text: "My last role became mostly maintenance work, and I stopped learning new technologies. I’d like to join a team that still builds new features and gives developers room to try different tools.",
          note: "Muito trabalho de manutenção e vontade de construir coisas novas.",
        },
      ],
      starters: [
        {
          en: "I left after …",
          pt: "Saí depois de …",
        },
        {
          en: "My last role became mostly …",
          pt: "Meu último cargo virou principalmente …",
        },
        {
          en: "I wanted to keep growing in …",
          pt: "Eu queria continuar crescendo em …",
        },
        {
          en: "I’m now looking for a product where …",
          pt: "Agora procuro um produto em que …",
        },
      ],
    },
    {
      profession: "Cozinheiro",
      examples: [
        {
          text: "The restaurant changed owners and the menu moved in a direction I wasn’t excited about. I left on good terms and I’m now looking for a kitchen where I can keep growing.",
          note: "Mudança de dono/menu e saída cordial.",
        },
        {
          text: "I worked there for three years and I wanted to learn a different cuisine. I left with the chef’s support and spent a season in a seafood kitchen, and now I’m looking for a permanent position.",
          note: "Vontade de aprender outra cozinha e busca de vaga fixa.",
        },
        {
          text: "The commute took almost two hours each way, and I was arriving tired for dinner service. I left on good terms and I’m looking for a kitchen closer to where I live.",
          note: "Deslocamento longo e busca de uma cozinha mais perto.",
        },
      ],
      starters: [
        {
          en: "I left because …",
          pt: "Saí porque …",
        },
        {
          en: "The restaurant changed …",
          pt: "O restaurante mudou …",
        },
        {
          en: "I stayed there for … years, and then …",
          pt: "Fiquei lá por … anos e então …",
        },
        {
          en: "I left on good terms because …",
          pt: "Saí em bons termos porque …",
        },
      ],
    },
    {
      profession: "Analista de mercado financeiro",
      examples: [
        {
          text: "My team was restructured after a merger and my position was eliminated. I received a good reference and I’m now looking for a role where I can focus on research again.",
          note: "Reestruturação/fusão, boa referência e foco em pesquisa.",
        },
        {
          text: "I left because the office moved to another city and I could not relocate. I stayed three extra months to train my replacement, and now I’m looking for a team in São Paulo.",
          note: "Mudança de cidade, transição organizada e busca local.",
        },
        {
          text: "The bank closed its small-cap research desk and moved the team to another department. I preferred to look for a role where I can keep writing reports on companies I follow closely.",
          note: "Fechamento da mesa de pesquisa e foco nas empresas que acompanha.",
        },
      ],
      starters: [
        {
          en: "I left because …",
          pt: "Saí porque …",
        },
        {
          en: "My team was restructured when …",
          pt: "Meu time foi reestruturado quando …",
        },
        {
          en: "The bank decided to …",
          pt: "O banco decidiu …",
        },
        {
          en: "I’m looking for a role where …",
          pt: "Procuro uma função em que …",
        },
      ],
    },
    {
      profession: "Vendedor",
      examples: [
        {
          text: "I reached the top of my role there, and there was no opportunity to manage a team. I’m looking for a position where I can develop as a leader.",
          note: "Falta de plano de carreira e ambição de liderança.",
        },
        {
          text: "The company changed its commission plan twice in one year, and my income became hard to predict. I still enjoyed the work, so I’m looking for a team with a clear and stable plan.",
          note: "Mudanças na comissão e busca de regras mais estáveis.",
        },
        {
          text: "I was selling a product I no longer believed in. The company reduced support and clients started to leave, so I decided to move to a market where I can build real relationships.",
          note: "Perda de confiança no produto e busca de relações reais.",
        },
      ],
      starters: [
        {
          en: "I left because …",
          pt: "Saí porque …",
        },
        {
          en: "The company changed …",
          pt: "A empresa mudou …",
        },
        {
          en: "I had reached …",
          pt: "Eu tinha alcançado …",
        },
        {
          en: "I’m looking for a place where …",
          pt: "Procuro um lugar em que …",
        },
      ],
    },
    {
      profession: "Enfermeiro",
      examples: [
        {
          text: "I worked night shifts for two years and I needed a schedule that allowed me to study. I left on good terms and I’m now ready to return to full-time patient care.",
          note: "Motivo pessoal/profissional e retorno ao cuidado em tempo integral.",
        },
        {
          text: "My hospital closed one of its wards and moved the staff to other units. The new unit was far from clinical work, so I decided to look for a hospital where I can stay with patients.",
          note: "Ala fechada, afastamento da prática clínica e busca de contato.",
        },
        {
          text: "I took a break from the hospital to care for my mother for a year. She is well now, and I’ve kept my license and training up to date, so I’m ready to return to full-time work.",
          note: "Pausa para cuidar da família e retorno com qualificação em dia.",
        },
      ],
      starters: [
        {
          en: "I left because …",
          pt: "Saí porque …",
        },
        {
          en: "My ward was …",
          pt: "Minha ala foi …",
        },
        {
          en: "I needed a schedule that …",
          pt: "Eu precisava de uma escala que …",
        },
        {
          en: "I’m ready to return to …",
          pt: "Estou pronto para voltar a …",
        },
      ],
    },
  ],
  expressions: [
    { en: "career path", pt: "plano de carreira" },
    { en: "restructured", pt: "passou por reestruturação" },
    { en: "left on good terms", pt: "saí em bons termos" },
    { en: "night shifts", pt: "turnos noturnos" },
  ],
  tip: "Nunca fale mal do chefe ou da empresa. Se foi demitido, explique o contexto com calma e foque no que você aprendeu.",
};
