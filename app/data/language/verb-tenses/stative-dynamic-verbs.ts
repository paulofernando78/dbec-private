import type { GrammarExercise } from "../grammar/exercises/types";
import type { GrammarTopic } from "../grammar/types";

export const stativeDynamicVerbs = {
  id: "stative-dynamic-verbs",
  title: "Stative and Dynamic Verbs",
  description:
    "Entenda a diferença entre verbos de estado e verbos de ação e saiba quando usar o simple present ou o present progressive.",
  introduction:
    "Os verbos em inglês se dividem em dois grupos principais: os dynamic verbs, que descrevem ações e acontecimentos, e os stative verbs, que descrevem estados, sentimentos, opiniões e posses. Essa diferença explica por que dizemos I know the answer, e não I am knowing the answer.",
  usages: [
    {
      title: "Dynamic verbs: ações e processos",
      meaning:
        "Descrevem algo que alguém faz ou algo que acontece. Podem ser usados no progressive quando a ação está em andamento.",
      pattern: "sujeito + verbo de ação · sujeito + am/is/are + verbo-ing",
      examples: [
        { english: "She is running in the park.", portuguese: "Ela está correndo no parque." },
        { english: "They are building a new school.", portuguese: "Eles estão construindo uma escola nova." },
        { english: "I write emails every morning.", portuguese: "Eu escrevo e-mails todas as manhãs." },
      ],
    },
    {
      title: "Stative verbs: estados, sentimentos e pensamentos",
      meaning:
        "Descrevem uma situação que existe, um sentimento, uma opinião ou uma posse. Normalmente não são usados no progressive.",
      pattern: "sujeito + verbo de estado (sem -ing)",
      examples: [
        { english: "I know the answer.", portuguese: "Eu sei a resposta." },
        { english: "She wants a new phone.", portuguese: "Ela quer um celular novo." },
        { english: "This book belongs to my brother.", portuguese: "Este livro pertence ao meu irmão." },
      ],
    },
    {
      title: "Grupos de stative verbs",
      meaning:
        "Os stative verbs mais comuns aparecem em quatro grupos: pensamento, sentimentos, posse e percepção.",
      examples: [],
      groups: [
        {
          title: "Pensamento e conhecimento",
          pattern: "know · think (= acreditar) · understand · believe · remember · forget · mean",
          examples: [
            { english: "I understand the question.", portuguese: "Eu entendo a pergunta." },
            { english: "Do you remember her name?", portuguese: "Você se lembra do nome dela?" },
          ],
        },
        {
          title: "Sentimentos e preferências",
          pattern: "like · love · hate · want · prefer · need",
          examples: [
            { english: "We need more time.", portuguese: "Precisamos de mais tempo." },
            { english: "He prefers tea to coffee.", portuguese: "Ele prefere chá a café." },
          ],
        },
        {
          title: "Posse e relação",
          pattern: "have (= possuir) · own · belong · contain · cost",
          examples: [
            { english: "They own a small restaurant.", portuguese: "Eles são donos de um restaurante pequeno." },
            { english: "This box contains old photos.", portuguese: "Esta caixa contém fotos antigas." },
          ],
        },
        {
          title: "Percepção e aparência",
          pattern: "see · hear · smell · taste (= ter gosto) · seem · look (= parecer)",
          examples: [
            { english: "I see the mountains from my window.", portuguese: "Eu vejo as montanhas da minha janela." },
            { english: "You look tired today.", portuguese: "Você parece cansado hoje." },
          ],
        },
      ],
    },
    {
      title: "Verbos que podem ser os dois",
      meaning:
        "Alguns verbos mudam de significado: como dynamic verbs, descrevem uma ação; como stative verbs, descrevem um estado.",
      pattern: "stative: estado · dynamic: ação",
      examples: [],
      groups: [
        {
          title: "think",
          pattern: "think (= achar) · be thinking (= estar pensando)",
          examples: [
            { english: "I think it’s a good idea.", portuguese: "Eu acho que é uma boa ideia." },
            { english: "I’m thinking about the problem.", portuguese: "Estou pensando no problema." },
          ],
        },
        {
          title: "have",
          pattern: "have (= possuir) · be having (= estar fazendo)",
          examples: [
            { english: "She has a car.", portuguese: "Ela tem um carro." },
            { english: "She’s having lunch with her sister.", portuguese: "Ela está almoçando com a irmã." },
          ],
        },
        {
          title: "see",
          pattern: "see (= ver) · be seeing (= consultar ou encontrar)",
          examples: [
            { english: "I see the river from here.", portuguese: "Eu vejo o rio daqui." },
            { english: "I’m seeing the doctor tomorrow.", portuguese: "Vou ao médico amanhã." },
          ],
        },
        {
          title: "taste",
          pattern: "taste (= ter gosto) · be tasting (= provar)",
          examples: [
            { english: "This soup tastes delicious.", portuguese: "Esta sopa está deliciosa." },
            { english: "The chef is tasting the soup.", portuguese: "O chef está provando a sopa." },
          ],
        },
      ],
    },
    {
      title: "Simple present ou present progressive?",
      meaning:
        "Com stative verbs, use o simple present para fatos e estados. Com dynamic verbs, use o present progressive para ações em andamento e o simple present para hábitos.",
      pattern: "stative → simple present · dynamic → present progressive / simple present",
      examples: [
        { english: "I know the answer now.", portuguese: "Eu sei a resposta agora." },
        { english: "I’m studying for the test right now.", portuguese: "Estou estudando para a prova agora mesmo." },
        { english: "She usually studies in the morning.", portuguese: "Ela costuma estudar de manhã." },
      ],
    },
  ],
  warnings: [
    {
      title: "Não use stative verbs no progressive",
      explanation:
        "Verbos de estado como know, want, belong e understand não costumam aparecer na forma progressiva.",
      examples: [
        {
          incorrect: "I am knowing the answer.",
          english: "I know the answer.",
          portuguese: "Eu sei a resposta.",
        },
        {
          incorrect: "She is wanting a coffee.",
          english: "She wants a coffee.",
          portuguese: "Ela quer um café.",
        },
        {
          incorrect: "This bag is belonging to me.",
          english: "This bag belongs to me.",
          portuguese: "Esta bolsa pertence a mim.",
        },
      ],
    },
  ],
  quickRule:
    "Dynamic verbs descrevem ações e podem ir para o progressive (I’m working). Stative verbs descrevem estados e ficam no simple present (I know the answer).",
} as const satisfies GrammarTopic;

