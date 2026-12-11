export type PhrasalVerbExample = {
  english: string;
  portuguese: string;
};

export type PhrasalVerbEntry = {
  /** O verbo com a partícula, em inglês. */
  verb: string;
  /** Tradução curta, em português. */
  meaning: string;
  /** Explicação de quando e como usar. */
  explanation: string;
  /** Modelo de uso, quando a posição do objeto importa. */
  pattern?: string;
  examples: readonly PhrasalVerbExample[];
  note?: string;
};

export type PhrasalVerbGroup = {
  slug: string;
  title: string;
  description: string;
  verbs: readonly PhrasalVerbEntry[];
};

export const phrasalVerbRules = [
  {
    title: "Verbos inseparáveis",
    explanation:
      "O objeto vem sempre depois da partícula. Não separe o verbo do objeto.",
    examples: [
      "I’m looking after the children.",
      "I’m looking the children after. (errado)",
    ],
  },
  {
    title: "Verbos separáveis",
    explanation:
      "O objeto pode vir antes ou depois da partícula. Se for um pronome (it, them, me, him, her), ele precisa ficar no meio.",
    examples: [
      "Turn off the TV. · Turn the TV off. · Turn it off.",
      "Turn off it. (errado)",
    ],
  },
  {
    title: "Verbos de três partes",
    explanation:
      "Quando o verbo tem duas partículas, tudo fica junto e o objeto vem no final.",
    examples: [
      "I’m looking forward to the trip.",
      "She gets along with her brother.",
    ],
  },
] as const;

