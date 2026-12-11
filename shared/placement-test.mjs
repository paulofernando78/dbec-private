// Placement test da home. Este arquivo é a fonte única das questões e do
// gabarito e só roda no servidor (Pages Function e middleware de dev). O
// cliente recebe `publicPlacementTest()`, sem `answer` nem `code`.

export const PLACEMENT_PASS_MARK = 4;

// Cinco questões por parte, alinhadas ao que o curso ensina em cada nível.
// A ordem das alternativas nunca deve coincidir entre as questões, para que
// "sempre a mesma letra" não funcione como estratégia.
const bands = [
  {
    id: "a1",
    code: "A1",
    name: "Beginner",
    items: [
      {
        id: "a1-1",
        prompt: "___ Eric from Canada?",
        options: ["Is", "Are", "Does"],
        answer: 0,
      },
      {
        id: "a1-2",
        prompt: "___ are my new shoes.",
        options: ["This", "These", "There"],
        answer: 1,
      },
      {
        id: "a1-3",
        prompt: "She ___ to work by bus every day.",
        options: ["goes", "go", "is going"],
        answer: 0,
      },
      {
        id: "a1-4",
        prompt: "Look! It ___.",
        options: ["rains", "is raining", "rained"],
        answer: 1,
      },
      {
        id: "a1-5",
        prompt: "I ___ to the beach last weekend.",
        options: ["go", "have gone", "went"],
        answer: 2,
      },
    ],
  },
  {
    id: "a2",
    code: "A2",
    name: "Elementary",
    items: [
      {
        id: "a2-1",
        prompt: "This phone is ___ than my old one.",
        options: ["cheap", "cheaper", "the cheapest"],
        answer: 1,
      },
      {
        id: "a2-2",
        prompt: "I haven’t seen that film ___.",
        options: ["already", "yet", "ever"],
        answer: 1,
      },
      {
        id: "a2-3",
        prompt: "There isn’t ___ milk in the fridge.",
        options: ["many", "a few", "much"],
        answer: 2,
      },
      {
        id: "a2-4",
        prompt: "We ___ a party next Saturday. Would you like to come?",
        options: ["are having", "have", "had"],
        answer: 0,
      },
      {
        id: "a2-5",
        prompt: "I’d like the soup. — ___ would I.",
        options: ["So", "Neither", "Too"],
        answer: 0,
      },
    ],
  },
  {
    id: "b1",
    code: "B1",
    name: "Intermediate",
    items: [
      {
        id: "b1-1",
        prompt: "The woman ___ helped me was very kind.",
        options: ["which", "who", "whose"],
        answer: 1,
      },
      {
        id: "b1-2",
        prompt: "When we arrived at the cinema, the film ___.",
        options: [
          "already started",
          "has already started",
          "had already started",
        ],
        answer: 2,
      },
      {
        id: "b1-3",
        prompt:
          "The road ___ at the moment, so we had to take another route.",
        options: ["is being repaired", "is repairing", "repairs"],
        answer: 0,
      },
      {
        id: "b1-4",
        prompt:
          "I can’t find my keys anywhere. I ___ them at the gym yesterday.",
        options: ["must leave", "must have left", "should leave"],
        answer: 1,
      },
      {
        id: "b1-5",
        prompt: "You’re coming to the party, ___?",
        options: ["isn’t it", "aren’t you", "don’t you"],
        answer: 1,
      },
    ],
  },
  {
    id: "b2",
    code: "B2",
    name: "Upper-Intermediate",
    items: [
      {
        id: "b2-1",
        prompt:
          "You ___ told me you were coming. I would have cooked something.",
        options: ["must have", "should have", "would have"],
        answer: 1,
      },
      {
        id: "b2-2",
        prompt:
          "She said she ___ the report the day before, so she was free to help.",
        options: ["finished", "had finished", "has finished"],
        answer: 1,
      },
      {
        id: "b2-3",
        prompt: "By next June, I ___ in this company for ten years.",
        options: ["will work", "will have worked", "am working"],
        answer: 1,
      },
      {
        id: "b2-4",
        prompt: "If I ___ about the traffic, I would have left much earlier.",
        options: ["knew", "had known", "would know"],
        answer: 1,
      },
      {
        id: "b2-5",
        prompt: "I ___ live in London, but I moved back to Brazil in 2019.",
        options: ["used to", "would", "am used to"],
        answer: 0,
      },
    ],
  },
  {
    id: "c1",
    code: "C1",
    name: "Advanced",
    items: [
      {
        id: "c1-1",
        prompt: "___ I enjoyed most about the trip was the silence.",
        options: ["It", "What", "That"],
        answer: 1,
      },
      {
        id: "c1-2",
        prompt:
          "Not only ___ the deadline, but she also improved the whole design.",
        options: ["she met", "did she meet", "she has met"],
        answer: 1,
      },
      {
        id: "c1-3",
        prompt:
          "I remember ___ the door, but I honestly can’t be completely sure.",
        options: ["to lock", "locking", "lock"],
        answer: 1,
      },
      {
        id: "c1-4",
        prompt: "Had I known about the merger earlier, I ___ differently.",
        options: ["would act", "would have acted", "had acted"],
        answer: 1,
      },
      {
        id: "c1-5",
        prompt:
          "It was only after the meeting ___ the real problem became clear.",
        options: ["that", "when", "which"],
        answer: 0,
      },
    ],
  },
];