export const stativeDynamicVerbsExercises = [
  {
    id: "stative-dynamic-verbs-identify",
    title: "1. Stative ou dynamic?",
    type: "radio",
    instruction: "Escolha a alternativa correta para cada frase.",
    questions: [
      {
        question: "Which sentence is correct?",
        options: [
          { option: "I am knowing the answer." },
          { option: "I know the answer.", isCorrect: true },
          { option: "I knowing the answer." },
        ],
      },
      {
        question: "Which sentence is correct with a dynamic verb in progress?",
        options: [
          { option: "They are playing football right now.", isCorrect: true },
          { option: "They play football right now." },
          { option: "They is playing football right now." },
        ],
      },
      {
        question: "Which sentence uses a stative verb correctly?",
        options: [
          { option: "She is wanting a new phone." },
          { option: "She wants a new phone.", isCorrect: true },
          { option: "She wanting a new phone." },
        ],
      },
      {
        question: "What does “I’m thinking about the problem” mean?",
        options: [
          { option: "Eu acho que o problema é fácil." },
          { option: "Estou pensando no problema.", isCorrect: true },
          { option: "Eu tenho um problema." },
        ],
      },
      {
        question: "Which sentence describes a state, not an action?",
        options: [
          { option: "He is reading a book." },
          { option: "This book belongs to my brother.", isCorrect: true },
          { option: "He writes emails every morning." },
        ],
      },
    ],
  },
  {
    id: "stative-dynamic-verbs-form",
    title: "2. Complete as frases",
    type: "fill",
    instruction: "Use a forma correta do verbo: simple present ou present progressive.",
    showWordBank: false,
    blocks: [
      { block: [{ text: "I " }, { blank: ["understand", "'m understanding"] }, { text: " the question now. (understand)" }] },
      { block: [{ text: "Look! The children " }, { blank: ["are playing", "'re playing"] }, { text: " in the garden. (play)" }] },
      { block: [{ text: "She " }, { blank: ["wants"] }, { text: " a new phone for her birthday. (want)" }] },
      { block: [{ text: "My brother " }, { blank: ["owns"] }, { text: " a small restaurant. (own)" }] },
      { block: [{ text: "Be quiet! I " }, { blank: ["am studying", "'m studying"] }, { text: " for the exam. (study)" }] },
    ],
  },
  {
    id: "stative-dynamic-verbs-errors",
    title: "3. Correção de erros",
    type: "error-correction",
    items: [
      {
        sentence: "I am needing your help right now.",
        answer: "I need your help right now.",
        explanation: "Need é um stative verb e normalmente não é usado no progressive.",
      },
      {
        sentence: "She is belonging to our tennis club.",
        answer: "She belongs to our tennis club.",
        explanation: "Belong descreve uma relação ou posse e fica no simple present.",
      },
      {
        sentence: "This cake is tasting very sweet.",
        answer: "This cake tastes very sweet.",
        explanation: "Aqui taste descreve o gosto do bolo (estado), não a ação de provar.",
      },
      {
        sentence: "They are knowing each other since primary school.",
        answer: "They know each other since primary school.",
        explanation: "Know é um stative verb e não costuma ser usado no progressive.",
      },
    ],
  },
  {
    id: "stative-dynamic-verbs-transform",
    title: "4. Transformação de frases",
    type: "sentence-transformation",
    instruction: "Reescreva a frase conforme a orientação, sem alterar o significado principal.",
    items: [
      {
        sentence: "I think this film is boring.",
        cue: "Transforme em uma descrição de uma ação em andamento, usando o verbo think.",
        answer: "I am thinking about the film.",
        explanation: "Neste caso, be thinking descreve a ação de pensar, então aceita o progressive.",
      },
      {
        sentence: "She has a beautiful house.",
        cue: "Passe para a forma negativa.",
        answer: ["She does not have a beautiful house.", "She doesn't have a beautiful house."],
        explanation: "Have, no sentido de possuir, é stative e usa o auxiliar do no simple present.",
      },
      {
        sentence: "The chef tastes the soup.",
        cue: "Destaque que a ação está acontecendo agora.",
        answer: "The chef is tasting the soup.",
      },
      {
        sentence: "She wants a new phone.",
        cue: "Transforme em pergunta.",
        answer: "Does she want a new phone?",
        explanation: "Want é um stative verb e forma a pergunta com does no simple present.",
      },
    ],
  },
] as const satisfies readonly GrammarExercise[];