export const phrasalVerbGroups: readonly PhrasalVerbGroup[] = [
  {
    slug: "rotina-e-casa",
    title: "Rotina e casa",
    description: "Os phrasal verbs que aparecem todos os dias em casa.",
    verbs: [
      {
        verb: "get up",
        meaning: "levantar-se, sair da cama",
        explanation:
          "Use get up para a ação de sair da cama pela manhã. Não confunda com wake up, que é apenas acordar.",
        examples: [
          { english: "I get up at six every day.", portuguese: "Eu me levanto às seis todos os dias." },
          { english: "She got up late this morning.", portuguese: "Ela se levantou tarde hoje de manhã." },
        ],
      },
      {
        verb: "wake up",
        meaning: "acordar, despertar",
        explanation:
          "Wake up é acordar ou fazer alguém acordar. Pode ser separável: wake me up.",
        pattern: "wake up · wake someone up · wake me up",
        examples: [
          { english: "I wake up before my alarm.", portuguese: "Eu acordo antes do meu despertador." },
          { english: "Can you wake me up at seven?", portuguese: "Você pode me acordar às sete?" },
        ],
      },
      {
        verb: "turn on",
        meaning: "ligar (aparelho, luz)",
        explanation:
          "Use turn on para ligar aparelhos, luzes e torneiras. É separável: o pronome vai no meio.",
        pattern: "turn on the light · turn the light on · turn it on",
        examples: [
          { english: "Can you turn on the light?", portuguese: "Você pode acender a luz?" },
          { english: "I turned it on before we left.", portuguese: "Eu liguei antes de sairmos." },
        ],
      },
      {
        verb: "turn off",
        meaning: "desligar, apagar",
        explanation:
          "O oposto de turn on. Também é separável e o pronome fica no meio.",
        pattern: "turn off the TV · turn the TV off · turn it off",
        examples: [
          { english: "Please turn off the TV.", portuguese: "Por favor, desligue a TV." },
          { english: "He turned it off and went to bed.", portuguese: "Ele desligou e foi dormir." },
        ],
      },
      {
        verb: "put on",
        meaning: "vestir, colocar (roupa)",
        explanation:
          "Use put on para colocar roupa, sapatos ou acessórios. É separável.",
        pattern: "put on your coat · put your coat on · put it on",
        examples: [
          { english: "Put on your coat. It’s cold outside.", portuguese: "Coloque o casaco. Está frio lá fora." },
          { english: "She put on her glasses to read.", portuguese: "Ela colocou os óculos para ler." },
        ],
      },
      {
        verb: "take off",
        meaning: "tirar (roupa, sapatos)",
        explanation:
          "O oposto de put on. Também significa “decolar”, quando o assunto é avião.",
        pattern: "take off your shoes · take your shoes off · take them off",
        examples: [
          { english: "Please take off your shoes at the door.", portuguese: "Por favor, tire os sapatos na porta." },
          { english: "The plane took off on time.", portuguese: "O avião decolou na hora." },
        ],
      },
      {
        verb: "throw away",
        meaning: "jogar fora, descartar",
        explanation:
          "Use throw away para coisas que você descarta. É separável: throw it away.",
        examples: [
          { english: "Don’t throw away those papers.", portuguese: "Não jogue fora esses papéis." },
          { english: "I threw them away last night.", portuguese: "Eu os joguei fora ontem à noite." },
        ],
      },
      {
        verb: "pick up",
        meaning: "pegar, buscar (alguém ou algo)",
        explanation:
          "Pick up é buscar alguém com o carro, pegar um objeto do chão ou recolher algo. É separável.",
        pattern: "pick up the kids · pick the kids up · pick them up",
        examples: [
          { english: "I’ll pick you up at eight.", portuguese: "Eu te busco às oito." },
          { english: "She picked up the phone.", portuguese: "Ela atendeu o telefone." },
        ],
      },
      {
        verb: "look for",
        meaning: "procurar",
        explanation:
          "Look for é procurar algo ou alguém. É inseparável: o objeto vem depois de for.",
        pattern: "look for your keys · look for them",
        examples: [
          { english: "I’m looking for my keys.", portuguese: "Estou procurando minhas chaves." },
          { english: "We looked for a hotel near the beach.", portuguese: "Procuramos um hotel perto da praia." },
        ],
      },
      {
        verb: "find out",
        meaning: "descobrir, ficar sabendo",
        explanation:
          "Use find out quando você descobre uma informação. É inseparável.",
        examples: [
          { english: "I found out the truth yesterday.", portuguese: "Eu descobri a verdade ontem." },
          { english: "Let’s find out what happened.", portuguese: "Vamos descobrir o que aconteceu." },
        ],
      },
      {
        verb: "run out of",
        meaning: "ficar sem",
        explanation:
          "Run out of é ficar sem algo porque acabou. Tem duas partículas e não se separa.",
        pattern: "run out of milk · run out of time",
        examples: [
          { english: "We ran out of milk this morning.", portuguese: "Ficamos sem leite hoje de manhã." },
          { english: "I’m running out of time.", portuguese: "Estou ficando sem tempo." },
        ],
      },
    ],
  },
  {
    slug: "trabalho-e-estudos",
    title: "Trabalho e estudos",
    description: "Verbos comuns em reuniões, tarefas, provas e cursos.",
    verbs: [
      {
        verb: "hand in",
        meaning: "entregar (trabalho, documento)",
        explanation:
          "Use hand in para entregar um trabalho ou documento a alguém. É separável.",
        pattern: "hand in your essay · hand your essay in · hand it in",
        examples: [
          { english: "I handed in my report on Friday.", portuguese: "Entreguei meu relatório na sexta." },
          { english: "Please hand it in before noon.", portuguese: "Por favor, entregue antes do meio-dia." },
        ],
      },
      {
        verb: "fill in",
        meaning: "preencher (formulário)",
        explanation:
          "Fill in é preencher um formulário ou espaço em branco. Nos Estados Unidos, também se usa fill out. É separável.",
        pattern: "fill in the form · fill the form in · fill it in",
        examples: [
          { english: "Please fill in this form.", portuguese: "Por favor, preencha este formulário." },
          { english: "I filled it in online.", portuguese: "Eu preenchi online." },
        ],
      },
      {
        verb: "figure out",
        meaning: "entender, resolver",
        explanation:
          "Use figure out quando você descobre a solução de um problema ou entende algo difícil. É separável.",
        examples: [
          { english: "I can’t figure out this exercise.", portuguese: "Não consigo entender este exercício." },
          { english: "We figured it out together.", portuguese: "Nós resolvemos juntos." },
        ],
      },
      {
        verb: "point out",
        meaning: "apontar, chamar a atenção para algo",
        explanation:
          "Point out é mostrar ou mencionar algo importante. É separável.",
        examples: [
          { english: "She pointed out a mistake in the text.", portuguese: "Ela apontou um erro no texto." },
          { english: "Thanks for pointing that out.", portuguese: "Obrigado por apontar isso." },
        ],
      },
      {
        verb: "set up",
        meaning: "montar, configurar",
        explanation:
          "Use set up para montar equipamentos, criar uma empresa ou organizar uma reunião. É separável.",
        examples: [
          { english: "Can you set up the projector?", portuguese: "Você pode montar o projetor?" },
          { english: "We set up a meeting for Monday.", portuguese: "Marcamos uma reunião para segunda." },
        ],
      },
      {
        verb: "look up",
        meaning: "consultar, pesquisar",
        explanation:
          "Look up é procurar uma palavra, informação ou endereço em um dicionário, site ou lista. É separável.",
        pattern: "look up a word · look a word up · look it up",
        examples: [
          { english: "Look up the word in the dictionary.", portuguese: "Consulte a palavra no dicionário." },
          { english: "I looked it up online.", portuguese: "Eu pesquisei online." },
        ],
      },
      {
        verb: "go over",
        meaning: "revisar, examinar",
        explanation:
          "Use go over para ler ou examinar algo com cuidado antes de entregar ou decidir.",
        examples: [
          { english: "Let’s go over the plan one more time.", portuguese: "Vamos revisar o plano mais uma vez." },
          { english: "She went over the numbers with me.", portuguese: "Ela revisou os números comigo." },
        ],
      },
      {
        verb: "carry on",
        meaning: "continuar",
        explanation:
          "Carry on é continuar uma atividade depois de uma pausa ou interrupção. É inseparável.",
        examples: [
          { english: "Please carry on with your work.", portuguese: "Por favor, continue com seu trabalho." },
          { english: "We carried on talking after lunch.", portuguese: "Continuamos conversando depois do almoço." },
        ],
      },
      {
        verb: "give up",
        meaning: "desistir, parar de tentar",
        explanation:
          "Give up é desistir de algo ou parar um hábito. Com pronome, ele fica no meio: give it up.",
        examples: [
          { english: "Don’t give up. You’re almost there.", portuguese: "Não desista. Você está quase lá." },
          { english: "He gave up smoking last year.", portuguese: "Ele parou de fumar no ano passado." },
        ],
      },
    ],
  },
  {
    slug: "pessoas-e-relacionamentos",
    title: "Pessoas e relacionamentos",
    description: "Verbos para falar de amizade, família e vida social.",
    verbs: [
      {
        verb: "look after",
        meaning: "cuidar de",
        explanation:
          "Look after é cuidar de uma pessoa, animal ou lugar. É inseparável.",
        pattern: "look after the baby · look after her",
        examples: [
          { english: "She looks after her younger brother.", portuguese: "Ela cuida do irmão mais novo." },
          { english: "Can you look after my dog this weekend?", portuguese: "Você pode cuidar do meu cachorro neste fim de semana?" },
        ],
      },
      {
        verb: "look forward to",
        meaning: "aguardar com expectativa",
        explanation:
          "Use look forward to quando você está animado esperando algo. Depois de to, o verbo fica em -ing.",
        pattern: "look forward to + noun / verb-ing",
        examples: [
          { english: "I’m looking forward to the trip.", portuguese: "Estou ansioso pela viagem." },
          { english: "We look forward to seeing you.", portuguese: "Estamos ansiosos para ver você." },
        ],
        note: "Não diga “look forward to see you”. Use seeing.",
      },
      {
        verb: "get along with",
        meaning: "dar-se bem com",
        explanation:
          "Get along with é ter um bom relacionamento com alguém. Tem duas partículas e o objeto vem no final.",
        pattern: "get along with someone",
        examples: [
          { english: "I get along with my colleagues.", portuguese: "Eu me dou bem com meus colegas." },
          { english: "They don’t get along with each other.", portuguese: "Eles não se dão bem um com o outro." },
        ],
      },
      {
        verb: "hang out",
        meaning: "passar tempo com amigos, sair",
        explanation:
          "Hang out é passar um tempo relaxando com outras pessoas, sem um plano formal.",
        pattern: "hang out with someone",
        examples: [
          { english: "We hung out at the park all afternoon.", portuguese: "Passamos a tarde no parque." },
          { english: "Do you want to hang out on Saturday?", portuguese: "Você quer sair no sábado?" },
        ],
      },
      {
        verb: "break up",
        meaning: "terminar um relacionamento",
        explanation:
          "Break up é terminar um namoro. Para dizer com quem, use break up with.",
        pattern: "break up with someone",
        examples: [
          { english: "They broke up last month.", portuguese: "Eles terminaram no mês passado." },
          { english: "She broke up with her boyfriend.", portuguese: "Ela terminou com o namorado." },
        ],
      },
      {
        verb: "make up",
        meaning: "reconciliar-se; inventar",
        explanation:
          "Make up pode ser fazer as pazes depois de uma briga ou inventar uma história ou desculpa. O contexto mostra qual sentido é usado.",
        examples: [
          { english: "They argued, but they made up the next day.", portuguese: "Eles brigaram, mas fizeram as pazes no dia seguinte." },
          { english: "He made up an excuse for being late.", portuguese: "Ele inventou uma desculpa por estar atrasado." },
        ],
      },
      {
        verb: "cheer up",
        meaning: "animar-se, animar alguém",
        explanation:
          "Cheer up é ficar mais feliz ou deixar alguém mais feliz. Com pronome, ele fica no meio: cheer him up.",
        examples: [
          { english: "Cheer up! Things will get better.", portuguese: "Anime-se! As coisas vão melhorar." },
          { english: "I bought her flowers to cheer her up.", portuguese: "Comprei flores para animá-la." },
        ],
      },
    ],
  },
  {
    slug: "viagem-e-movimento",
    title: "Viagem e movimento",
    description: "Verbos para transporte, hotéis e saídas.",
    verbs: [
      {
        verb: "get on",
        meaning: "entrar, embarcar (ônibus, trem, avião)",
        explanation:
          "Use get on para entrar em transportes maiores, como ônibus, trem e avião. Para carros e táxis, use get in.",
        pattern: "get on the bus · get on it",
        examples: [
          { english: "We got on the train at nine.", portuguese: "Entramos no trem às nove." },
          { english: "Hurry up and get on!", portuguese: "Depressa, entre!" },
        ],
      },
      {
        verb: "get off",
        meaning: "descer, sair (de um transporte)",
        explanation:
          "Get off é o oposto de get on: descer de um ônibus, trem ou avião.",
        examples: [
          { english: "Get off at the next stop.", portuguese: "Desça na próxima parada." },
          { english: "We got off the plane and looked for our bags.", portuguese: "Descemos do avião e procuramos nossas malas." },
        ],
      },
      {
        verb: "check in",
        meaning: "fazer check-in",
        explanation:
          "Use check in em hotéis e aeroportos para confirmar a chegada ou o embarque.",
        examples: [
          { english: "We checked in at the hotel at three.", portuguese: "Fizemos check-in no hotel às três." },
          { english: "You can check in online.", portuguese: "Você pode fazer check-in online." },
        ],
      },
      {
        verb: "check out",
        meaning: "fazer check-out; conferir algo",
        explanation:
          "No hotel, check out é sair e pagar a conta. Em outro contexto, pode ser conferir ou dar uma olhada em algo.",
        examples: [
          { english: "We have to check out before noon.", portuguese: "Temos que fazer check-out antes do meio-dia." },
          { english: "Check out this photo!", portuguese: "Dá uma olhada nesta foto!" },
        ],
      },
      {
        verb: "set off",
        meaning: "partir, iniciar uma viagem",
        explanation:
          "Set off é começar uma viagem ou caminhada.",
        examples: [
          { english: "We set off early to avoid traffic.", portuguese: "Partimos cedo para evitar o trânsito." },
          { english: "They set off for the mountains at dawn.", portuguese: "Eles partiram para as montanhas ao amanhecer." },
        ],
      },
      {
        verb: "come back",
        meaning: "voltar",
        explanation:
          "Come back é voltar para onde você está ou para um lugar conhecido.",
        examples: [
          { english: "Come back soon!", portuguese: "Volte logo!" },
          { english: "She came back from Portugal last week.", portuguese: "Ela voltou de Portugal na semana passada." },
        ],
      },
      {
        verb: "show up",
        meaning: "aparecer, chegar",
        explanation:
          "Show up é chegar ou aparecer em um lugar, às vezes sem avisar.",
        examples: [
          { english: "He showed up an hour late.", portuguese: "Ele apareceu uma hora atrasado." },
          { english: "Nobody showed up for the meeting.", portuguese: "Ninguém apareceu para a reunião." },
        ],
      },
      {
        verb: "go out",
        meaning: "sair (socialmente); apagar (luz)",
        explanation:
          "Go out é sair de casa para se divertir. Com luzes ou velas, significa apagar.",
        examples: [
          { english: "We went out for dinner last night.", portuguese: "Saímos para jantar ontem à noite." },
          { english: "The lights went out during the storm.", portuguese: "As luzes apagaram durante a tempestade." },
        ],
      },
    ],
  },
  {
    slug: "tempo-e-planos",
    title: "Tempo e planos",
    description: "Verbos para adiar, cancelar e começar coisas novas.",
    verbs: [
      {
        verb: "put off",
        meaning: "adiar",
        explanation:
          "Put off é deixar algo para depois. É separável: put it off.",
        pattern: "put off the meeting · put the meeting off · put it off",
        examples: [
          { english: "We had to put off the meeting until Friday.", portuguese: "Tivemos que adiar a reunião para sexta." },
          { english: "Stop putting it off and call him.", portuguese: "Pare de adiar e ligue para ele." },
        ],
      },
      {
        verb: "call off",
        meaning: "cancelar",
        explanation:
          "Call off é cancelar um evento ou plano. É separável.",
        examples: [
          { english: "They called off the game because of the rain.", portuguese: "Eles cancelaram o jogo por causa da chuva." },
          { english: "We called it off at the last minute.", portuguese: "Cancelamos em cima da hora." },
        ],
      },
      {
        verb: "take up",
        meaning: "começar (um hobby, uma atividade)",
        explanation:
          "Take up é começar a fazer uma atividade nova. Também pode significar ocupar espaço ou tempo.",
        examples: [
          { english: "I took up running last year.", portuguese: "Comecei a correr no ano passado." },
          { english: "This table takes up too much space.", portuguese: "Esta mesa ocupa espaço demais." },
        ],
      },
    ],
  },
];
