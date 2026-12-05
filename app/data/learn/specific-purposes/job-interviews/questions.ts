export type InterviewAnswer = {
  text: string;
  note: string;
};

export type JobInterviewQuestion = {
  id: string;
  question: string;
  translation: string;
  focus: string;
  answers: InterviewAnswer[];
  expressions: { en: string; pt: string }[];
  tip: string;
};

export const jobInterviewQuestions: JobInterviewQuestion[] = [
  {
    id: "tell-me-about-yourself",
    question: "Tell me about yourself.",
    translation: "Fale sobre você.",
    focus:
      "O entrevistador quer um resumo profissional curto: quem você é, o que faz bem e por que está ali. Não é um resumo da sua vida pessoal.",
    answers: [
      {
        text: "I’m a customer service professional with four years of experience in retail. I enjoy helping people solve problems and staying calm under pressure. I’m now looking for a role where I can use those skills with a larger team.",
        note: "Modelo para quem já tem experiência: área de atuação, tempo de experiência, o que gosta de fazer e objetivo profissional.",
      },
      {
        text: "I studied business administration and I’ve spent the last three years working in sales support. I’m organised, comfortable with numbers and I like improving processes. I’d like to grow into a role with more responsibility.",
        note: "Modelo para quem está começando ou em transição: formação, tempo na área, qualidades e vontade de crescer.",
      },
    ],
    expressions: [
      { en: "customer service professional", pt: "profissional de atendimento ao cliente" },
      { en: "under pressure", pt: "sob pressão" },
      { en: "grow into a role", pt: "crescer/evoluir para um cargo" },
    ],
    tip: "Mantenha a resposta com menos de dois minutos e conecte sua experiência à vaga. Evite contar detalhes pessoais.",
  },
  {
    id: "why-do-you-want-to-work-here",
    question: "Why do you want to work here?",
    translation: "Por que você quer trabalhar aqui?",
    focus:
      "A empresa quer saber se você pesquisou sobre ela e se a vaga faz sentido para o seu momento profissional.",
    answers: [
      {
        text: "I’ve used your products for years and I like how you focus on quality. This role would let me combine my experience in logistics with a company whose values I share.",
        note: "Mostra que você conhece os produtos e os valores da empresa — não apenas que precisa de um emprego.",
      },
      {
        text: "Your team is known for its strong training programme, and I want to learn from experienced people while contributing my skills in customer care.",
        note: "Destaca o programa de treinamento e a vontade de aprender com pessoas experientes.",
      },
    ],
    expressions: [
      { en: "focus on quality", pt: "foco na qualidade" },
      { en: "values I share", pt: "valores que compartilho" },
      { en: "training programme", pt: "programa de treinamento" },
      { en: "customer care", pt: "atendimento ao cliente" },
    ],
    tip: "Cite algo específico da empresa: um produto, um projeto, a cultura ou uma notícia recente. Falar só de salário ou localização enfraquece a resposta.",
  },
  {
    id: "greatest-strengths",
    question: "What are your greatest strengths?",
    translation: "Quais são seus pontos fortes?",
    focus:
      "Escolha duas ou três qualidades que realmente importam para a vaga e comprove cada uma com um exemplo curto.",
    answers: [
      {
        text: "I’m reliable and well organised. In my last job I managed the weekly schedule for a team of twelve and we reduced missed shifts by half.",
        note: "Fala de organização e confiabilidade com um resultado concreto: menos turnos perdidos.",
      },
      {
        text: "I communicate clearly and stay calm in difficult situations. When a customer complained about a late delivery, I listened, found a solution and kept the client.",
        note: "Fala de comunicação e controle emocional com um exemplo de cliente insatisfeito.",
      },
    ],
    expressions: [
      { en: "reliable", pt: "confiável" },
      { en: "well organised", pt: "bem organizado" },
      { en: "missed shifts", pt: "turnos não cumpridos" },
      { en: "kept the client", pt: "mantive o cliente" },
    ],
    tip: "Use qualidades que aparecem no anúncio da vaga e sempre traga uma prova: um número, um projeto ou uma situação.",
  },
  {
    id: "greatest-weakness",
    question: "What is your greatest weakness?",
    translation: "Qual é o seu maior ponto fraco?",
    focus:
      "A empresa quer ver autoconhecimento e ação concreta para melhorar — não uma qualidade disfarçada de defeito.",
    answers: [
      {
        text: "I used to find it hard to delegate because I wanted everything to be perfect. I’ve learned to divide tasks clearly and check progress without doing everything myself.",
        note: "Fraqueza real (dificuldade de delegar) e o que você fez para melhorar.",
      },
      {
        text: "My English speaking is still improving. I practise every week and I now lead short meetings with international clients.",
        note: "Fraqueza de idioma com rotina de prática e resultado atual. Funciona bem para quem está melhorando o inglês.",
      },
    ],
    expressions: [
      { en: "delegate", pt: "delegar" },
      { en: "divide tasks clearly", pt: "dividir tarefas com clareza" },
      { en: "check progress", pt: "acompanhar o progresso" },
      { en: "practise", pt: "praticar (grafia britânica; nos EUA: practice)" },
    ],
    tip: "Evite “I’m a perfectionist” sem explicar. Prefira uma fraqueza verdadeira e mostre o que você está fazendo para superá-la.",
  },
  {
    id: "why-did-you-leave",
    question: "Why did you leave your last job?",
    translation: "Por que você saiu do seu último emprego?",
    focus:
      "O entrevistador quer entender sua trajetória e ver se você fala de empregos anteriores com maturidade.",
    answers: [
      {
        text: "I had learned a lot, but there was no chance to grow. I’m looking for a role where I can take on new responsibilities and keep developing.",
        note: "Motivo positivo: busca de crescimento, sem criticar a empresa anterior.",
      },
      {
        text: "My company restructured and my position was removed. I left on good terms and I’m now ready for a new challenge.",
        note: "Demissão por reestruturação explicada com naturalidade e sem culpa.",
      },
    ],
    expressions: [
      { en: "no chance to grow", pt: "nenhuma chance de crescer" },
      { en: "take on new responsibilities", pt: "assumir novas responsabilidades" },
      { en: "restructured", pt: "passou por reestruturação" },
      { en: "left on good terms", pt: "saí em bons termos" },
    ],
    tip: "Nunca fale mal do chefe ou da empresa. Se foi demitido, explique o contexto com calma e foque no que você aprendeu.",
  },
  {
    id: "five-years",
    question: "Where do you see yourself in five years?",
    translation: "Onde você se vê em cinco anos?",
    focus:
      "A empresa quer saber se seus planos combinam com a vaga e se você pretende ficar e crescer.",
    answers: [
      {
        text: "I’d like to be an expert in this field, and perhaps lead a small team. In five years I hope to have deeper knowledge and more responsibility here.",
        note: "Mostra ambição realista: virar especialista e talvez liderar um time pequeno.",
      },
      {
        text: "I want to keep learning and take on bigger projects. I see myself growing with the company rather than changing companies every year.",
        note: "Mostra vontade de crescer dentro da empresa, não de trocar de emprego a cada ano.",
      },
    ],
    expressions: [
      { en: "expert in this field", pt: "especialista nesta área" },
      { en: "lead a small team", pt: "liderar um time pequeno" },
      { en: "take on bigger projects", pt: "assumir projetos maiores" },
      { en: "grow with the company", pt: "crescer junto com a empresa" },
    ],
    tip: "Não precisa citar um cargo específico. Fale das habilidades que quer desenvolver e da contribuição que quer dar.",
  },
  {
    id: "why-should-we-hire-you",
    question: "Why should we hire you?",
    translation: "Por que devemos contratar você?",
    focus:
      "A empresa quer ouvir os motivos pelos quais você é a pessoa certa, ligados às necessidades da vaga.",
    answers: [
      {
        text: "I have the technical skills you listed and three years of experience in a similar role. I also learn quickly, so I can start contributing in the first weeks.",
        note: "Conecta habilidades técnicas e experiência diretamente aos requisitos do anúncio.",
      },
      {
        text: "You need someone who can work with clients and solve problems calmly. That is exactly what I do best, and I can bring examples from my previous job.",
        note: "Destaca uma necessidade específica da empresa (atendimento e resolução de problemas) e comprova com exemplos.",
      },
    ],
    expressions: [
      { en: "technical skills", pt: "habilidades técnicas" },
      { en: "similar role", pt: "cargo semelhante" },
      { en: "start contributing", pt: "começar a contribuir" },
      { en: "previous job", pt: "emprego anterior" },
    ],
    tip: "Releia o anúncio e responda como se estivesse preenchendo cada requisito. Não fale apenas de si; fale do que a empresa ganha.",
  },
  {
    id: "difficult-situation",
    question: "Tell me about a difficult situation and how you handled it.",
    translation: "Conte sobre uma situação difícil e como você lidou com ela.",
    focus:
      "A empresa quer ver como você pensa, se comunica e resolve problemas na prática.",
    answers: [
      {
        text: "A supplier sent the wrong materials two days before a deadline. I contacted other suppliers, kept the team informed and we delivered on time. I learned to prepare a backup plan.",
        note: "Exemplo de fornecedor errado perto do prazo: ação rápida, comunicação com o time e plano B.",
      },
      {
        text: "Two colleagues disagreed about a project. I asked each person to explain their concerns, found the part they agreed on and helped them split the work.",
        note: "Exemplo de conflito entre colegas: escuta, mediação e divisão do trabalho.",
      },
    ],
    expressions: [
      { en: "supplier", pt: "fornecedor" },
      { en: "deadline", pt: "prazo" },
      { en: "backup plan", pt: "plano B" },
      { en: "concerns", pt: "preocupações" },
      { en: "split the work", pt: "dividir o trabalho" },
    ],
    tip: "Use o método STAR: Situation (situação), Task (tarefa), Action (ação) e Result (resultado).",
  },
  {
    id: "salary-expectations",
    question: "What are your salary expectations?",
    translation: "Qual é a sua pretensão salarial?",
    focus:
      "A empresa quer saber se suas expectativas estão dentro do orçamento — e se você sabe negociar.",
    answers: [
      {
        text: "Based on my experience and the responsibilities of the role, I’m looking for a salary in the range of X to Y. I’m open to discussing the complete package.",
        note: "Dá uma faixa salarial com base na experiência e nas responsabilidades, sem fechar a porta para negociar o pacote.",
      },
      {
        text: "I’d like to understand the salary range for this position. My priority is a fair offer that matches the role and my experience.",
        note: "Devolve a pergunta pedindo a faixa da empresa; útil quando você ainda não tem informação suficiente.",
      },
    ],
    expressions: [
      { en: "salary expectations", pt: "pretensão salarial" },
      { en: "salary range", pt: "faixa salarial" },
      { en: "complete package", pt: "pacote completo (salário + benefícios)" },
      { en: "fair offer", pt: "oferta justa" },
    ],
    tip: "Pesquise a média do mercado antes da entrevista. Dê uma faixa, não um número fechado, e lembre de benefícios, treinamento e férias.",
  },
  {
    id: "questions-for-us",
    question: "Do you have any questions for us?",
    translation: "Você tem alguma pergunta para nós?",
    focus:
      "É a sua chance de mostrar interesse e descobrir se a vaga combina com você.",
    answers: [
      {
        text: "Yes. What would success look like in the first six months? And how does the team usually give feedback?",
        note: "Perguntas sobre sucesso e feedback mostram que você pensa em resultados e desenvolvimento.",
      },
      {
        text: "Could you tell me more about the training and the next steps in the process?",
        note: "Perguntas sobre treinamento e próximas etapas mostram interesse no processo.",
      },
    ],
    expressions: [
      { en: "success look like", pt: "como o sucesso será medido" },
      { en: "give feedback", pt: "dar feedback" },
      { en: "next steps", pt: "próximas etapas" },
    ],
    tip: "Prepare sempre duas ou três perguntas. Dizer que não tem nenhuma pode passar a impressão de pouco interesse.",
  },
];

