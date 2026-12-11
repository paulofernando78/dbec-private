import type { JobInterviewQuestion } from "../types";

export const tellMeAboutYourself: JobInterviewQuestion = {
  id: "tell-me-about-yourself",
  question: "Tell me about yourself.",
  translation: "Fale sobre você.",
  focus:
    "O entrevistador quer um resumo profissional curto: quem você é, o que faz bem e por que está ali. Não é um resumo da sua vida pessoal.",
  starters: [
    {
      en: "I’m a … with … years of experience in …",
      pt: "Sou … com … anos de experiência em …",
    },
    {
      en: "I specialize in …",
      pt: "Eu me especializo em …",
    },
    {
      en: "Most of my work has been on …",
      pt: "A maior parte do meu trabalho foi em …",
    },
    {
      en: "Right now I’m looking for …",
      pt: "No momento, estou procurando …",
    },
  ],
  areas: [
    {
      profession: "Desenvolvedor de software",
      subtitle: "Frontend",
      examples: [
        {
          text: "I’m a frontend developer with four years of experience building interfaces for web applications. I work mainly with React and TypeScript, and I care about accessibility, performance and clean components. I’m now looking for a product team where I can keep improving the user experience.",
          note: "Tecnologias de interface, acessibilidade, performance e foco na experiência do usuário.",
        },
        {
          text: "I’m a frontend developer who specializes in design systems. For the last three years I’ve built component libraries used by four product teams, and I enjoy keeping interfaces consistent and easy to maintain. Now I’d like to work closer to the product.",
          note: "Design systems, consistência e vontade de trabalhar mais perto do produto.",
        },
        {
          text: "I’m a frontend developer with two years of experience in e-commerce. I focus on performance and conversion, and I reduced our checkout page load time by 40%. I’m looking for a bigger team where I can learn from more experienced engineers.",
          note: "E-commerce, performance, resultado com número e busca de mentoria.",
        },
      ],
    },
    {
      profession: "Desenvolvedor de software",
      subtitle: "Backend",
      examples: [
        {
          text: "I’m a backend developer with four years of experience building APIs and services. I work mainly with Node.js and PostgreSQL, and I enjoy designing systems that stay reliable as they grow. I’m now looking for a team where I can work on more complex architecture.",
          note: "Servidores, bancos de dados, escalabilidade e objetivo profissional.",
        },
        {
          text: "I’m a backend developer with five years of experience in fintech. I’ve built payment services that handle millions of requests a day, and I’m careful about security, monitoring and clear documentation. I want to bring that experience to a product with more users.",
          note: "Fintech, volume de requisições, segurança e documentação.",
        },
        {
          text: "I’m a backend developer with three years of experience with Python and cloud services. I enjoy automating manual work and making deployments safer. Last year I cut our infrastructure costs by 30%, and I’m looking for a team where I can keep solving problems at scale.",
          note: "Python, nuvem, automação e resultado com número.",
        },
      ],
    },
    {
      profession: "Desenvolvedor de software",
      subtitle: "Fullstack",
      examples: [
        {
          text: "I’m a full-stack developer with four years of experience building complete web applications. I work across React on the frontend and Node.js on the backend, and I enjoy understanding a feature from the database to the screen. I’m now looking for a product team where I can own features end to end.",
          note: "Frontend e backend, visão completa do produto e entrega de ponta a ponta.",
        },
        {
          text: "I’m a full-stack developer with six years of experience in small startups. I’ve launched three products from scratch, from the database model to the first customers, and I’m comfortable working alone or with a small team. I’d like to join a company where my ideas reach real users.",
          note: "Startups, criação de produtos do zero e autonomia.",
        },
        {
          text: "I’m a full-stack developer with three years of experience in education software. I build the screens, the APIs and the reports that teachers use every day, and I enjoy talking directly to them to understand what is missing. I’m looking for a team that values that contact with users.",
          note: "Software de educação, contato com usuários e visão do produto.",
        },
      ],
      starters: [
        {
          en: "I work across … on the frontend and … on the backend.",
          pt: "Trabalho com … no frontend e … no backend.",
        },
      ],
    },
    {
      profession: "Cozinheiro",
      examples: [
        {
          text: "I’m a cook with six years of experience in busy restaurant kitchens. I’ve worked with international dishes, managed my section during peak hours and trained new team members. I’m looking for a kitchen where I can improve my skills and take more responsibility.",
          note: "Tipo de cozinha, ritmo, liderança da praça e busca de mais responsabilidade.",
        },
        {
          text: "I’m a cook with eight years of experience in Italian restaurants. I started as a prep cook and now I run the pasta section, including the menu for the weekend. I’d like to work in a kitchen that uses seasonal ingredients and lets me help with new dishes.",
          note: "Trajetória de crescimento, responsabilidade sobre o menu e ingredientes sazonais.",
        },
        {
          text: "I’m a cook with four years of experience in hotels and catering. I’m used to cooking for large groups and following strict hygiene standards, and I’ve helped open two new restaurants. I’m looking for a place where I can grow into a sous-chef role.",
          note: "Hotelaria, grandes volumes, higiene e plano de crescimento.",
        },
      ],
      starters: [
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
          text: "I’m a financial analyst with three years of experience in equity research. I follow market trends, build financial models and explain complex numbers in a clear way. I’m now looking for a role where I can cover more companies and grow as an analyst.",
          note: "Equity research, modelos financeiros, comunicação e objetivo de carreira.",
        },
        {
          text: "I’m a financial analyst with five years of experience in credit risk. I evaluate companies in the retail sector, write reports for the investment committee and work closely with relationship managers. I’d like to move into a role with more contact with investors.",
          note: "Risco de crédito, relatórios e vontade de contato com investidores.",
        },
        {
          text: "I’m a financial analyst with two years of experience in a family office. I manage market reports, follow a portfolio of Brazilian and American stocks and help prepare the monthly presentation for the partners. I’m looking for a larger team where I can specialize.",
          note: "Family office, portfólio e busca de especialização.",
        },
      ],
    },
    {
      profession: "Vendedor",
      examples: [
        {
          text: "I’m a sales representative with five years of experience in B2B sales. I enjoy building long-term relationships with clients and finding solutions that really fit their needs. I’ve consistently met my targets and I’m ready for a role with bigger accounts.",
          note: "Vendas B2B, relacionamento, metas e próximos passos.",
        },
        {
          text: "I’m a sales representative with seven years of experience in software sales. I work with long sales cycles, from the first call to the contract signature, and I usually close deals above my quarterly target. I’m now looking for a role where I can also mentor new sellers.",
          note: "Venda de software, ciclo longo, resultado e mentoria.",
        },
        {
          text: "I’m a sales representative with three years of experience in retail and two in inside sales. I’m good on the phone, I follow up on every lead and I keep my CRM up to date. I’d like to grow into an account manager position.",
          note: "Varejo e inside sales, organização e plano de carreira.",
        },
      ],
      starters: [
        {
          en: "I’ve consistently …",
          pt: "Eu tenho consistentemente …",
        },
      ],
    },
    {
      profession: "Enfermeiro",
      examples: [
        {
          text: "I’m a nurse with four years of experience in a hospital emergency department. I stay calm in stressful situations, communicate well with patients and work closely with doctors and other nurses. I’m looking for a team where I can develop my clinical skills further.",
          note: "Emergência hospitalar, calma sob pressão, equipe e objetivo clínico.",
        },
        {
          text: "I’m a nurse with six years of experience in intensive care. I look after patients on ventilators, prepare medication and support families during difficult moments. I’m looking for a hospital where I can specialize in cardiology and keep studying.",
          note: "Terapia intensiva, família e busca de especialização.",
        },
        {
          text: "I’m a nurse with three years of experience in home care for elderly patients. I plan daily routines, give medication and talk to the family about every change. I’d like to return to a hospital team where I can combine this experience with new clinical skills.",
          note: "Atenção domiciliar, comunicação com a família e retorno ao hospital.",
        },
      ],
      starters: [
        {
          en: "I look after patients with …",
          pt: "Cuido de pacientes com …",
        },
      ],
    },
  ],
  expressions: [
    { en: "professional summary", pt: "resumo profissional" },
    { en: "hands-on experience", pt: "experiência prática" },
    { en: "grow into a role", pt: "crescer/evoluir para um cargo" },
    { en: "a good fit for the role", pt: "a pessoa certa para a vaga" },
  ],
  tip: "Mantenha a resposta com menos de dois minutos e conecte sua experiência à vaga. Evite contar detalhes pessoais.",
};
