import type { JobInterviewQuestion } from "../types";

export const whyDoYouWantToWorkHere: JobInterviewQuestion = {
  id: "why-do-you-want-to-work-here",
  question: "Why do you want to work here?",
  translation: "Por que você quer trabalhar aqui?",
  focus:
    "A empresa quer saber se você pesquisou sobre ela e se a vaga faz sentido para o seu momento profissional.",
  areas: [
    {
      profession: "Desenvolvedor de software",
      subtitle: "Frontend",
      examples: [
        {
          text: "I’ve used your app for years and I love how simple it feels even with so many features. This role would let me work on the interface of a product with real users and learn from designers and engineers who care about accessibility.",
          note: "Conecta o uso do produto, a qualidade da interface e a vontade de aprender com designers.",
        },
        {
          text: "I’ve followed your design system since it became open source. I like that the components are simple and well documented, and I’d like to help other teams use them. Working here would let me grow in a team that shares knowledge in public.",
          note: "Design system aberto, documentação e cultura de compartilhar conhecimento.",
        },
        {
          text: "I want to work on a product that people open every day to study or to work. Your team is small, so one frontend developer can really change the experience. I’d like to bring my e-commerce experience to that kind of work.",
          note: "Produto de uso diário, time pequeno e impacto real na experiência.",
        },
      ],
      starters: [
        {
          en: "I’ve used your … for years and I …",
          pt: "Uso o … de vocês há anos e eu …",
        },
        {
          en: "What I admire about your company is …",
          pt: "O que eu admiro na sua empresa é …",
        },
        {
          en: "This role would let me …",
          pt: "Esta vaga me permitiria …",
        },
        {
          en: "I’d like to work here because …",
          pt: "Eu gostaria de trabalhar aqui porque …",
        },
      ],
    },
    {
      profession: "Desenvolvedor de software",
      subtitle: "Backend",
      examples: [
        {
          text: "I’ve used your app for years and I’m impressed by how stable it stays during peak hours. This role would let me work on the services behind a product with real users and learn from engineers who care about scalable systems.",
          note: "Elogia a estabilidade do produto e o estilo de engenharia da empresa.",
        },
        {
          text: "I read your engineering blog and I liked the article about moving to smaller services. Your team explains decisions clearly and tests them, and that is the kind of place where I learn fastest. I’d like to be part of that work.",
          note: "Blog de engenharia, decisões explicadas e ambiente de aprendizado.",
        },
        {
          text: "Your company processes payments for small shops, and I’ve worked with payment systems for four years. I know how important reliability is in that area, and I’d like to help a team that serves businesses in my region.",
          note: "Pagamentos, confiabilidade e vontade de servir a região.",
        },
      ],
      starters: [
        {
          en: "I read your engineering blog and I …",
          pt: "Li o blog de engenharia de vocês e eu …",
        },
        {
          en: "What impresses me is how …",
          pt: "O que me impressiona é como …",
        },
        {
          en: "This role would let me work on …",
          pt: "Esta vaga me permitiria trabalhar em …",
        },
        {
          en: "I’d like to help your team …",
          pt: "Eu gostaria de ajudar seu time a …",
        },
      ],
    },
    {
      profession: "Desenvolvedor de software",
      subtitle: "Fullstack",
      examples: [
        {
          text: "I’ve used your app for years and I admire how quickly your team ships new features from the database to the interface. This role would let me own features end to end and learn from engineers who care about clean code and good products.",
          note: "Conecta o uso do produto, a velocidade do time e a vontade de trabalhar de ponta a ponta.",
        },
        {
          text: "Your team is small and ships features every week, and I prefer that pace to a big company with many approval steps. I’ve launched two products from scratch, and I’d like to do the same here from the database to the screen.",
          note: "Ritmo de entrega, autonomia e criação de produtos do zero.",
        },
        {
          text: "I’ve been a customer of your platform since last year. I noticed a few small problems in the sign-up flow, and I’d like to help fix that kind of detail. This role would let me work on the whole product, not only one layer.",
          note: "Experiência como cliente, atenção a detalhes e visão completa do produto.",
        },
      ],
      starters: [
        {
          en: "I’ve followed your product since …",
          pt: "Acompanho o produto de vocês desde …",
        },
        {
          en: "Your team is small and …",
          pt: "Seu time é pequeno e …",
        },
        {
          en: "I’d like to own a feature from … to …",
          pt: "Eu gostaria de cuidar de uma funcionalidade de … até …",
        },
        {
          en: "Working here would let me …",
          pt: "Trabalhar aqui me permitiria …",
        },
      ],
    },
    {
      profession: "Cozinheiro",
      examples: [
        {
          text: "I’ve dined here twice and I admire how the menu changes with the seasons. Your kitchen has a reputation for training young cooks, and I’d like to bring my experience with high-volume service while learning your style.",
          note: "Mostra que conhece o restaurante, o menu e a cultura de treinamento da cozinha.",
        },
        {
          text: "A friend worked in your kitchen for two years and always spoke well of the team and the schedule. I’m looking for a place where cooks stay for a long time and where the chef explains the recipes and the reasons behind them.",
          note: "Equipe estável, boa escala e chef que explica as receitas.",
        },
        {
          text: "Your restaurant serves lunch to the offices nearby, and I like that simple, fast service. I’ve worked with set menus and large groups for five years, and I think I could help your team during the busiest hours.",
          note: "Almoço executivo, volume e experiência com grupos grandes.",
        },
      ],
      starters: [
        {
          en: "I’ve dined here and I admire …",
          pt: "Já comi aqui e admiro …",
        },
        {
          en: "Your kitchen has a reputation for …",
          pt: "Sua cozinha tem reputação de …",
        },
        {
          en: "I’d like to bring my experience with …",
          pt: "Eu gostaria de trazer minha experiência com …",
        },
        {
          en: "I’m looking for a kitchen where …",
          pt: "Procuro uma cozinha em que …",
        },
      ],
    },
    {
      profession: "Analista de mercado financeiro",
      examples: [
        {
          text: "I follow your research and I like how clearly your analysts explain their investment ideas. This position would let me work with a team that values careful analysis and long-term thinking, which is exactly the environment I’m looking for.",
          note: "Elogia a pesquisa da empresa e alinha valores profissionais.",
        },
        {
          text: "You cover companies in agribusiness, and that is the sector I studied during my last two years. I’ve already built models for three of those companies, and I’d like to use that knowledge in a team with senior analysts.",
          note: "Setor de agronegócio, modelos já feitos e vontade de aprender com seniores.",
        },
        {
          text: "Your company publishes a weekly report that I read every Monday. I admire the clear language and the focus on small investors, and I’d like to help produce material that so many people trust and use to decide.",
          note: "Relatório semanal, linguagem clara e foco no pequeno investidor.",
        },
      ],
      starters: [
        {
          en: "I follow your research on …",
          pt: "Acompanho a pesquisa de vocês sobre …",
        },
        {
          en: "What I admire is how your analysts …",
          pt: "O que eu admiro é como seus analistas …",
        },
        {
          en: "This position would let me …",
          pt: "Esta posição me permitiria …",
        },
        {
          en: "I’d like to cover …",
          pt: "Eu gostaria de cobrir …",
        },
      ],
    },
    {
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
          en: "Your company is growing in …",
          pt: "Sua empresa está crescendo em …",
        },
        {
          en: "I’d like to use my network to …",
          pt: "Eu gostaria de usar minha rede para …",
        },
        {
          en: "I’d like to sell a product that …",
          pt: "Eu gostaria de vender um produto que …",
        },
      ],
    },
    {
      profession: "Enfermeiro",
      examples: [
        {
          text: "Your hospital is known for its strong training program and for listening to its nursing staff. I want to work in a place where patient care comes first and where I can keep learning from experienced colleagues.",
          note: "Destaca treinamento, valorização da equipe e cuidado com o paciente.",
        },
        {
          text: "I did my practical training at your hospital five years ago, and I still remember how the nurses supported each other. I’d like to return as a colleague and bring my experience from emergency care to this team.",
          note: "Estágio na instituição, memória da equipe e retorno como colega.",
        },
        {
          text: "Your hospital opened a new cardiology ward last month, and I’ve been studying cardiology for a year. I’d like to work in a place that is growing, where a nurse can help build new routines and protocols from the start.",
          note: "Ala nova, estudo na área e vontade de participar da criação.",
        },
      ],
      starters: [
        {
          en: "Your hospital is known for …",
          pt: "Seu hospital é conhecido por …",
        },
        {
          en: "I want to work in a place where …",
          pt: "Quero trabalhar em um lugar onde …",
        },
        {
          en: "I did my training at …",
          pt: "Fiz meu estágio em …",
        },
        {
          en: "I’d like to keep learning from …",
          pt: "Eu gostaria de continuar aprendendo com …",
        },
      ],
    },
  ],
  expressions: [
    { en: "research", pt: "pesquisa/análise" },
    { en: "values I share", pt: "valores que compartilho" },
    { en: "training program", pt: "programa de treinamento" },
    { en: "patient care", pt: "cuidado com o paciente" },
  ],
  tip: "Cite algo específico da empresa: um produto, um projeto, a cultura ou uma notícia recente. Falar só de salário ou localização enfraquece a resposta.",
};