export const jobInterviewNotes = [
  "“Tell me about yourself” não significa “fale da sua vida”. É um resumo profissional de até dois minutos.",
  "Não decore as respostas. Use os modelos como base e adapte os exemplos à sua experiência.",
  "“Weakness” não é convite para confessar um defeito grave. Escolha uma fraqueza real e mostre o que faz para melhorar.",
  "Evite “I’m a perfectionist” e “I work too hard”: para muitos recrutadores, soam como respostas prontas.",
  "Fale de resultados com números quando puder: “reduced costs by 10%”, “served 40 customers a day”.",
  "“Actually” significa “na verdade”; “eventually” significa “finalmente/um dia”, não “eventualmente”.",
  "“Pretensão salarial” = “salary expectations”; “aviso prévio” = “notice period”; “benefícios” = “benefits”.",
  "Depois da entrevista, envie um e-mail de agradecimento. Isso é comum em processos internacionais.",
];

export const jobInterviewVocabulary = [
  { en: "hiring manager", pt: "gestor responsável pela contratação" },
  { en: "job opening / vacancy", pt: "vaga aberta" },
  { en: "requirements", pt: "requisitos" },
  { en: "strengths / weaknesses", pt: "pontos fortes / pontos fracos" },
  { en: "notice period", pt: "aviso prévio" },
  { en: "salary range", pt: "faixa salarial" },
  { en: "benefits", pt: "benefícios" },
  { en: "probation period", pt: "período de experiência" },
  { en: "follow-up", pt: "acompanhamento / retorno" },
  { en: "small talk", pt: "conversa informal" },
];
