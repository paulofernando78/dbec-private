import { answerMark, content, mark, underline } from "@/helpers/content";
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
            "Yes, I have played with a magnet on the fridge.",
          content: [
            "Have you ever played with a magnet?",
          ],
        },
        {
          suggestedAnswer:
            "A magnet can attract some metal objects, such as paper clips and iron nails.",
          content: [
            "What objects can a magnet attract?",
          ],
        },
        {
          suggestedAnswer:
            "I see magnets on the fridge door at home.",
          content: [
            "Where do you see magnets at home or at school?",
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
        // 1
        {
          time: 73.8,
          replayStart: 69,
          question:
            "What do physicists still not know about protons and electrons?",
          options: shuffle([
            {
              option: "Where their intrinsic properties come from.",
              isCorrect: true,
            },
            { option: "How much mass they have.", isCorrect: false },
            {
              option: "What kind of electrical charge they carry.",
              isCorrect: false,
            },
            {
              option: "How the electrons orbit the nucleus.",
              isCorrect: false,
            },
          ]),
        },
        // 2
        {
          time: 82,
          replayStart: 73.8,
          question:
            "What is every electron and proton, according to the video?",
          options: shuffle([
            {
              option: "A tiny magnet that works like a full-size one.",
              isCorrect: true,
            },
            {
              option: "A tiny compass that always points north.",
              isCorrect: false,
            },
            {
              option: "A tiny atom with its own nucleus.",
              isCorrect: false,
            },
            {
              option: "A tiny battery that stores energy.",
              isCorrect: false,
            },
          ]),
        },
        // 3
        {
          time: 149,
          replayStart: 138,
          question: "What does quantum spin actually describe?",
          options: shuffle([
            {
              option:
                "An innate direction that influences how a particle behaves.",
              isCorrect: true,
            },
            {
              option: "The speed at which a particle travels through space.",
              isCorrect: false,
            },
            {
              option: "The physical rotation of a particle around its axis.",
              isCorrect: false,
            },
            {
              option: "The electrical charge that a particle carries.",
              isCorrect: false,
            },
          ]),
        },
        // 4
        {
          time: 179,
          replayStart: 169,
          question:
            "Which particles decide whether a material is magnetic, and why?",
          options: shuffle([
            {
              option:
                "Electrons, because their magnetic fields are much stronger than protons’.",
              isCorrect: true,
            },
            {
              option: "Protons, because they sit inside the nucleus.",
              isCorrect: false,
            },
            {
              option: "Neutrons, because they have no electrical charge.",
              isCorrect: false,
            },
            {
              option:
                "Protons and electrons equally, because both have the same field strength.",
              isCorrect: false,
            },
          ]),
        },
        // 5
        {
          time: 218,
          replayStart: 209,
          question: "Why are most materials not magnetic?",
          options: shuffle([
            {
              option:
                "Their electrons come in pairs and spin in opposite directions.",
              isCorrect: true,
            },
            {
              option: "Their atoms do not contain any electrons.",
              isCorrect: false,
            },
            {
              option: "Their electrons always spin in the same direction.",
              isCorrect: false,
            },
            {
              option: "They contain too many protons in the nucleus.",
              isCorrect: false,
            },
          ]),
        },
        // 6
        {
          time: 251,
          replayStart: 239.50,
          question: "How can researchers magnetize iron, nickel or cobalt?",
          options: shuffle([
            {
              option:
                "By applying a strong magnetic field or by heating and cooling the material inside a weaker field.",
              isCorrect: true,
            },
            {
              option:
                "By cooling the material to absolute zero and keeping it in a vacuum.",
              isCorrect: false,
            },
            {
              option:
                "By removing all the unpaired electrons from the material’s atoms.",
              isCorrect: false,
            },
            {
              option:
                "By pairing every electron so that their fields cancel out.",
              isCorrect: false,
            },
          ]),
        },
        // 7
        {
          time: 261,
          replayStart: 251,
          question: "When do these metals lose their magnetism?",
          options: shuffle([
            {
              option:
                "When their electrons are scrambled by intense heat or an extremely strong magnetic field.",
              isCorrect: true,
            },
            {
              option:
                "When a weak magnetic field gently nudges their electrons into pairs.",
              isCorrect: false,
            },
            {
              option:
                "When they are cooled inside a weaker magnetic field for a long time.",
              isCorrect: false,
            },
            {
              option:
                "When they touch other magnetic metals, which cancels their field.",
              isCorrect: false,
            },
          ]),
        },
        // 8
        {
          time: 301,
          replayStart: 289,
          question:
            "What did nuclear magnetic resonance spectroscopy allow researchers to do?",
          options: shuffle([
            {
              option:
                "Map a material’s molecular structure, and it later led to MRI machines.",
              isCorrect: true,
            },
            {
              option:
                "Photograph the inside of a living human body for the first time.",
              isCorrect: false,
            },
            {
              option: "Make permanent magnets that never lose their magnetism.",
              isCorrect: false,
            },
            {
              option: "Measure how fast electrons travel around the nucleus.",
              isCorrect: false,
            },
          ]),
        },
        // 9
        {
          time: 331,
          replayStart: 320,
          question:
            "Which technologies does the video mention as relying on magnetism?",
          options: shuffle([
            {
              option:
                "Hard drives, electric motors, speakers, and wireless communication.",
              isCorrect: true,
            },
            {
              option: "Only compasses and simple bar magnets.",
              isCorrect: false,
            },
            {
              option: "Only medical equipment, such as MRI scanners.",
              isCorrect: false,
            },
            {
              option: "Solar panels, wind turbines, and batteries.",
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
                "In the early 1900s, physicists Niels Bohr and Hendrika Johanna van Leeuwen separately discovered something shocking. According to every known rule of physics, ",
                mark("magnetism"),
                " was impossible. This finding made no sense. Humans had relied on magnetic compasses for a thousand years, and anyone who had ever held two magnetized metals could tell you that some invisible force was acting on them. Bohr and van Leeuwen knew they were missing something—but what?",
              ],
            }),
          ],
          pt: "No início dos anos 1900, os físicos Niels Bohr e Hendrika Johanna van Leeuwen descobriram, separadamente, algo chocante. Segundo todas as regras conhecidas da física, o magnetismo era impossível. Essa descoberta não fazia sentido. Os humanos dependiam de bússolas magnéticas havia mil anos, e qualquer pessoa que já tivesse tido dois metais magnetizados nas mãos poderia dizer que alguma força invisível agia sobre eles. Bohr e van Leeuwen sabiam que estavam perdendo alguma coisa — mas o quê?",
        },
        {
          en: [
            ...content({
              parts: [
                "By the 1920s, physicists had learned quite a bit about the fundamentals of matter. They knew that every material is made of atoms, each comprised of a nucleus containing protons and orbited by electrons. They also knew that both of these particles have a few fundamental properties, including a small amount of mass, an electrical charge, and some amount of ",
                mark("magnetism"),
                ". ",
                answerMark(
                  "The origin of these intrinsic properties remains an ongoing mystery.",
                  1,
                ),
              ],
            }),
          ],
          pt: "Na década de 1920, os físicos já haviam aprendido bastante sobre os fundamentos da matéria. Sabiam que todo material é feito de átomos, cada um composto por um núcleo que contém prótons e é orbitado por elétrons. Também sabiam que ambas as partículas têm algumas propriedades fundamentais, incluindo uma pequena quantidade de massa, uma carga elétrica e alguma quantidade de magnetismo. A origem dessas propriedades intrínsecas continua sendo um mistério.",
        },
        {
          en: [
            ...content({
              parts: [
                answerMark(
                  "But the result is that every electron and proton is a tiny magnet that works just like their full-size counterparts.",
                  2,
                ),
                " Both have invisible ",
                mark("magnetic fields"),
                " that radiate out in ",
                underline("closed loops"),
                " from one end to the other.",
              ],
            }),
          ],
          pt: "Mas o resultado é que cada elétron e cada próton é um ímã minúsculo que funciona como seus equivalentes de tamanho normal. Ambos têm campos magnéticos invisíveis que irradiam em laços fechados de uma extremidade à outra.",
        },
        {
          en: [
            ...content({
              parts: [
                "These magnetic ",
                mark("poles"),
                " are attracted to the dense field lines of the opposite pole of other magnets, and repelled by fields flowing in the opposite direction.",
              ],
            }),
          ],
          pt: "Esses polos magnéticos são atraídos pelas linhas densas do polo oposto de outros ímãs e repelidos por campos que fluem na direção contrária.",
        },
        {
          en: [
            ...content({
              parts: [
                "Of course, researchers still had questions. What determines the direction of these magnetic fields? And if every atom is composed of tiny magnets, why isn’t everything magnetic?",
              ],
            }),
          ],
          pt: "Claro, os pesquisadores ainda tinham dúvidas. O que determina a direção desses campos magnéticos? E, se cada átomo é composto de ímãs minúsculos, por que nem tudo é magnético?",
        },
        {
          en: [
            ...content({
              parts: [
                "The answers emerged with the birth of quantum mechanics: a new branch of physics exploring how the laws of nature work differently at the sub-atomic level.",
              ],
            }),
          ],
          pt: "As respostas surgiram com o nascimento da mecânica quântica: um novo ramo da física que explora como as leis da natureza funcionam de modo diferente no nível subatômico.",
        },
        {
          en: [
            ...content({
              parts: [
                "In ",
                underline("1926"),
                ", a pair of Dutch physicists discovered that—in addition to mass, charge, and magnetism—particles had another fundamental property: ",
                mark("quantum spin"),
                ". ",
                answerMark(
                  "This is a confusing label because while nothing is actually spinning, spin does refer to a kind of innate direction that influences a particle’s behavior.",
                  3,
                ),
              ],
            }),
          ],
          pt: "Em 1926, dois físicos holandeses descobriram que — além de massa, carga e magnetismo — as partículas tinham outra propriedade fundamental: o spin quântico. É um nome confuso, porque nada está realmente girando, mas o spin se refere a um tipo de direção inata que influencia o comportamento da partícula.",
        },
        {
          en: [
            ...content({
              parts: [
                "And in the 1930s, Nobel Prize laureate John H. Van Vleck discovered that this property held the answer to countless questions about magnetism—including Bohr and van Leeuwen’s. Basically, the direction of a particle’s spin determines the direction of its magnetic field.",
              ],
            }),
          ],
          pt: "E, na década de 1930, o laureado com o Nobel John H. Van Vleck descobriu que essa propriedade guardava a resposta para inúmeras perguntas sobre o magnetismo — incluindo as de Bohr e van Leeuwen. Basicamente, a direção do spin de uma partícula determina a direção do seu campo magnético.",
        },
        {
          en: [
            ...content({
              parts: [
                answerMark(
                  "And since electrons have much stronger magnetic fields than protons, the direction of their spin determines whether or not something is magnetic.",
                  4,
                ),
                " If enough of a material’s electrons spin in the same direction, their many tiny magnetic fields will ",
                mark("align"),
                ", turning the material into a magnet with a field pointing in that direction.",
              ],
            }),
          ],
          pt: "E, como os elétrons têm campos magnéticos muito mais fortes que os prótons, a direção do spin deles determina se algo é ou não magnético. Se elétrons suficientes de um material giram na mesma direção, seus muitos campos magnéticos minúsculos se alinham, transformando o material em um ímã com um campo apontando nessa direção.",
        },
        {
          en: [
            ...content({
              parts: [
                "The more aligned electrons, the stronger the magnet. On the other hand, if a material is full of electrons with competing spins, their fields cancel each other out, leaving you with something non-magnetic.",
              ],
            }),
          ],
          pt: "Quanto mais alinhados os elétrons, mais forte o ímã. Por outro lado, se um material está cheio de elétrons com spins que competem, seus campos se cancelam, deixando algo não magnético.",
        },
        {
          en: [
            ...content({
              parts: [
                answerMark(
                  "Most elements have electrons that come in pairs and spin in opposite directions, which is why most materials aren’t magnetic.",
                  5,
                ),
                " But ",
                underline("iron, nickel, cobalt"),
                ", and a few rare metals prefer to leave some of their electrons ",
                mark("unpaired"),
                ".",
              ],
            }),
          ],
          pt: "A maioria dos elementos tem elétrons que vêm em pares e giram em direções opostas, e é por isso que a maioria dos materiais não é magnética. Mas o ferro, o níquel, o cobalto e alguns metais raros preferem deixar alguns de seus elétrons desemparelhados.",
        },
        {
          en: [
            ...content({
              parts: [
                "This doesn’t automatically make them magnetic—just because their electrons are ",
                mark("unpaired"),
                " doesn’t mean they always spin in the same direction. However, they can be nudged into alignment by interacting with neighboring atoms. ",
                answerMark(
                  "And researchers can kick-start this process by applying a strong magnetic field or by heating and cooling the material inside a weaker magnetic field.",
                  6,
                ),
              ],
            }),
          ],
          pt: "Isso não os torna magnéticos automaticamente — só porque seus elétrons estão desemparelhados não significa que eles sempre girem na mesma direção. No entanto, eles podem ser levados ao alinhamento pela interação com átomos vizinhos. E os pesquisadores podem iniciar esse processo aplicando um campo magnético forte ou aquecendo e resfriando o material dentro de um campo magnético mais fraco.",
        },
        {
          en: [
            ...content({
              parts: [
                answerMark(
                  "These metals will stay magnets permanently unless their electrons are scrambled by intense heat or an extremely strong magnetic field.",
                  7,
                ),
                " But this magnetization process can make anything magnetic temporarily.",
              ],
            }),
          ],
          pt: "Esses metais permanecerão ímãs permanentemente, a menos que seus elétrons sejam bagunçados por calor intenso ou por um campo extremamente forte. Mas esse processo de magnetização pode tornar qualquer coisa magnética temporariamente.",
        },
        {
          en: [
            ...content({
              parts: [
                "Felix Bloch and Edward Mills Purcell took advantage of this in ",
                underline("1945"),
                " when they invented ",
                mark("nuclear magnetic resonance"),
                " spectroscopy. This technology uses a strong magnetic field to temporarily align a material’s protons, then a weaker field to knock specific molecules out of alignment. ",
                answerMark(
                  "The machine then tracks the electromagnetic energy expended by the jostled protons as they realign, allowing researchers to map the material’s molecular structure.",
                  8,
                ),
              ],
            }),
          ],
          pt: "Felix Bloch e Edward Mills Purcell aproveitaram isso em 1945, quando inventaram a espectroscopia de ressonância magnética nuclear. Essa tecnologia usa um campo magnético forte para alinhar temporariamente os prótons de um material e, depois, um campo mais fraco para tirar moléculas específicas do alinhamento. A máquina então acompanha a energia eletromagnética gastada pelos prótons agitados enquanto eles se realinham, permitindo que os pesquisadores mapeiem a estrutura molecular do material.",
        },
        {
          en: [
            ...content({
              parts: [
                "This invention laid the groundwork for MRI machines, which use a similar approach to ",
                mark("magnetize"),
                " the water in our bodies and map our tissues. Of course, NMR and MRI are just two of countless modern technologies that rely on ",
                mark("magnetism"),
                ". ",
                answerMark(
                  "Computer hard drives, electric motors, speakers, wireless communication",
                  9,
                ),
                "—all these inventions prove that not only does magnetism exist, but studying this phenomenon remains endlessly attractive.",
              ],
            }),
          ],
          pt: "Essa invenção abriu caminho para as máquinas de ressonância magnética, que usam uma abordagem semelhante para magnetizar a água do nosso corpo e mapear nossos tecidos. Claro, a RMN e a ressonância magnética são apenas duas entre inúmeras tecnologias modernas que dependem do magnetismo. Discos rígidos de computador, motores elétricos, alto-falantes, comunicação sem fio — todas essas invenções provam que não só o magnetismo existe, mas que estudar esse fenômeno continua sendo infinitamente atraente.",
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
            suggestedAnswer:
              "The video’s answer is quantum spin: the direction of an electron’s spin decides the direction of its magnetic field. In my daily life I use magnetism when I listen to headphones and speakers, when the motor of a washing machine or a fan turns, and when a magnet holds a note on my fridge door.",
            content: [
              "Can you think of any applications of the study of magnetism in your daily or weekly life?",
            ],
          },
          {
            suggestedAnswer:
              "I think electric motors have had the greatest impact, because they power transport, elevators, fans and machines in almost every factory. MRI is also a strong candidate, since it maps the tissue inside the body without surgery. Both support the video’s point that magnetism is everywhere in modern technology.",
            content: [
              "Which technology that relies on magnetism do you think has had the greatest impact, and why?",
            ],
          },
        ],
      },
    },
  },
};
