import type { JobInterviewQuestion } from "../types";

export const whyShouldWeHireYou: JobInterviewQuestion = {
  id: "why-should-we-hire-you",
  question: "Why should we hire you?",
  translation: "Por que devemos contratar você?",
  focus:
    "A empresa quer ouvir os motivos pelos quais você é a pessoa certa, ligados às necessidades da vaga.",
  areas: [
    {
      profession: "Desenvolvedor de software",
      subtitle: "Frontend",
      examples: [
        {
          text: "You need someone who can turn designs into fast, accessible interfaces and work well with designers and product managers. I’ve done that for four years, and I can start contributing to your codebase in the first weeks.",
          note: "Conecta as habilidades de interface às necessidades da vaga.",
        },
        {
          text: "You need someone who can improve an existing interface without slowing the team down. I’ve rebuilt two design systems, and I can review code, write documentation and help designers test new ideas quickly.",
          note: "Melhoria de interfaces, design systems e colaboração com design.",
        },
        {
          text: "You need a frontend developer who understands both design and performance. In my last job I reduced our main page load time by 40%, and I can bring that experience to your product from the first month.",
          note: "Equilíbrio entre design e performance com resultado numérico.",
        },
      ],
      starters: [
        {
          en: "You need someone who can …",
          pt: "Vocês precisam de alguém que saiba …",
        },
        {
          en: "I’ve done that for … years",
          pt: "Faço isso há … anos",
        },
        {
          en: "I can help your team …",
          pt: "Posso ajudar seu time a …",
        },
        {
          en: "What I bring is …",
          pt: "O que eu trago é …",
        },
      ],
    },
    {
      profession: "Desenvolvedor de software",
      subtitle: "Backend",
      examples: [
        {
          text: "You need someone who can build reliable APIs and keep the system stable as the product grows. I’ve done that for four years, and I can start contributing to your codebase in the first weeks.",
          note: "Conecta a experiência com APIs e estabilidade às necessidades da vaga.",
        },
        {
          text: "You need someone who can keep your services reliable while the product grows. I’ve split a large system into smaller services, and I can help your team monitor, document and test every change.",
          note: "Divisão de sistemas, monitoramento e documentação.",
        },
        {
          text: "You need a backend developer who cares about security and costs. I’ve reduced our cloud bill by 25% without losing performance, and I can review your current setup in the first weeks.",
          note: "Segurança, custos de nuvem e revisão da estrutura atual.",
        },
      ],
      starters: [
        {
          en: "You need someone who can …",
          pt: "Vocês precisam de alguém que saiba …",
        },
        {
          en: "I’ve built … that …",
          pt: "Eu construí … que …",
        },
        {
          en: "I can start contributing to …",
          pt: "Posso começar a contribuir com …",
        },
        {
          en: "My experience with … fits this role",
          pt: "Minha experiência com … se encaixa nesta vaga",
        },
      ],
    },
    {
      profession: "Desenvolvedor de software",
      subtitle: "Fullstack",
      examples: [
        {
          text: "You need someone who can build a feature from the database to the interface without waiting for another team. I’ve done that for four years, and I can start contributing to your codebase in the first weeks.",
          note: "Conecta a visão de ponta a ponta às necessidades da vaga.",
        },
        {
          text: "You need someone who can move between the interface and the database without waiting for another team. I’ve launched three features alone in a small startup, and I’m comfortable making decisions quickly.",
          note: "Autonomia em startup, decisões rápidas e entrega completa.",
        },
        {
          text: "You need a full-stack developer who can talk to customers and turn their problems into working software. I’ve done that in education products for three years, and I can start with your roadmap right away.",
          note: "Contato com clientes e tradução de problemas em software.",
        },
      ],
      starters: [
        {
          en: "You need someone who can …",
          pt: "Vocês precisam de alguém que saiba …",
        },
        {
          en: "I’ve launched …",
          pt: "Eu lancei …",
        },
        {
          en: "I can work across … and …",
          pt: "Posso trabalhar com … e …",
        },
        {
          en: "I’d bring … to this team",
          pt: "Eu traria … para este time",
        },
      ],
    },
    {
      profession: "Cozinheiro",
      examples: [
        {
          text: "You need a cook who can handle a busy service and work to high standards. I’ve worked in high-volume kitchens, I’m fast and organized, and I can help train new team members.",
          note: "Ritmo, padrão de qualidade e treinamento.",
        },
        {
          text: "You need a cook who can follow your recipes and also suggest improvements. I’ve worked with seasonal menus for six years, and I can help with prep, service and training during a busy week.",
          note: "Execução das receitas, sugestões e apoio no preparo.",
        },
        {
          text: "You need someone who can keep the kitchen organized when the restaurant is full. I’ve managed a section of four cooks, and I can bring that calm and speed to your team.",
          note: "Organização na praça cheia, calma e velocidade.",
        },
      ],
      starters: [
        {
          en: "You need a cook who can …",
          pt: "Vocês precisam de um cozinheiro que saiba …",
        },
        {
          en: "I’ve worked in … kitchens",
          pt: "Trabalhei em cozinhas …",
        },
        {
          en: "I can help with …",
          pt: "Posso ajudar com …",
        },
        {
          en: "What I bring to a kitchen is …",
          pt: "O que eu trago para uma cozinha é …",
        },
      ],
    },
    {
      profession: "Analista de mercado financeiro",
      examples: [
        {
          text: "You need someone who can analyze companies carefully and explain the results clearly. I have three years of equity research experience and I’m comfortable presenting to clients.",
          note: "Análise e comunicação com clientes.",
        },
        {
          text: "You need an analyst who can build models and explain them to people outside finance. I’ve presented to clients every month for three years, and I can cover your sector with careful research.",
          note: "Modelos acessíveis, apresentações frequentes e cobertura do setor.",
        },
        {
          text: "You need someone who can follow many companies and still notice small details. I found a costly error in a model before it reached a client, and I can bring that care to your reports.",
          note: "Atenção aos detalhes e prevenção de erros em relatórios.",
        },
      ],
      starters: [
        {
          en: "You need an analyst who can …",
          pt: "Vocês precisam de um analista que saiba …",
        },
        {
          en: "I’ve analyzed …",
          pt: "Eu analisei …",
        },
        {
          en: "I can bring … to your team",
          pt: "Posso trazer … para o seu time",
        },
        {
          en: "My experience with … is a good fit",
          pt: "Minha experiência com … é uma boa combinação",
        },
      ],
    },
    {
      profession: "Vendedor",
      examples: [
        {
          text: "You need someone who can open new accounts and keep clients for the long term. I have a strong network in the region and a record of meeting targets.",
          note: "Rede de contatos e resultados.",
        },
        {
          text: "You need a seller who can open new accounts and keep them for years. I have a strong network in the region and a record of beating my target by 20% in the last two years.",
          note: "Abertura de contas, rede regional e resultado acima da meta.",
        },
        {
          text: "You need someone who listens before presenting a solution. I’ve turned unhappy clients into long contracts, and I can help your team improve its follow-up and its CRM.",
          note: "Escuta, recuperação de clientes e organização do CRM.",
        },
      ],
      starters: [
        {
          en: "You need a seller who can …",
          pt: "Vocês precisam de um vendedor que saiba …",
        },
        {
          en: "I have a record of …",
          pt: "Tenho um histórico de …",
        },
        {
          en: "I can help your team …",
          pt: "Posso ajudar seu time a …",
        },
        {
          en: "My network in … can …",
          pt: "Minha rede em … pode …",
        },
      ],
    },
    {
      profession: "Enfermeiro",
      examples: [
        {
          text: "You need a nurse who can stay calm in emergencies and communicate with patients and families. That is what I do every day, and I can bring examples from my emergency department experience.",
          note: "Emergência e comunicação com pacientes e famílias.",
        },
        {
          text: "You need a nurse who can stay calm when the ward is full. I’ve worked in emergency care for four years, and I can support new colleagues and communicate clearly with families.",
          note: "Calma na ala cheia, apoio a colegas e comunicação com famílias.",
        },
        {
          text: "You need someone who can care for patients and also teach. I’ve trained new nurses on my ward, and I can help your team follow protocols without losing the human side of care.",
          note: "Treinamento de colegas e cuidado humano junto aos protocolos.",
        },
      ],
      starters: [
        {
          en: "You need a nurse who can …",
          pt: "Vocês precisam de um enfermeiro que saiba …",
        },
        {
          en: "I’ve worked in … for … years",
          pt: "Trabalhei em … por … anos",
        },
        {
          en: "I can support …",
          pt: "Posso apoiar …",
        },
        {
          en: "What I bring to a ward is …",
          pt: "O que eu trago para uma ala é …",
        },
      ],
    },
  ],
  expressions: [
    { en: "start contributing", pt: "começar a contribuir" },
    { en: "high standards", pt: "padrões elevados" },
    { en: "meet targets", pt: "atingir metas" },
    { en: "emergency department", pt: "pronto-socorro" },
  ],
  tip: "Releia o anúncio e responda como se estivesse preenchendo cada requisito. Não fale apenas de si; fale do que a empresa ganha.",
};
