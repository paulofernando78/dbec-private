export type InterviewAnswer = {
  profession: string;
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
        profession: "Desenvolvedor de software",
        text: "I’m a software developer with four years of experience building web applications. I work mainly with JavaScript and React, and I enjoy turning complex problems into simple solutions. I’m now looking for a product team where I can keep learning and deliver features that people actually use.",
        note: "Tecnologia principal, tempo de experiência, tipo de problema que gosta de resolver e objetivo profissional.",
      },
      {
        profession: "Cozinheiro",
        text: "I’m a cook with six years of experience in busy restaurant kitchens. I’ve worked with international dishes, managed my section during peak hours and trained new team members. I’m looking for a kitchen where I can improve my skills and take more responsibility.",
        note: "Tipo de cozinha, ritmo de trabalho, liderança de praça e vontade de assumir mais responsabilidade.",
      },
      {
        profession: "Analista de mercado financeiro",
        text: "I’m a financial analyst with three years of experience in equity research. I follow market trends, build financial models and explain complex numbers in a clear way. I’m now looking for a role where I can cover more companies and grow as an analyst.",
        note: "Área específica (equity research), ferramentas, comunicação e objetivo de carreira.",
      },
      {
        profession: "Vendedor",
        text: "I’m a sales representative with five years of experience in B2B sales. I enjoy building long-term relationships with clients and finding solutions that really fit their needs. I’ve consistently met my targets and I’m ready for a role with bigger accounts.",
        note: "Tipo de venda (B2B), relacionamento com clientes, resultados e próximo passo.",
      },
      {
        profession: "Enfermeiro",
        text: "I’m a nurse with four years of experience in a hospital emergency department. I stay calm in stressful situations, communicate well with patients and work closely with doctors and other nurses. I’m looking for a team where I can develop my clinical skills further.",
        note: "Área hospitalar, competências comportamentais, trabalho em equipe e objetivo clínico.",
      },
    ],
    expressions: [
      { en: "professional summary", pt: "resumo profissional" },
      { en: "hands-on experience", pt: "experiência prática" },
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
        profession: "Desenvolvedor de software",
        text: "I’ve used your app for years and I like how quickly your team ships new features without losing quality. This role would let me work on a product with real users and learn from engineers who care about clean code.",
        note: "Conecta o uso do produto, o estilo de engenharia da empresa e a vontade de aprender.",
      },
      {
        profession: "Cozinheiro",
        text: "I’ve eaten here twice and I admire how the menu changes with the seasons. Your kitchen has a reputation for training young cooks, and I’d like to bring my experience with high-volume service while learning your style.",
        note: "Mostra que conhece o restaurante, o menu e a cultura de treinamento da cozinha.",
      },
      {
        profession: "Analista de mercado financeiro",
        text: "I follow your research and I like how clearly your analysts explain their investment ideas. This position would let me work with a team that values careful analysis and long-term thinking, which is exactly the environment I’m looking for.",
        note: "Elogia a pesquisa da empresa e alinha valores profissionais.",
      },
      {
        profession: "Vendedor",
        text: "Your company is growing in the region where I already have strong client relationships. I’d like to use that network to help you enter new accounts while working for a brand that customers trust.",
        note: "Liga a rede de contatos do candidato à expansão da empresa.",
      },
      {
        profession: "Enfermeiro",
        text: "Your hospital is known for its strong training programme and for listening to its nursing staff. I want to work in a place where patient care comes first and where I can keep learning from experienced colleagues.",
        note: "Destaca treinamento, valorização da equipe e cuidado com o paciente.",
      },
    ],
    expressions: [
      { en: "research", pt: "pesquisa/análise" },
      { en: "values I share", pt: "valores que compartilho" },
      { en: "training programme", pt: "programa de treinamento" },
      { en: "patient care", pt: "cuidado com o paciente" },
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
        profession: "Desenvolvedor de software",
        text: "I’m good at breaking big problems into smaller steps. In my last job I led the migration of a legacy system, and we finished two weeks early with no major downtime.",
        note: "Força técnica com exemplo de prazo e resultado.",
      },
      {
        profession: "Cozinheiro",
        text: "I stay organised and calm during a busy service. I can keep track of several orders at once, and my last head chef trusted me to run the kitchen on Saturday nights.",
        note: "Organização sob pressão e confiança do chefe de cozinha.",
      },
      {
        profession: "Analista de mercado financeiro",
        text: "I’m careful with details and comfortable explaining numbers. I spotted a costly error in a financial model before it went to a client, and I presented the corrected version to the whole team.",
        note: "Atenção aos detalhes e comunicação de números.",
      },
      {
        profession: "Vendedor",
        text: "I’m persistent and I listen well. When a client said no to our first offer, I asked more questions, changed the proposal and closed the deal three weeks later.",
        note: "Persistência, escuta e resultado comercial.",
      },
      {
        profession: "Enfermeiro",
        text: "I’m calm and empathetic under pressure. When a patient became very anxious before surgery, I stayed with him, explained each step and helped him feel safe.",
        note: "Controle emocional e empatia com um exemplo concreto.",
      },
    ],
    expressions: [
      { en: "break problems into smaller steps", pt: "dividir problemas em etapas menores" },
      { en: "stay calm under pressure", pt: "manter a calma sob pressão" },
      { en: "attention to detail", pt: "atenção aos detalhes" },
      { en: "listen well", pt: "saber ouvir" },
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
        profession: "Desenvolvedor de software",
        text: "I used to spend too long trying to make code perfect before asking for feedback. Now I share smaller changes earlier and ask for a review, which helps the team move faster.",
        note: "Perfeccionismo técnico e ação prática: revisões menores e mais cedo.",
      },
      {
        profession: "Cozinheiro",
        text: "I used to find it hard to give directions during service because I didn’t want to sound bossy. I’ve learned to use clear, short instructions, and the kitchen runs more smoothly now.",
        note: "Dificuldade de dar ordens e evolução para uma comunicação clara.",
      },
      {
        profession: "Analista de mercado financeiro",
        text: "I sometimes focus too much on the data and take longer to write the final recommendation. I now set a deadline for the analysis and write a short summary first.",
        note: "Excesso de análise e método para decidir e comunicar.",
      },
      {
        profession: "Vendedor",
        text: "I used to talk too much during meetings and listen too little. I’ve started writing down the client’s main concerns before presenting a solution, and my conversations are much better now.",
        note: "Falar demais e evolução para a escuta ativa.",
      },
      {
        profession: "Enfermeiro",
        text: "I used to find it hard to ask for help when the ward was busy. I’ve learned to communicate earlier with the team, and now we share tasks before everyone gets exhausted.",
        note: "Dificuldade de pedir ajuda e evolução para o trabalho em equipe.",
      },
    ],
    expressions: [
      { en: "ask for feedback", pt: "pedir feedback" },
      { en: "clear instructions", pt: "instruções claras" },
      { en: "set a deadline", pt: "definir um prazo" },
      { en: "ask for help", pt: "pedir ajuda" },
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
        profession: "Desenvolvedor de software",
        text: "I had learned a lot at my last company, but the projects were becoming very similar. I’m looking for a role with more complex products and a team that reviews code and shares knowledge.",
        note: "Falta de desafio técnico e busca de aprendizado.",
      },
      {
        profession: "Cozinheiro",
        text: "The restaurant changed owners and the menu moved in a direction I wasn’t excited about. I left on good terms and I’m now looking for a kitchen where I can keep growing.",
        note: "Mudança de dono/menu e saída cordial.",
      },
      {
        profession: "Analista de mercado financeiro",
        text: "My team was restructured after a merger and my position was eliminated. I received a good reference and I’m now looking for a role where I can focus on research again.",
        note: "Reestruturação/fusão, boa referência e foco em pesquisa.",
      },
      {
        profession: "Vendedor",
        text: "I reached the top of the career path there and there was no opportunity to manage a team. I’m looking for a position where I can develop as a leader.",
        note: "Falta de plano de carreira e ambição de liderança.",
      },
      {
        profession: "Enfermeiro",
        text: "I worked night shifts for two years and I needed a schedule that allowed me to study. I left on good terms and I’m now ready to return to full-time patient care.",
        note: "Motivo pessoal/profissional e retorno ao cuidado em tempo integral.",
      },
    ],
    expressions: [
      { en: "career path", pt: "plano de carreira" },
      { en: "restructured", pt: "passou por reestruturação" },
      { en: "left on good terms", pt: "saí em bons termos" },
      { en: "night shifts", pt: "turnos noturnos" },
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
        profession: "Desenvolvedor de software",
        text: "In five years I’d like to be a senior developer and mentor junior engineers. I want to understand the product deeply and help the team make better technical decisions.",
        note: "Progressão técnica e mentoria.",
      },
      {
        profession: "Cozinheiro",
        text: "I’d like to run my own section or become a sous-chef. In five years I hope to know the menu inside out and help train the next cooks.",
        note: "Progressão na cozinha e treinamento da equipe.",
      },
      {
        profession: "Analista de mercado financeiro",
        text: "I’d like to cover a larger sector and become a reference for one area of the market. I also want to mentor new analysts and improve the team’s models.",
        note: "Especialização e mentoria de novos analistas.",
      },
      {
        profession: "Vendedor",
        text: "I’d like to manage a small sales team and help new representatives reach their targets. I want to grow with the company, not change companies every year.",
        note: "Liderança comercial e permanência na empresa.",
      },
      {
        profession: "Enfermeiro",
        text: "I’d like to specialize in emergency care and become a senior nurse on my ward. In five years I hope to train new colleagues and contribute to better patient protocols.",
        note: "Especialização e liderança clínica.",
      },
    ],
    expressions: [
      { en: "mentor junior engineers", pt: "orientar desenvolvedores juniores" },
      { en: "sous-chef", pt: "subchefe de cozinha" },
      { en: "become a reference", pt: "tornar-se uma referência" },
      { en: "senior nurse", pt: "enfermeiro sênior" },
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
        profession: "Desenvolvedor de software",
        text: "You need someone who can build features and work well with designers and product managers. I’ve done that for four years, and I can start contributing to your codebase in the first weeks.",
        note: "Conecta habilidades técnicas às necessidades da vaga.",
      },
      {
        profession: "Cozinheiro",
        text: "You need a cook who can handle a busy service and follow high standards. I’ve worked in high-volume kitchens, I’m fast and organised, and I can help train new team members.",
        note: "Ritmo, padrão de qualidade e treinamento.",
      },
      {
        profession: "Analista de mercado financeiro",
        text: "You need someone who can analyse companies carefully and explain the results clearly. I have three years of equity research experience and I’m comfortable presenting to clients.",
        note: "Análise e comunicação com clientes.",
      },
      {
        profession: "Vendedor",
        text: "You need someone who can open new accounts and keep clients for the long term. I have a strong network in the region and a record of meeting targets.",
        note: "Rede de contatos e resultados.",
      },
      {
        profession: "Enfermeiro",
        text: "You need a nurse who can stay calm in emergencies and communicate with patients and families. That is what I do every day, and I can bring examples from my emergency department experience.",
        note: "Emergência e comunicação com pacientes e famílias.",
      },
    ],
    expressions: [
      { en: "start contributing", pt: "começar a contribuir" },
      { en: "high standards", pt: "padrões elevados" },
      { en: "meet targets", pt: "atingir metas" },
      { en: "emergency department", pt: "pronto-socorro" },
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
        profession: "Desenvolvedor de software",
        text: "A release caused a bug that affected payments on a Friday afternoon. I stopped the deployment, told the team immediately, found the cause and wrote a fix. We restored the service in two hours and added a test to prevent the same problem.",
        note: "Incidente técnico, comunicação e prevenção.",
      },
      {
        profession: "Cozinheiro",
        text: "Two cooks called in sick before a fully booked dinner service. I reorganised the stations, simplified two dishes and asked the manager for extra help. We served every table and the feedback was positive.",
        note: "Problema de equipe e reorganização da cozinha.",
      },
      {
        profession: "Analista de mercado financeiro",
        text: "A client questioned a recommendation that later proved to be based on outdated data. I reviewed the model, corrected the numbers and presented a new recommendation with a clear explanation. The client stayed with us.",
        note: "Erro de dados, transparência e confiança do cliente.",
      },
      {
        profession: "Vendedor",
        text: "A large client threatened to leave after a delivery delay. I listened to their concerns, worked with operations to prioritize the order and offered a clear recovery plan. They renewed the contract.",
        note: "Cliente insatisfeito, solução e retenção.",
      },
      {
        profession: "Enfermeiro",
        text: "A patient’s family was angry about a long wait. I listened without interrupting, explained what was happening and checked on the patient again. The family calmed down and thanked us later.",
        note: "Conflito com a família, escuta e cuidado.",
      },
    ],
    expressions: [
      { en: "deployment", pt: "implantação/publicação de software" },
      { en: "reorganise the stations", pt: "reorganizar as praças da cozinha" },
      { en: "outdated data", pt: "dados desatualizados" },
      { en: "renew the contract", pt: "renovar o contrato" },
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
        profession: "Desenvolvedor de software",
        text: "Based on my experience with React and Node and the responsibilities of this role, I’m looking for a salary in the range of X to Y. I’m open to discussing the complete package, including remote work and training.",
        note: "Faixa salarial e pacote completo (trabalho remoto e treinamento).",
      },
      {
        profession: "Cozinheiro",
        text: "Based on my experience in high-volume kitchens and the hours of this position, I’m looking for a salary in the range of X to Y. I’d also like to understand how overtime and meals are handled.",
        note: "Faixa salarial e dúvidas sobre horas extras e refeições.",
      },
      {
        profession: "Analista de mercado financeiro",
        text: "Based on my three years of equity research and the scope of this role, I’m looking for a salary in the range of X to Y. I’m open to discussing the bonus structure and the complete package.",
        note: "Faixa salarial e estrutura de bônus.",
      },
      {
        profession: "Vendedor",
        text: "Based on my sales results and the size of the accounts in this role, I’m looking for a base salary in the range of X to Y, plus the commission structure. I’m happy to discuss the complete package.",
        note: "Salário base e comissão.",
      },
      {
        profession: "Enfermeiro",
        text: "Based on my hospital experience and the shift pattern of this position, I’m looking for a salary in the range of X to Y. I’d also like to understand the overtime and training opportunities.",
        note: "Faixa salarial e dúvidas sobre turnos e treinamento.",
      },
    ],
    expressions: [
      { en: "salary range", pt: "faixa salarial" },
      { en: "complete package", pt: "pacote completo (salário + benefícios)" },
      { en: "commission structure", pt: "estrutura de comissão" },
      { en: "shift pattern", pt: "escala de turnos" },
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
        profession: "Desenvolvedor de software",
        text: "Yes. What does the team’s code review process look like? And how do you decide which technical improvements to prioritize?",
        note: "Perguntas sobre processo técnico e prioridades.",
      },
      {
        profession: "Cozinheiro",
        text: "Yes. How does the kitchen handle menu changes during the year? And what training do you offer to new team members?",
        note: "Perguntas sobre menu e treinamento.",
      },
      {
        profession: "Analista de mercado financeiro",
        text: "Yes. How is research divided across the team? And how do you measure the success of an analyst’s recommendations?",
        note: "Perguntas sobre divisão da pesquisa e métricas de sucesso.",
      },
      {
        profession: "Vendedor",
        text: "Yes. What does success look like in the first six months? And how are accounts divided across the sales team?",
        note: "Perguntas sobre sucesso inicial e divisão da carteira.",
      },
      {
        profession: "Enfermeiro",
        text: "Yes. What is the nurse-to-patient ratio on this ward? And what opportunities are there for training and specialization?",
        note: "Perguntas sobre proporção enfermeiro-paciente e especialização.",
      },
    ],
    expressions: [
      { en: "next steps", pt: "próximas etapas" },
      { en: "code review", pt: "revisão de código" },
      { en: "nurse-to-patient ratio", pt: "proporção de enfermeiros por paciente" },
      { en: "training opportunities", pt: "oportunidades de treinamento" },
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