export const placementBands = bands;

// Pontos de entrada no curso, um por nível. O resultado aponta para a unidade
// 1 do nível recomendado; o curso é a continuação natural do teste.
const courseStarts = {
  a1: {
    level: "a1",
    unit: 1,
    href: "/course/a1",
    label: "A1 · Unit 1 · Hello",
  },
  a2: {
    level: "a2",
    unit: 1,
    href: "/course/a2",
    label: "A2 · Unit 1 · Meet and Connect",
  },
  b1: {
    level: "b1",
    unit: 1,
    href: "/course/b1",
    label: "B1 · Unit 1 · The People We Connect With",
  },
  b2: {
    level: "b2",
    unit: 1,
    href: "/course/b2",
    label: "B2 · Unit 1 · Personality in Focus",
  },
  c1: {
    level: "c1",
    unit: 1,
    href: "/course/c1",
    label: "C1 · Unit 1 · What Makes a True Friend?",
  },
};

// Texto curto mostrado no resultado. Sem promessa de "certificado": o teste
// indica onde começar, não substitui uma avaliação completa.
const levelCopy = {
  a1: {
    can:
      "Você entende frases simples e consegue se apresentar, falar do seu dia e de coisas do passado recente.",
    next:
      "O caminho começa nos fundamentos: present simple, present continuous, there is / there are e o passado simples.",
  },
  a2: {
    can:
      "Você já resolve situações do dia a dia e conecta ideias com mais detalhe.",
    next:
      "Sua próxima etapa é ganhar precisão: comparativos, present perfect, quantificadores e future arrangements.",
  },
  b1: {
    can:
      "Você explica ideias com razoável precisão e narra histórias no passado.",
    next:
      "Vamos trabalhar relative clauses, past perfect, passivas e modais de dedução para você argumentar melhor.",
  },
  b2: {
    can:
      "Você se comunica com independência e sustenta uma opinião em conversas longas.",
    next:
      "Seu foco passa a ser reported speech, conditionals, future perfect e modais de obrigação no passado.",
  },
  c1: {
    can:
      "Você fala com fluência, usa estruturas complexas e ajusta o registro ao contexto.",
    next:
      "O trabalho agora é refinamento: cleft sentences, inversão, regência de verbos e escolha lexical fina.",
  },
};

// Payload que o cliente recebe: partes numeradas, sem código de nível e sem
// gabarito, para que o teste não seja "resolvido" pelo DevTools.
export const publicPlacementTest = () => ({
  passMark: PLACEMENT_PASS_MARK,
  parts: bands.map((band, index) => ({
    id: `part-${index + 1}`,
    items: band.items.map((item) => ({
      id: item.id,
      prompt: item.prompt,
      options: item.options,
    })),
  })),
});

const isAnswer = (value) => Number.isInteger(value) && value >= 0;

/**
 * Corrige apenas a parte respondida e diz se o aluno pode avançar. O cliente
 * chama isto ao fechar cada parte do teste progressivo, sem receber o gabarito.
 */
