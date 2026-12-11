import type { JobInterviewQuestion } from "../types";

export const difficultSituation: JobInterviewQuestion = {
  id: "difficult-situation",
  question: "Tell me about a difficult situation and how you handled it.",
  translation: "Conte sobre uma situação difícil e como você lidou com ela.",
  focus:
    "A empresa quer ver como você pensa, se comunica e resolve problemas na prática.",
  areas: [
    {
      profession: "Desenvolvedor de software",
      subtitle: "Frontend",
      examples: [
        {
          text: "A bug broke the mobile layout of our checkout page on a Friday afternoon. I stopped the release, told the team immediately, found the CSS issue and shipped a fix. We restored the page in two hours and added a visual test to prevent the same problem.",
          note: "Incidente de interface, comunicação e prevenção.",
        },
        {
          text: "A product manager asked for a new filter two days before launch, and it would have broken the mobile layout. I showed the trade-offs with quick mockups, agreed on a simpler version and delivered it on time.",
          note: "Pedido de última hora, negociação de escopo e entrega no prazo.",
        },
        {
          text: "Our homepage failed an accessibility audit three weeks before a client event. I organized the fixes with the team, started with keyboard navigation and color contrast, and we passed the audit on the second review.",
          note: "Auditoria de acessibilidade, priorização dos ajustes e resultado.",
        },
      ],
      starters: [
        {
          en: "Last year a bug broke … during …",
          pt: "No ano passado, um bug quebrou … durante …",
        },
        {
          en: "I stopped the release and …",
          pt: "Eu parei o lançamento e …",
        },
        {
          en: "First I told the team, then I …",
          pt: "Primeiro avisei a equipe, depois eu …",
        },
        {
          en: "In the end we restored … and added …",
          pt: "No fim, restauramos … e adicionamos …",
        },
      ],
    },
    {
      profession: "Desenvolvedor de software",
      subtitle: "Backend",
      examples: [
        {
          text: "A release caused an outage in our payment service on a Friday afternoon. I rolled back the deployment, told the team immediately, found the cause in the database and wrote a fix. We restored the service in two hours and added a test to prevent the same problem.",
          note: "Incidente de servidor, comunicação e prevenção.",
        },
        {
          text: "A slow query was making our dashboard time out during the morning peak. I measured the database, added two indexes and rewrote the query. Response time dropped from nine seconds to under one.",
          note: "Consulta lenta, indexação e melhora medida no tempo de resposta.",
        },
        {
          text: "Two teams needed the same service at the same time, and the deadline was tight. I organized a short meeting, we agreed on one API contract and I delivered the shared version first. Both teams launched on schedule.",
          note: "Dois times, um contrato de API e prazo curto.",
        },
      ],
      starters: [
        {
          en: "A release caused an outage in …",
          pt: "Um lançamento causou uma queda em …",
        },
        {
          en: "I rolled back the deployment and …",
          pt: "Eu reverti a implantação e …",
        },
        {
          en: "I found the cause in …",
          pt: "Encontrei a causa em …",
        },
        {
          en: "We restored the service in … and …",
          pt: "Restauramos o serviço em … e …",
        },
      ],
    },
    {
      profession: "Desenvolvedor de software",
      subtitle: "Fullstack",
      examples: [
        {
          text: "A new feature worked in development but broke the sign-up flow in production on a Friday afternoon. I stopped the release, told the team immediately, traced the problem from the browser to the API and shipped a fix. We restored the flow in two hours and added a test to prevent the same problem.",
          note: "Incidente de ponta a ponta, comunicação e prevenção.",
        },
        {
          text: "The sign-up form worked on desktop but failed on older phones during a campaign. I reproduced the error, fixed the validation on the frontend and changed the endpoint that returned the wrong field. Sign-ups returned to normal the same day.",
          note: "Erro só em celulares antigos, investigação e correção no mesmo dia.",
        },
        {
          text: "A client needed a report that our system could not produce, and the meeting was in three days. I wrote a small script, connected it to the API and built a simple page for the client. We presented it on time.",
          note: "Pedido fora do sistema, solução simples e apresentação no prazo.",
        },
      ],
      starters: [
        {
          en: "A feature worked in development but … in production.",
          pt: "Uma funcionalidade funcionava em desenvolvimento, mas … em produção.",
        },
        {
          en: "I traced the problem from … to …",
          pt: "Rastreei o problema de … até …",
        },
        {
          en: "I stopped the release, told the team and …",
          pt: "Parei o lançamento, avisei a equipe e …",
        },
        {
          en: "We fixed it in … and added …",
          pt: "Corrigimos em … e adicionamos …",
        },
      ],
    },
    {
      profession: "Cozinheiro",
      examples: [
        {
          text: "Two cooks called in sick before a fully booked dinner service. I reorganized the stations, simplified two dishes and asked the manager for extra help. We served every table and the feedback was positive.",
          note: "Problema de equipe e reorganização da cozinha.",
        },
        {
          text: "A supplier delivered the wrong fish two hours before service. I changed two dishes on the menu, used what we had in the fridge and told the waiters what to say to guests. Nobody complained and we sold everything.",
          note: "Fornecedor errado, mudança de menu e comunicação com o salão.",
        },
        {
          text: "A new cook was struggling during his first busy night and plates were leaving late. I moved him to the cold section, showed him the order again and checked every plate with him. The service finished on time.",
          note: "Cozinheiro novo em noite cheia, reorganização e apoio.",
        },
      ],
      starters: [
        {
          en: "Two cooks called in sick before …",
          pt: "Dois cozinheiros avisaram que estavam doentes antes de …",
        },
        {
          en: "I reorganized the stations and …",
          pt: "Reorganizei as praças e …",
        },
        {
          en: "I simplified the menu because …",
          pt: "Simplifiquei o menu porque …",
        },
        {
          en: "We served every table and …",
          pt: "Atendemos todas as mesas e …",
        },
      ],
    },
    {
      profession: "Analista de mercado financeiro",
      examples: [
        {
          text: "A client questioned a recommendation that later proved to be based on outdated data. I reviewed the model, corrected the numbers and presented a new recommendation with a clear explanation. The client stayed with us.",
          note: "Erro de dados, transparência e confiança do cliente.",
        },
        {
          text: "A company we cover announced bad results on the same morning as our report. I called the analyst, reviewed the numbers again and sent a short update to clients before noon. They appreciated the speed.",
          note: "Resultado ruim, atualização rápida e comunicação com clientes.",
        },
        {
          text: "Our team had to cut a long report to four pages for a board meeting. I chose the main charts, removed the repeated comments and rewrote the summary in simple language. The board approved the proposal.",
          note: "Relatório longo, corte para quatro páginas e aprovação do conselho.",
        },
      ],
      starters: [
        {
          en: "A client questioned a recommendation because …",
          pt: "Um cliente questionou uma recomendação porque …",
        },
        {
          en: "I reviewed the model and …",
          pt: "Revisei o modelo e …",
        },
        {
          en: "The data was outdated, so I …",
          pt: "Os dados estavam desatualizados, então eu …",
        },
        {
          en: "I presented the new numbers and …",
          pt: "Apresentei os novos números e …",
        },
      ],
    },
    {
      profession: "Vendedor",
      examples: [
        {
          text: "A large client threatened to leave after a delivery delay. I listened to their concerns, worked with operations to prioritize the order and offered a clear recovery plan. They renewed the contract.",
          note: "Cliente insatisfeito, solução e retenção.",
        },
        {
          text: "A client signed a contract and then asked for a discount a week later. I reviewed the agreement, offered extra training instead of a lower price and kept the margin. The client accepted and bought again.",
          note: "Pedido de desconto, contraproposta com treinamento e margem mantida.",
        },
        {
          text: "Our biggest client went silent for a month after a bad support experience. I visited their office, listened to the whole story and brought a plan from our support team. They placed a new order in May.",
          note: "Cliente silencioso, visita presencial e novo pedido.",
        },
      ],
      starters: [
        {
          en: "A large client threatened to leave after …",
          pt: "Um grande cliente ameaçou sair depois de …",
        },
        {
          en: "I listened to their concerns and …",
          pt: "Ouvi as preocupações deles e …",
        },
        {
          en: "I worked with operations to …",
          pt: "Trabalhei com a operação para …",
        },
        {
          en: "In the end they …",
          pt: "No fim, eles …",
        },
      ],
    },
    {
      profession: "Enfermeiro",
      examples: [
        {
          text: "A patient’s family was angry about a long wait. I listened without interrupting, explained what was happening and checked on the patient again. The family calmed down and thanked us later.",
          note: "Conflito com a família, escuta e cuidado.",
        },
        {
          text: "Two patients needed urgent medication at the same time and the pharmacy was slow. I checked priorities with the doctor, gave the first dose myself and called the pharmacy again. Both patients were stable within the hour.",
          note: "Dois pacientes urgentes, prioridades com o médico e estabilização.",
        },
        {
          text: "A colleague made a mistake with a patient’s chart and I noticed it during handover. I spoke to her privately, we corrected the record together and informed the doctor. The patient received the right treatment.",
          note: "Erro de colega, conversa privada e correção do prontuário.",
        },
      ],
      starters: [
        {
          en: "A patient’s family was angry about …",
          pt: "A família de um paciente estava irritada por causa de …",
        },
        {
          en: "I listened without interrupting and …",
          pt: "Escutei sem interromper e …",
        },
        {
          en: "I explained what was happening and …",
          pt: "Expliquei o que estava acontecendo e …",
        },
        {
          en: "Later they thanked us because …",
          pt: "Depois eles nos agradeceram porque …",
        },
      ],
    },
  ],
  expressions: [
    { en: "deployment", pt: "implantação/publicação de software" },
    { en: "reorganize the stations", pt: "reorganizar as praças da cozinha" },
    { en: "outdated data", pt: "dados desatualizados" },
    { en: "renew the contract", pt: "renovar o contrato" },
  ],
  tip: "Use o método STAR: Situation (situação), Task (tarefa), Action (ação) e Result (resultado).",
};
