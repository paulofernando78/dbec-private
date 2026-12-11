import type { JobInterviewQuestion } from "../types";

export const greatestWeakness: JobInterviewQuestion = {
  id: "greatest-weakness",
  question: "What is your greatest weakness?",
  translation: "Qual é o seu maior ponto fraco?",
  focus:
    "A empresa quer ver autoconhecimento e ação concreta para melhorar — não uma qualidade disfarçada de defeito.",
  areas: [
    {
      profession: "Desenvolvedor de software",
      subtitle: "Frontend",
      examples: [
        {
          text: "I used to spend too long adjusting small visual details before showing my work to the team. Now I share prototypes earlier and ask the designer for feedback, which saves time for everyone.",
          note: "Perfeccionismo visual e ação prática: protótipos e feedback mais cedo.",
        },
        {
          text: "I found it hard to say no when product managers asked for small changes during a sprint. I’ve started writing every request in a list and discussing priorities with the team. Last month we finished the sprint on time.",
          note: "Dificuldade de dizer não e método para negociar prioridades.",
        },
        {
          text: "I used to be nervous about presenting my work in team meetings. I started with short five-minute demos and now I show the whole feature. My manager says my explanations are clear, and I feel much more confident.",
          note: "Nervosismo ao apresentar e evolução com demonstrações curtas.",
        },
      ],
      starters: [
        {
          en: "I used to …",
          pt: "Eu costumava …",
        },
        {
          en: "What I’m working on is …",
          pt: "No que eu estou trabalhando é …",
        },
        {
          en: "Now I …",
          pt: "Agora eu …",
        },
        {
          en: "It’s still hard when …",
          pt: "Ainda é difícil quando …",
        },
      ],
    },
    {
      profession: "Desenvolvedor de software",
      subtitle: "Backend",
      examples: [
        {
          text: "I used to focus only on making the code work and would postpone documentation. I’ve started writing short notes and diagrams with each feature, so the team can understand and maintain my work.",
          note: "Documentação técnica e evolução para o trabalho em equipe.",
        },
        {
          text: "I used to spend hours alone when I was stuck on a bug. Now I ask for help after thirty minutes and write down what I tried. That habit saved my team two days last month and I learned faster.",
          note: "Dificuldade de pedir ajuda e limite de tempo definido.",
        },
        {
          text: "I didn’t use to write tests for small changes, because I thought they slowed me down. After a bug reached production, I started writing one test for every fix. We now catch most problems before the release.",
          note: "Resistência a testes e mudança depois de um problema real.",
        },
      ],
      starters: [
        {
          en: "I used to focus only on …",
          pt: "Eu costumava focar só em …",
        },
        {
          en: "I’ve started …",
          pt: "Eu comecei a …",
        },
        {
          en: "That changed when …",
          pt: "Isso mudou quando …",
        },
        {
          en: "The result is that …",
          pt: "O resultado é que …",
        },
      ],
    },
    {
      profession: "Desenvolvedor de software",
      subtitle: "Fullstack",
      examples: [
        {
          text: "I used to try to do every part of a feature by myself instead of asking for help. I’ve learned to split the work with other developers, and now deliveries are faster and safer.",
          note: "Dificuldade de delegar e evolução para a colaboração.",
        },
        {
          text: "I used to jump between frontend and backend tasks all day and finish nothing. Now I block two hours for one side of the stack and turn off notifications. My deliveries are more predictable and my code has fewer mistakes.",
          note: "Troca constante de contexto e blocos de foco definidos.",
        },
        {
          text: "I was too optimistic with deadlines. I said yes to every date without checking the work. Now I break the task into small steps and add extra time, and my last three features were delivered on schedule.",
          note: "Estimativas otimistas e método para calcular prazos.",
        },
      ],
      starters: [
        {
          en: "I used to try to … by myself",
          pt: "Eu costumava tentar … sozinho",
        },
        {
          en: "I’ve learned to …",
          pt: "Eu aprendi a …",
        },
        {
          en: "Now I … before …",
          pt: "Agora eu … antes de …",
        },
        {
          en: "It still happens when …",
          pt: "Ainda acontece quando …",
        },
      ],
    },
    {
      profession: "Cozinheiro",
      examples: [
        {
          text: "I used to find it hard to give directions during service because I didn’t want to sound bossy. I’ve learned to use clear, short instructions, and the kitchen runs more smoothly now.",
          note: "Dificuldade de dar ordens e evolução para uma comunicação clara.",
        },
        {
          text: "I used to add salt without tasting, because service was fast. A chef showed me how that ruined a sauce, and now I taste every batch before it leaves my section. Our complaints about seasoning have almost disappeared.",
          note: "Falta de atenção ao tempero e correção com um hábito simples.",
        },
        {
          text: "I used to do every task myself instead of teaching the younger cooks. I’ve learned to explain the steps and watch them try, and now my section works well even when I’m not there.",
          note: "Dificuldade de ensinar e evolução para a autonomia da equipe.",
        },
      ],
      starters: [
        {
          en: "I used to find it hard to …",
          pt: "Eu tinha dificuldade para …",
        },
        {
          en: "I’ve learned to …",
          pt: "Eu aprendi a …",
        },
        {
          en: "Now the kitchen …",
          pt: "Agora a cozinha …",
        },
        {
          en: "I’m still working on …",
          pt: "Ainda estou trabalhando em …",
        },
      ],
    },
    {
      profession: "Analista de mercado financeiro",
      examples: [
        {
          text: "I sometimes spend too long analyzing the data and take longer to write the final recommendation. I now set a deadline for the analysis and write a short summary first.",
          note: "Excesso de análise e método para decidir e comunicar.",
        },
        {
          text: "I used to write very long reports with too many tables. A manager told me that clients stopped reading after page two. Now I put the conclusion first and add one clear chart, and clients reply faster.",
          note: "Relatórios longos e mudança para conclusão primeiro.",
        },
        {
          text: "I used to trust my own models without asking for a second opinion. After a colleague found an error, I started asking someone to review my numbers before I send them. It takes one hour and saves many problems.",
          note: "Excesso de confiança nos modelos e revisão por um colega.",
        },
      ],
      starters: [
        {
          en: "I sometimes spend too long …",
          pt: "Às vezes eu passo tempo demais …",
        },
        {
          en: "I used to …",
          pt: "Eu costumava …",
        },
        {
          en: "Now I set a …",
          pt: "Agora eu defino um …",
        },
        {
          en: "I’m getting better at …",
          pt: "Estou melhorando em …",
        },
      ],
    },
    {
      profession: "Vendedor",
      examples: [
        {
          text: "I used to talk too much during meetings and listen too little. I’ve started writing down the client’s main concerns before presenting a solution, and my conversations are much better now.",
          note: "Falar demais e evolução para a escuta ativa.",
        },
        {
          text: "I used to push for a signature too early. I learned to ask about the client’s budget and timing first, and to accept a later date. My deals take longer now, but fewer clients cancel.",
          note: "Pressa para fechar e negociação com mais paciência.",
        },
        {
          text: "I used to spend too much time on long emails. Now I write three short lines with one clear question, and my reply rate is much higher. Clients say it is easier to answer.",
          note: "E-mails longos e mudança para mensagens curtas e diretas.",
        },
      ],
      starters: [
        {
          en: "I used to …",
          pt: "Eu costumava …",
        },
        {
          en: "I’ve started …",
          pt: "Eu comecei a …",
        },
        {
          en: "My manager helped me …",
          pt: "Meu gerente me ajudou a …",
        },
        {
          en: "Now I always …",
          pt: "Agora eu sempre …",
        },
      ],
    },
    {
      profession: "Enfermeiro",
      examples: [
        {
          text: "I used to find it hard to ask for help when the ward was busy. I’ve learned to communicate earlier with the team, and now we share tasks before everyone gets exhausted.",
          note: "Dificuldade de pedir ajuda e evolução para o trabalho em equipe.",
        },
        {
          text: "I used to do everything alone, even small tasks, because I thought it was faster. I’ve learned to ask the nursing assistants for help, and now we finish the round twenty minutes earlier.",
          note: "Dificuldade de delegar e ganho de tempo no plantão.",
        },
        {
          text: "I used to skip my break when the ward was busy. After I made a mistake because I was tired, I started planning breaks with the team. I’m more focused now and patients notice the difference.",
          note: "Pular o intervalo e a mudança para planejar o descanso.",
        },
      ],
      starters: [
        {
          en: "I used to find it hard to …",
          pt: "Eu tinha dificuldade para …",
        },
        {
          en: "I’ve learned to …",
          pt: "Eu aprendi a …",
        },
        {
          en: "Now I … before …",
          pt: "Agora eu … antes de …",
        },
        {
          en: "I still need to improve …",
          pt: "Ainda preciso melhorar …",
        },
      ],
    },
  ],
  expressions: [
    { en: "ask for feedback", pt: "pedir feedback" },
    { en: "clear instructions", pt: "instruções claras" },
    { en: "set a deadline", pt: "definir um prazo" },
    { en: "ask for help", pt: "pedir ajuda" },
  ],
  tip: "Evite “I’m a perfectionist” sem explicar. Prefira uma fraqueza verdadeira e mostre o que você está fazendo para superá-la.",
};
