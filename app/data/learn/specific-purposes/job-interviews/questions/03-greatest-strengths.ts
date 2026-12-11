import type { JobInterviewQuestion } from "../types";

export const greatestStrengths: JobInterviewQuestion = {
  id: "greatest-strengths",
  question: "What are your greatest strengths?",
  translation: "Quais são seus pontos fortes?",
  focus:
    "Escolha duas ou três qualidades que realmente importam para a vaga e comprove cada uma com um exemplo curto.",
  areas: [
    {
      profession: "Desenvolvedor de software",
      subtitle: "Frontend",
      examples: [
        {
          text: "I’m good at turning designs into responsive interfaces. In my last job I rebuilt our checkout page, and we reduced load time by almost half while making it easier to use on mobile.",
          note: "Habilidade de interface com exemplo de performance e uso no celular.",
        },
        {
          text: "I’m good at building components that other developers can reuse. I created a small library with twelve buttons, forms and tables, and three teams started using it. That cut the time we spent on new screens by about a week per feature.",
          note: "Biblioteca de componentes, reuso e ganho de tempo para o time.",
        },
        {
          text: "I’m careful with accessibility. I always test screens with a keyboard and a screen reader, and after a short training I gave, our team fixed forty small issues in one month. Users with low vision said the app felt much easier.",
          note: "Acessibilidade, testes com teclado e leitor de tela, e resultado medido.",
        },
      ],
      starters: [
        {
          en: "I’m good at …",
          pt: "Eu sou bom em …",
        },
        {
          en: "My main strength is …",
          pt: "Meu principal ponto forte é …",
        },
        {
          en: "In my last job I …",
          pt: "No meu último emprego eu …",
        },
        {
          en: "That helped the team …",
          pt: "Isso ajudou o time a …",
        },
      ],
    },
    {
      profession: "Desenvolvedor de software",
      subtitle: "Backend",
      examples: [
        {
          text: "I’m good at designing APIs that are easy to maintain. In my last job I split a legacy system into smaller services, and we reduced deployment failures by half.",
          note: "Habilidade de arquitetura com exemplo de estabilidade e resultado.",
        },
        {
          text: "I’m good at finding slow queries. In my last job a report took almost a minute to load, and I added two indexes and changed one query. Now it runs in four seconds and the support team gets fewer complaints.",
          note: "Otimização de banco de dados com comparação antes e depois.",
        },
        {
          text: "I’m calm during incidents. When our database went down at night, I followed the runbook, called the right people and wrote a clear update every fifteen minutes. We restored the service in forty minutes and nobody panicked.",
          note: "Calma em incidentes, processo seguido e comunicação frequente.",
        },
      ],
      starters: [
        {
          en: "I’m good at designing …",
          pt: "Eu sou bom em projetar …",
        },
        {
          en: "One example is when …",
          pt: "Um exemplo é quando …",
        },
        {
          en: "I stay calm when …",
          pt: "Eu mantenho a calma quando …",
        },
        {
          en: "The result was …",
          pt: "O resultado foi …",
        },
      ],
    },
    {
      profession: "Desenvolvedor de software",
      subtitle: "Fullstack",
      examples: [
        {
          text: "I’m good at connecting the database, the API and the interface in a single flow. In my last job I led a new onboarding feature end to end, and we doubled the number of users who completed sign-up.",
          note: "Visão completa do produto com exemplo de impacto no negócio.",
        },
        {
          text: "I’m good at talking to users and turning what they say into features. I spent two weeks visiting schools, and the feedback led to a new report that teachers now open every morning. That was my favorite project so far.",
          note: "Pesquisa com usuários e transformação de feedback em funcionalidade.",
        },
        {
          text: "I’m fast at learning new tools. Last year I joined a team that used a framework I had never seen, and after two weeks I was fixing bugs alone. I read documentation carefully and ask questions when I’m stuck.",
          note: "Aprendizado rápido de tecnologia e autonomia em duas semanas.",
        },
      ],
      starters: [
        {
          en: "I’m good at connecting … and …",
          pt: "Sou bom em conectar … e …",
        },
        {
          en: "I’m comfortable working on …",
          pt: "Eu me sinto à vontade trabalhando em …",
        },
        {
          en: "In my last job I led …",
          pt: "No meu último emprego eu liderei …",
        },
        {
          en: "I learn new tools quickly, for example …",
          pt: "Aprendo ferramentas novas rápido, por exemplo …",
        },
      ],
    },
    {
      profession: "Cozinheiro",
      examples: [
        {
          text: "I stay organized and calm during a busy service. I can keep track of several orders at once, and my last head chef trusted me to run the kitchen on Saturday nights.",
          note: "Organização sob pressão e confiança do chefe de cozinha.",
        },
        {
          text: "I’m consistent with my dishes. Every plate leaves my section the same way, even when we serve eighty covers an hour. My last chef used my plates as the example for the new cooks.",
          note: "Consistência no prato e padrão mantido em alto volume.",
        },
        {
          text: "I learn techniques quickly. When we changed the menu, I practiced the new sauce every morning for a week and then taught it to two colleagues. The chef kept the dish on the menu for the whole season.",
          note: "Aprendizado de técnica e multiplicação do conhecimento na equipe.",
        },
      ],
      starters: [
        {
          en: "I’m good at …",
          pt: "Eu sou bom em …",
        },
        {
          en: "I stay organized when …",
          pt: "Eu me mantenho organizado quando …",
        },
        {
          en: "My last chef trusted me to …",
          pt: "Meu último chefe confiava em mim para …",
        },
        {
          en: "I can teach …",
          pt: "Eu consigo ensinar …",
        },
      ],
    },
    {
      profession: "Analista de mercado financeiro",
      examples: [
        {
          text: "I’m careful with details and comfortable explaining numbers. I spotted a costly error in a financial model before it went to a client, and I presented the corrected version to the whole team.",
          note: "Atenção aos detalhes e comunicação de números.",
        },
        {
          text: "I work well under deadlines. Every quarter I prepare three sector reports in one week, and last time I delivered all of them a day early. I organize my sources on Monday and write the first draft on Tuesday.",
          note: "Prazos curtos, método de trabalho e entrega antecipada.",
        },
        {
          text: "I’m good at explaining complex ideas to people outside finance. I run a short monthly meeting for the sales team, and I use simple charts and real examples. Last month they started using my numbers in client conversations.",
          note: "Tradução de conceitos complexos para áreas não financeiras.",
        },
      ],
      starters: [
        {
          en: "I’m careful with …",
          pt: "Eu sou cuidadoso com …",
        },
        {
          en: "I’m good at explaining …",
          pt: "Eu sou bom em explicar …",
        },
        {
          en: "For example, I …",
          pt: "Por exemplo, eu …",
        },
        {
          en: "That helped the team …",
          pt: "Isso ajudou o time a …",
        },
      ],
    },
    {
      profession: "Vendedor",
      examples: [
        {
          text: "I’m persistent and I listen well. When a client said no to our first offer, I asked more questions, changed the proposal and closed the deal three weeks later.",
          note: "Persistência, escuta e resultado comercial.",
        },
        {
          text: "I’m organized with my pipeline. I review my CRM every Friday, call the clients who went quiet and plan the next week. Last quarter I recovered six accounts that we thought were lost.",
          note: "Organização do funil e recuperação de contas perdidas.",
        },
        {
          text: "I know the product deeply. Clients often ask me technical questions, and I can answer most of them without calling support. That builds trust, and two clients last year told me they bought because of it.",
          note: "Conhecimento técnico do produto e confiança gerada no cliente.",
        },
      ],
      starters: [
        {
          en: "I’m persistent, so …",
          pt: "Sou persistente, então …",
        },
        {
          en: "I’m organized with …",
          pt: "Sou organizado com …",
        },
        {
          en: "One client told me …",
          pt: "Um cliente me disse …",
        },
        {
          en: "My numbers show that …",
          pt: "Meus números mostram que …",
        },
      ],
    },
    {
      profession: "Enfermeiro",
      examples: [
        {
          text: "I’m calm and empathetic under pressure. When a patient became very anxious before surgery, I stayed with the patient, explained each step and helped them feel safe.",
          note: "Controle emocional e empatia com um exemplo concreto.",
        },
        {
          text: "I’m organized during a busy shift. I write down every medication and check the most urgent patients first, and I prepare the handover notes before the shift ends. My colleagues say the ward is calmer when I work there.",
          note: "Organização no plantão, prioridades e passagem de caso preparada.",
        },
        {
          text: "I’m good at training new nurses. I’ve supervised four students this year, and I show them each procedure twice before they try it. Three of them now work on my ward and still ask me for advice.",
          note: "Supervisão de estudantes e formação de novos colegas.",
        },
      ],
      starters: [
        {
          en: "I stay calm when …",
          pt: "Eu mantenho a calma quando …",
        },
        {
          en: "I’m good at …",
          pt: "Eu sou bom em …",
        },
        {
          en: "When a patient …",
          pt: "Quando um paciente …",
        },
        {
          en: "My colleagues say …",
          pt: "Meus colegas dizem …",
        },
      ],
    },
  ],
  expressions: [
    {
      en: "break problems into smaller steps",
      pt: "dividir problemas em etapas menores",
    },
    { en: "stay calm under pressure", pt: "manter a calma sob pressão" },
    { en: "attention to detail", pt: "atenção aos detalhes" },
    { en: "listen well", pt: "saber ouvir" },
  ],
  tip: "Use qualidades que aparecem no anúncio da vaga e sempre traga uma prova: um número, um projeto ou uma situação.",
};
