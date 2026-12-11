import type { JobInterviewQuestion } from "../types";

export const fiveYears: JobInterviewQuestion = {
  id: "five-years",
  question: "Where do you see yourself in five years?",
  translation: "Onde você se vê em cinco anos?",
  focus:
    "A empresa quer saber se seus planos combinam com a vaga e se você pretende ficar e crescer.",
  areas: [
    {
      profession: "Desenvolvedor de software",
      subtitle: "Frontend",
      examples: [
        {
          text: "In five years I’d like to be a senior frontend developer and mentor junior engineers. I want to help define our design system and make accessibility a natural part of every feature.",
          note: "Progressão técnica em interface, mentoria e design system.",
        },
        {
          text: "In five years I’d like to lead the frontend chapter of a product company. I want to keep writing code, but also help other developers grow and make our design system a real reference in the market.",
          note: "Liderança técnica, código no dia a dia e design system de referência.",
        },
        {
          text: "In five years I hope to be a specialist in web performance and accessibility. I’d like to teach internal workshops and publish short articles about what our team learns with each release.",
          note: "Especialização em performance, workshops e compartilhamento de conhecimento.",
        },
      ],
      starters: [
        {
          en: "In five years I’d like to …",
          pt: "Em cinco anos, eu gostaria de …",
        },
        {
          en: "I hope to be …",
          pt: "Espero ser …",
        },
        {
          en: "My goal is to grow into …",
          pt: "Meu objetivo é crescer para …",
        },
        {
          en: "I want to keep learning …",
          pt: "Quero continuar aprendendo …",
        },
      ],
    },
    {
      profession: "Desenvolvedor de software",
      subtitle: "Backend",
      examples: [
        {
          text: "In five years I’d like to be a senior backend developer and mentor junior engineers. I want to understand our architecture deeply and help the team make better decisions about scaling and security.",
          note: "Progressão técnica em servidor, mentoria e decisões de arquitetura.",
        },
        {
          text: "In five years I’d like to be an architect for a platform team. I want to design systems that other engineers can trust, and I’d like to help juniors understand why those decisions matter.",
          note: "Arquitetura de plataforma e formação de engenheiros mais novos.",
        },
        {
          text: "In five years I’d like to lead a small backend team. I want to keep improving our security practices and learn enough about data engineering to connect both areas.",
          note: "Liderança de time, segurança e aproximação com dados.",
        },
      ],
      starters: [
        {
          en: "In five years I’d like to …",
          pt: "Em cinco anos, eu gostaria de …",
        },
        {
          en: "I’d like to move into …",
          pt: "Eu gostaria de migrar para …",
        },
        {
          en: "I want to understand … deeply",
          pt: "Quero entender … profundamente",
        },
        {
          en: "My plan is to become …",
          pt: "Meu plano é me tornar …",
        },
      ],
    },
    {
      profession: "Desenvolvedor de software",
      subtitle: "Fullstack",
      examples: [
        {
          text: "In five years I’d like to be a senior full-stack developer and mentor junior engineers. I want to understand the product deeply and help the team deliver features from idea to production.",
          note: "Progressão técnica completa, mentoria e entrega de ponta a ponta.",
        },
        {
          text: "In five years I’d like to be a technical lead for a small product squad. I want to keep building features and also help the team plan releases, measure results and talk to customers.",
          note: "Liderança de squad, planejamento e contato com clientes.",
        },
        {
          text: "In five years I hope to run my own small software business, but only after learning how a mature product team works. For now I want to grow inside one company and understand its whole operation.",
          note: "Sonho de negócio próprio e foco atual em aprender a operação.",
        },
      ],
      starters: [
        {
          en: "In five years I’d like to …",
          pt: "Em cinco anos, eu gostaria de …",
        },
        {
          en: "I hope to lead …",
          pt: "Espero liderar …",
        },
        {
          en: "I’d like to be responsible for …",
          pt: "Eu gostaria de ser responsável por …",
        },
        {
          en: "Long term, I want to …",
          pt: "A longo prazo, quero …",
        },
      ],
    },
    {
      profession: "Cozinheiro",
      examples: [
        {
          text: "I’d like to run my own section or become a sous-chef. In five years I hope to know the menu inside out and help train the next cooks.",
          note: "Progressão na cozinha e treinamento da equipe.",
        },
        {
          text: "In five years I’d like to be a sous-chef in a restaurant with a seasonal menu. I want to help create dishes, manage costs and keep the kitchen calm during the busiest nights.",
          note: "Subchefia, criação de pratos e controle de custos.",
        },
        {
          text: "In five years I hope to open a small restaurant with a partner, but first I want to learn more about costs and staff. I’d like to stay here and grow step by step.",
          note: "Plano de abrir restaurante e aprendizado gradual no atual emprego.",
        },
      ],
      starters: [
        {
          en: "In five years I’d like to …",
          pt: "Em cinco anos, eu gostaria de …",
        },
        {
          en: "I hope to run …",
          pt: "Espero comandar …",
        },
        {
          en: "My goal is to become …",
          pt: "Meu objetivo é me tornar …",
        },
        {
          en: "I want to learn more about …",
          pt: "Quero aprender mais sobre …",
        },
      ],
    },
    {
      profession: "Analista de mercado financeiro",
      examples: [
        {
          text: "I’d like to cover a larger sector and become a reference for one area of the market. I also want to mentor new analysts and improve the team’s models.",
          note: "Especialização e mentoria de novos analistas.",
        },
        {
          text: "In five years I’d like to be a senior analyst covering the retail sector. I want to publish research that clients actually use and help the team build better financial models.",
          note: "Analista sênior, pesquisa útil ao cliente e modelos melhores.",
        },
        {
          text: "In five years I hope to move into portfolio management. I want to understand the companies I follow from the inside, and I’d like to take more responsibility for investment decisions.",
          note: "Transição para gestão de portfólio e mais responsabilidade.",
        },
      ],
      starters: [
        {
          en: "In five years I’d like to …",
          pt: "Em cinco anos, eu gostaria de …",
        },
        {
          en: "I hope to cover …",
          pt: "Espero cobrir …",
        },
        {
          en: "My goal is to specialize in …",
          pt: "Meu objetivo é me especializar em …",
        },
        {
          en: "I’d like to be a reference in …",
          pt: "Eu gostaria de ser referência em …",
        },
      ],
    },
    {
      profession: "Vendedor",
      examples: [
        {
          text: "I’d like to manage a small sales team and help new representatives reach their targets. I want to grow with the company, not change companies every year.",
          note: "Liderança comercial e permanência na empresa.",
        },
        {
          text: "In five years I’d like to be an account manager for our largest clients. I want to learn more about contracts and pricing, and I’d like to help new sellers with their first meetings.",
          note: "Gestão de grandes contas, contratos e apoio a novatos.",
        },
        {
          text: "In five years I hope to lead the sales team in this region. I want to keep my own clients, but also build a plan and coach the newer representatives every week.",
          note: "Liderança regional, carteira própria e treinamento semanal.",
        },
      ],
      starters: [
        {
          en: "In five years I’d like to …",
          pt: "Em cinco anos, eu gostaria de …",
        },
        {
          en: "I hope to manage …",
          pt: "Espero gerenciar …",
        },
        {
          en: "My goal is to grow with …",
          pt: "Meu objetivo é crescer com …",
        },
        {
          en: "I see myself leading …",
          pt: "Eu me vejo liderando …",
        },
      ],
    },
    {
      profession: "Enfermeiro",
      examples: [
        {
          text: "I’d like to specialize in emergency care and become a senior nurse on my ward. In five years I hope to train new colleagues and contribute to better patient protocols.",
          note: "Especialização e liderança clínica.",
        },
        {
          text: "In five years I’d like to be a nurse educator on my ward. I want to teach new colleagues, review our protocols and keep working with patients two or three shifts a week.",
          note: "Educação em enfermagem, protocolos e contato com pacientes.",
        },
        {
          text: "In five years I hope to work in cardiology and be certified in advanced life support. I also want to help the hospital improve how it explains procedures to families.",
          note: "Cardiologia, certificação e comunicação com famílias.",
        },
      ],
      starters: [
        {
          en: "In five years I’d like to …",
          pt: "Em cinco anos, eu gostaria de …",
        },
        {
          en: "I hope to specialize in …",
          pt: "Espero me especializar em …",
        },
        {
          en: "My goal is to become …",
          pt: "Meu objetivo é me tornar …",
        },
        {
          en: "I want to keep working with …",
          pt: "Quero continuar trabalhando com …",
        },
      ],
    },
  ],
  expressions: [
    { en: "mentor junior engineers", pt: "orientar desenvolvedores juniores" },
    { en: "sous-chef", pt: "subchefe de cozinha" },
    { en: "become a reference", pt: "tornar-se uma referência" },
    { en: "senior nurse", pt: "enfermeiro sênior" },
  ],
  tip: "Não precisa citar um cargo específico. Fale das habilidades que quer desenvolver e da contribuição que quer dar.",
};