export const checkPlacementPart = (answers = {}) => {
  let lastIndex = -1;

  bands.forEach((band, index) => {
    if (band.items.some((item) => answers[item.id] !== undefined)) {
      lastIndex = index;
    }
  });

  if (lastIndex < 0) return null;

  const band = bands[lastIndex];
  const correct = band.items.filter((item) => {
    const given = answers[item.id];
    return isAnswer(given) && given < item.options.length && given === item.answer;
  }).length;

  return {
    part: lastIndex + 1,
    correct,
    total: band.items.length,
    passed: correct >= PLACEMENT_PASS_MARK,
    isLast: lastIndex === bands.length - 1,
  };
};

/**
 * Corrige o teste parte por parte e para na primeira parte em que o aluno não
 * alcança `PLACEMENT_PASS_MARK`. O resultado é a última parte aprovada e a
 * recomendação é começar o curso na parte seguinte (a que ele não passou).
 */
export const scorePlacement = (answers = {}) => {
  const parts = [];
  let lastPassed = -1;

  for (let index = 0; index < bands.length; index += 1) {
    const band = bands[index];
    const correct = band.items.filter((item) => {
      const given = answers[item.id];
      return isAnswer(given) && given < item.options.length && given === item.answer;
    }).length;
    const answered = band.items.filter(
      (item) => isAnswer(answers[item.id]) && answers[item.id] < item.options.length,
    ).length;
    const passed = correct >= PLACEMENT_PASS_MARK;

    parts.push({
      index: index + 1,
      id: band.id,
      code: band.code,
      correct,
      answered,
      provided: answers[band.items[0].id] !== undefined,
      total: band.items.length,
      passed,
    });

    if (!passed) break;
    lastPassed = index;
  }

  const resultBand = bands[lastPassed >= 0 ? lastPassed : 0];
  const startIndex = Math.min(lastPassed + 1, bands.length - 1);
  const startBand = bands[startIndex];

  return {
    level: resultBand.code,
    levelName: resultBand.name,
    // Quem não passou nem a primeira parte começa do zero; os demais seguem
    // para a primeira parte que ainda não dominam.
    isBeginnerStart: lastPassed < 0,
    startLevel: startBand.id,
    start: courseStarts[startBand.id],
    copy: levelCopy[resultBand.id],
    parts,
    answered: parts.reduce((total, part) => total + part.answered, 0),
    correct: parts.reduce((total, part) => total + part.correct, 0),
  };
};

/**
 * Revisão para o painel do professor: as questões que a pessoa respondeu, a
 * alternativa escolhida e a correta. Só roda no servidor — devolve o gabarito.
 */
export const reviewPlacement = (answers = {}) => {
  const parts = [];

  for (const [index, band] of bands.entries()) {
    const items = band.items.map((item) => {
      const given = isAnswer(answers[item.id]) ? answers[item.id] : null;
      return {
        id: item.id,
        prompt: item.prompt,
        options: item.options,
        given,
        answer: item.answer,
        isCorrect: given === item.answer,
      };
    });
    const answered = items.filter((item) => item.given !== null).length;

    // A pessoa para na primeira parte que não passa: sem respostas, acabou.
    if (answered === 0) break;

    const correct = items.filter((item) => item.isCorrect).length;

    parts.push({
      index: index + 1,
      code: band.code,
      name: band.name,
      correct,
      answered,
      total: band.items.length,
      passed: correct >= PLACEMENT_PASS_MARK,
      items,
    });

    if (correct < PLACEMENT_PASS_MARK) break;
  }

  return parts;
};

export const validatePlacementSubmission = (payload) => {
  if (!payload || typeof payload !== "object") return "Dados inválidos.";

  const { answers, name, email } = payload;

  if (!answers || typeof answers !== "object" || Array.isArray(answers)) {
    return "Respostas inválidas.";
  }

  if (typeof name !== "string" || name.trim().length < 2) {
    return "Informe o seu nome.";
  }

  if (
    typeof email !== "string" ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
  ) {
    return "Informe um email válido.";
  }

  const known = new Set(
    bands.flatMap((band) => band.items.map((item) => item.id)),
  );
  const entries = Object.entries(answers);

  if (!entries.length) return "Responda ao menos uma questão.";

  for (const [id, value] of entries) {
    if (!known.has(id)) return "Respostas inválidas.";
    if (!Number.isInteger(value) || value < 0 || value > 3) {
      return "Respostas inválidas.";
    }
  }

  return null;
};