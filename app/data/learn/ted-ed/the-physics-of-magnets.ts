import { content, mark, underline } from "@/helpers/content";
import { shuffle } from "@/utils/shuffle";

const words = [
  { word: "magnetism", phonetic: "/ˈmæɡ.nə.tɪz.əm/", img: 0 },
  { word: "magnetic field", phonetic: "/mæɡˈnet̬.ɪk fiːld/", img: 0 },
  { word: "pole", phonetic: "/poʊl/", img: 0 },
  { word: "quantum spin", phonetic: "/ˈkwɑːn.t̬əm spɪn/", img: 0 },
  { word: "align", phonetic: "/əˈlaɪn/", img: 0 },
  { word: "unpaired", phonetic: "/ʌnˈperd/", img: 0 },
  { word: "magnetize", phonetic: "/ˈmæɡ.nə.taɪz/", img: 0 },
  {
    word: "nuclear magnetic resonance",
    phonetic: "/ˈnuː.kli.ɚ mæɡˈnet̬.ɪk ˈrez.ən.əns/",
    img: 0,
  },
];

export const thePhysicsOfMagnets = {
  metadata: {
    title: "C1-C2 Videos",
    subtitle: "TED-Ed",
    description: "Do We Actually Know How Magnets Work?",
  },
  whiteboard: {
    title: "C1-C2 Videos",
    descriptions: ["Do We Actually Know How Magnets Work?"],
  },
  sections: {
    beforeWatching: {
      type: "ol" as const,
      instruction: "Discuss the questions below before watching the video.",
      items: [
        {
          suggestedAnswer:
            "Classical physics could not explain how electrons moving inside atoms produce a stable magnetic field. Their movement should cancel out, so magnetism seemed impossible.",
          content: [
            "Why did magnetism seem impossible to physicists at the beginning of the twentieth century?",
          ],
        },
        {
          suggestedAnswer:
            "In most materials, electrons come in pairs and spin in opposite directions, so their tiny magnetic fields cancel each other out.",
          content: [
            "If every atom contains tiny magnets, why is not every object magnetic?",
          ],
        },
        {
          suggestedAnswer:
            "In speakers, headphones, bank cards, electric motors, hard drives, the fridge door, and MRI scans. Most people use magnetism many times a day without noticing.",
          content: [
            "Where have you used magnetism today, perhaps without realizing it?",
          ],
        },
      ],
    },
    vocabulary: { words },
    gist: {
      videoPlayer: {
        videoId: "jG7ULeWUfDw",
        title: "Do we actually know how magnets work? - Rachel Yang",
        instruction: "Watch the video and answer the question.",
      },
      radio: {
        exercise: {
          questions: [
            {
              question: "What is the video mainly about?",
              options: shuffle([
                {
                  option:
                    "How quantum spin explains why some materials are magnetic and how magnetism powers modern technology.",
                  isCorrect: true,
                },
                {
                  option:
                    "Why compasses are the only reliable way to detect a magnetic field.",
                  isCorrect: false,
                },
                {
                  option:
                    "How to build a simple electromagnet with a battery and a nail.",
                  isCorrect: false,
                },
                {
                  option:
                    "Why every material becomes magnetic when it is heated and cooled.",
                  isCorrect: false,
                },
              ]),
            },
          ],
        },
      },
    },
    details: {
      video: {
        videoId: "jG7ULeWUfDw",
        title: "Do we actually know how magnets work? - Rachel Yang",
      },
      questions: [
        {
          time: 70,
          question: "What is the origin of proton and electron properties?",
          options: shuffle([
            { option: "Their individual elements", isCorrect: false },
            {
              option: "Their interactions with each other",
              isCorrect: false,
            },
            { option: "We don’t know! It’s a mystery!", isCorrect: true },
            { option: "Machine theory", isCorrect: false },
          ]),
        },
        {
          time: 81,
          question:
            "An electron and a proton, as a set, are the smallest example of what?",
          options: shuffle([
            { option: "A machine", isCorrect: false },
            { option: "An element", isCorrect: false },
            { option: "A weapon", isCorrect: false },
            { option: "A magnet", isCorrect: true },
          ]),
        },
        {
          time: 167,
          question: "What does quantum spin determine?",
          options: shuffle([
            {
              option: "The speed of a particle’s movement through space",
              isCorrect: false,
            },
            {
              option: "The direction of that particle’s magnetic field",
              isCorrect: true,
            },
            { option: "The power of that particle", isCorrect: false },
            { option: "The acceleration of the particle", isCorrect: false },
          ]),
        },
        {
          time: 181,
          question:
            "Which part of an atom determines whether or not something is magnetic?",
          options: shuffle([
            { option: "A proton", isCorrect: false },
            { option: "A neutron", isCorrect: false },
            { option: "An electron", isCorrect: true },
            { option: "None of the above", isCorrect: false },
          ]),
        },
        {
          time: 265,
          question:
            "Why are most materials not magnetic, and how can some be made magnetic?",
          options: shuffle([
            {
              option:
                "Most electrons are paired and cancel out; materials with unpaired electrons can be aligned with a strong field or by heating and cooling.",
              isCorrect: true,
            },
            {
              option:
                "Their atoms contain no electrons, so they need to be given extra electrons first.",
              isCorrect: false,
            },
            {
              option:
                "Their protons block every magnetic field, so the protons must be removed.",
              isCorrect: false,
            },
            {
              option:
                "All materials are already magnetic, but the effect is too small to notice.",
              isCorrect: false,
            },
          ]),
        },
        {
          time: 335,
          question: "What modern technologies rely on magnetism?",
          options: shuffle([
            {
              option:
                "MRI machines, computer hard drives, electric motors, speakers, and wireless communication.",
              isCorrect: true,
            },
            {
              option: "Only compasses and simple bar magnets.",
              isCorrect: false,
            },
            {
              option: "Only devices that contain iron or steel.",
              isCorrect: false,
            },
            {
              option:
                "Only medical equipment, not everyday devices such as speakers.",
              isCorrect: false,
            },
          ]),
        },
      ],
    },
    script: {
      content: [
        {
          en: [
            ...content({
              parts: [
                "In the early 1900s, physicists Niels Bohr and Hendrika Johanna van Leeuwen separately discovered something shocking: according to every known rule of physics, ",
                mark("magnetism"),
                " was impossible. Yet humans had relied on magnetic compasses for a thousand years.",
              ],
            }),
          ],
          pt: "No início dos anos 1900, os físicos Niels Bohr e Hendrika Johanna van Leeuwen descobriram, de forma independente, algo chocante: segundo todas as regras conhecidas da física, o magnetismo era impossível. No entanto, os humanos usavam bússolas magnéticas havia mil anos.",
        },
        {
          en: [
            ...content({
              parts: [
                "By the 1920s, physicists had learned that every material is made of atoms, each with a nucleus containing protons and orbited by electrons. Both particles have mass, an electrical charge, and some amount of ",
                mark("magnetism"),
                ".",
              ],
            }),
          ],
          pt: "Na década de 1920, os físicos já sabiam que todo material é feito de átomos, cada um com um núcleo contendo prótons e orbitado por elétrons. Ambas as partículas têm massa, carga elétrica e alguma quantidade de magnetismo.",
        },
        {
          en: [
            ...content({
              parts: [
                "The origin of these intrinsic properties remains an ongoing mystery. But the result is that every electron and proton is a tiny magnet, with a ",
                mark("magnetic field"),
                " that radiates out in ",
                underline("closed loops"),
                " from one end to the other.",
              ],
            }),
          ],
          pt: "A origem dessas propriedades intrínsecas continua sendo um mistério. Mas o resultado é que todo elétron e todo próton é um ímã minúsculo, com um campo magnético que irradia em laços fechados de uma extremidade à outra.",
        },
        {
          en: [
            ...content({
              parts: [
                "These ",
                mark("poles"),
                " are attracted to the dense field lines of the opposite pole of other magnets, and repelled by fields flowing in the opposite direction. Still, researchers wondered what determines the direction of these fields—and why the whole world is not magnetic.",
              ],
            }),
          ],
          pt: "Esses polos são atraídos pelas linhas densas do polo oposto de outros ímãs e repelidos por campos que fluem na direção contrária. Ainda assim, os pesquisadores se perguntavam o que determina a direção desses campos — e por que o mundo inteiro não é magnético.",
        },
        {
          en: [
            ...content({
              parts: [
                "The answers emerged with quantum mechanics. In ",
                underline("1926"),
                ", a pair of Dutch physicists discovered that particles also have ",
                mark("quantum spin"),
                ". The label is confusing because nothing is actually spinning, but spin refers to an innate direction that influences a particle’s behavior.",
              ],
            }),
          ],
          pt: "As respostas surgiram com a mecânica quântica. Em 1926, dois físicos holandeses descobriram que as partículas também têm spin quântico. O nome é confuso porque nada está realmente girando, mas o spin se refere a uma direção inata que influencia o comportamento da partícula.",
        },
        {
          en: [
            ...content({
              parts: [
                "In the 1930s, Nobel Prize laureate John H. Van Vleck showed that the direction of a particle’s spin determines the direction of its magnetic field. Because electrons have much stronger fields than protons, their spin determines whether or not something is magnetic.",
              ],
            }),
          ],
          pt: "Na década de 1930, o laureado com o Nobel John H. Van Vleck mostrou que a direção do spin de uma partícula determina a direção do seu campo magnético. Como os elétrons têm campos muito mais fortes que os prótons, o spin deles determina se algo é ou não magnético.",
        },
        {
          en: [
            ...content({
              parts: [
                "If enough of a material’s electrons spin in the same direction, their many tiny fields ",
                mark("align"),
                ", turning the material into a magnet. The more aligned the electrons, the stronger the magnet. If the spins compete, however, their fields cancel each other out.",
              ],
            }),
          ],
          pt: "Se elétrons suficientes de um material giram na mesma direção, seus muitos campos minúsculos se alinham e transformam o material em um ímã. Quanto mais alinhados os elétrons, mais forte o ímã. Se os spins competem, porém, seus campos se cancelam.",
        },
        {
          en: [
            ...content({
              parts: [
                "Most elements have electrons that come in pairs and spin in opposite directions, which is why most materials are not magnetic. But ",
                underline("iron, nickel and cobalt"),
                " prefer to leave some electrons ",
                mark("unpaired"),
                ".",
              ],
            }),
          ],
          pt: "A maioria dos elementos tem elétrons que vêm em pares e giram em direções opostas, e é por isso que a maioria dos materiais não é magnética. Mas o ferro, o níquel e o cobalto preferem deixar alguns elétrons desemparelhados.",
        },
        {
          en: [
            ...content({
              parts: [
                "Unpaired electrons do not automatically make a material magnetic, because they do not always spin the same way. They can, however, be nudged into alignment by neighboring atoms, a strong magnetic field, or by heating and cooling the material inside a weaker field. Researchers can ",
                mark("magnetize"),
                " these metals permanently unless intense heat or an extremely strong field scrambles their electrons.",
              ],
            }),
          ],
          pt: "Elétrons desemparelhados não tornam um material magnético automaticamente, porque nem sempre giram na mesma direção. Eles podem, no entanto, ser empurrados para o alinhamento por átomos vizinhos, por um campo magnético forte ou pelo aquecimento e resfriamento dentro de um campo mais fraco. Os pesquisadores podem magnetizar esses metais permanentemente, a menos que calor intenso ou um campo extremamente forte bagunce seus elétrons.",
        },
        {
          en: [
            ...content({
              parts: [
                "In ",
                underline("1945"),
                ", Felix Bloch and Edward Mills Purcell used this process to invent ",
                mark("nuclear magnetic resonance"),
                " spectroscopy. A strong field temporarily aligns a material’s protons, and a weaker field knocks specific molecules out of alignment. The machine then tracks the energy released as the protons realign, revealing the material’s molecular structure.",
              ],
            }),
          ],
          pt: "Em 1945, Felix Bloch e Edward Mills Purcell usaram esse processo para inventar a espectroscopia de ressonância magnética nuclear. Um campo forte alinha temporariamente os prótons do material, e um campo mais fraco tira moléculas específicas do alinhamento. A máquina então acompanha a energia liberada quando os prótons se realinham, revelando a estrutura molecular do material.",
        },
        {
          en: [
            ...content({
              parts: [
                "This invention laid the groundwork for MRI machines, which use a similar approach to magnetize the water in our bodies and map our tissues. NMR and MRI are just two of countless technologies that rely on magnetism, including hard drives, electric motors, speakers, and wireless communication.",
              ],
            }),
          ],
          pt: "Essa invenção abriu caminho para as máquinas de ressonância magnética, que usam uma abordagem semelhante para magnetizar a água do nosso corpo e mapear os tecidos. A RMN e a ressonância magnética são apenas duas entre inúmeras tecnologias que dependem do magnetismo, incluindo discos rígidos, motores elétricos, alto-falantes e comunicação sem fio.",
        },
      ],
    },
    practice: {
      guess: { words: shuffle(words) },
      guessFillInTheBlanks: {
        instruction:
          "Complete the sentences with the words from the Guess activity.",
        exercise: {
          blocks: shuffle([
            {
              block: [
                { text: "Magnetism is produced by the movement and spin of " },
                { blank: "electrons" },
                { text: "." },
              ],
              lineBreak: true,
            },
            {
              block: [
                { text: "An invisible " },
                { blank: "magnetic field" },
                { text: " surrounds every magnet." },
              ],
              lineBreak: true,
            },
            {
              block: [
                { text: "The north " },
                { blank: "pole" },
                { text: " of one magnet attracts the south pole of another." },
              ],
              lineBreak: true,
            },
            {
              block: [
                { blank: "quantum spin" },
                { text: " gives a particle an innate direction." },
              ],
              lineBreak: true,
            },
            {
              block: [
                { text: "When electrons " },
                { blank: "align" },
                { text: ", their tiny fields point the same way." },
              ],
              lineBreak: true,
            },
            {
              block: [
                { text: "Iron, nickel and cobalt have some " },
                { blank: "unpaired" },
                { text: " electrons." },
              ],
              lineBreak: true,
            },
            {
              block: [
                { text: "A strong magnet can " },
                { blank: "magnetize" },
                { text: " a piece of iron temporarily." },
              ],
              lineBreak: true,
            },
            {
              block: [
                { blank: "nuclear magnetic resonance" },
                { text: " is the technology behind MRI scans." },
              ],
              lineBreak: true,
            },
          ]),
        },
      },
      fillInTheBlanks: {
        instruction: "Fill in the blanks with information from the video.",
        exercise: {
          blocks: shuffle([
            {
              block: [
                { text: "Most materials are not magnetic because their electrons come in " },
                { blank: "pairs" },
                { text: "." },
              ],
              lineBreak: true,
            },
            {
              block: [
                { text: "If enough electrons spin in the same direction, their fields " },
                { blank: "align" },
                { text: "." },
              ],
              lineBreak: true,
            },
            {
              block: [
                { text: "The more aligned the electrons, the " },
                { blank: "stronger" },
                { text: " the magnet." },
              ],
              lineBreak: true,
            },
            {
              block: [
                { text: "Iron, nickel and " },
                { blank: "cobalt" },
                { text: " are the common magnetic metals." },
              ],
              lineBreak: true,
            },
            {
              block: [
                { text: "Nuclear magnetic resonance was invented in " },
                { blank: "1945" },
                { text: "." },
              ],
              lineBreak: true,
            },
            {
              block: [
                { text: "MRI machines magnetize the " },
                { blank: "water" },
                { text: " in our bodies and map our tissues." },
              ],
              lineBreak: true,
            },
          ]),
        },
      },
      unscramble: {
        instruction: "Unscramble the ideas from the lesson.",
        sentences: shuffle([
          {
            prompt: "in closed loops / magnetic fields / radiate",
            answer: "Magnetic fields radiate in closed loops.",
          },
          {
            prompt:
              "the direction of its field / a particle’s spin / determines",
            answer: "A particle’s spin determines the direction of its field.",
          },
          {
            prompt: "cancel each other out / paired electrons / can",
            answer: "Paired electrons can cancel each other out.",
          },
          {
            prompt: "can magnetize / a strong magnetic field / some metals",
            answer: "A strong magnetic field can magnetize some metals.",
          },
          {
            prompt:
              "led to the invention / nuclear magnetic resonance / of MRI machines",
            answer:
              "Nuclear magnetic resonance led to the invention of MRI machines.",
          },
        ]),
      },
    },
    followUp: {
      list: {
        type: "ol" as const,
        instruction:
          "Discuss the questions below, using ideas and evidence from the video.",
        items: [
          {
            content: [
              "Why did magnetism seem impossible to physicists in the early 1900s, and what changed their understanding?",
            ],
          },
          {
            content: [
              "How does quantum spin explain the difference between a magnetic material and a non-magnetic one?",
            ],
          },
          {
            content: [
              "Which technology that relies on magnetism do you think has had the greatest impact, and why?",
            ],
          },
        ],
      },
    },
  },
};
