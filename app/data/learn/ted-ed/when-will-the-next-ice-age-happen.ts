import { answerMark, content, mark, underline } from "@/helpers/content";

import { shuffle } from "@/utils/shuffle";

const words = [
  { word: "glacier", phonetic: "/ˈɡleɪ.ʃər/", img: 0 },
  { word: "ice age", phonetic: "/ˈaɪs ˌeɪdʒ/", img: 0 },
  { word: "orbit", phonetic: "/ˈɔːr.bɪt/", img: 0 },
  {
    word: "climate change",
    phonetic: "/ˈklaɪ.mət tʃeɪndʒ/",
    img: 0,
  },
  { word: "earth axis", phonetic: "/ɝːθ ˈæk.sɪs/", img: 0 },
  {
    word: "carbon dioxide",
    phonetic: "/ˌkɑːr.bən daɪˈɑːk.saɪd/",
    img: 0,
  },
  { word: "fossil", phonetic: "/ˈfɑː.səl/", img: 0 },
  { word: "temperature", phonetic: "/ˈtem.prə.tʃɚ/", img: 0 },
];

export const whenWillTheNextIceAgeHappen = {
  metadata: {
    title: "C1-C2 Videos",
    subtitle: "Ted-ED",
    description: "Earth’s Climate Cycle",
  },
  whiteboard: {
    title: "C1-C2 Videos",
    descriptions: ["Earth’s Climate Cycle"],
  },
  sections: {
    beforeWatching: {
      type: "ol" as const,
      image:
        "/media/images/authentic-content/ted-ed/when-will-the-next-ice-age-happen/get-ready/scene.avif?v=1",
      imageAlt: "Augusto shows Maya and Ravi an ice core and a model of Earth’s orbit.",
      instruction: "Discuss the questions below.",
      items: [
        {
          suggestedAnswer: "During colder periods, large ice sheets grow and cover more land. In warmer periods, those ice sheets shrink.",
          content: ["What do you know about Ice Ages?"] },
        {
          suggestedAnswer: "Slow changes in Earth’s orbit and tilt can alter how much sunlight reaches different places in different seasons.",
          content: [
            "What factors do you think can change Earth's climate over thousands of years?",
          ],
        },
        {
          suggestedAnswer: "Yes. Burning fossil fuels adds greenhouse gases to the atmosphere, which trap heat and warm the planet.",
          content: [
            "Do you think humans can influence the planet's climate? Why or why not?",
          ],
        },
      ],
    },
    vocabulary: {
      words: words,
    },
    gist: {
      videoPlayer: {
        instruction: "Watch the video and answer the question.",
        videoId: "I4EZCy14te0",
        title: "When Will the Next Ice Age Happen?",
      },

      radio: {
        exercise: {
          questions: shuffle([
            {
              question: "What is the main purpose of the video?",
              options: shuffle([
                {
                  option:
                    "To explain how Earth's climate changes over time and what may affect the next Ice Age.",
                  isCorrect: true,
                },
                {
                  option:
                    "To describe the lives of mammoths during the Ice Age.",
                  isCorrect: false,
                },
                {
                  option: "To compare different planets in the Solar System.",
                  isCorrect: false,
                },
                {
                  option: "To explain how volcanoes are formed.",
                  isCorrect: false,
                },
              ]),
            },
          ]),
        },
      },
    },
    details: {
      video: {
        videoId: "I4EZCy14te0",
        title: "When Will the Next Ice Age Happen?",
      },
      questions: [
            {
              time: 34.6,
              question: "What is the Last Glacial Maximum?",
              options: shuffle([
                {
                  option:
                    "The most recent period when huge ice sheets covered large areas of Earth.",
                  isCorrect: true,
                },
                {
                  option: "The hottest period in Earth's history.",
                  isCorrect: false,
                },
                {
                  option: "A future Ice Age.",
                  isCorrect: false,
                },
                { option: "A volcanic event.", isCorrect: false },
              ]),
            },
            {
              time: 69.6,
              question:
                "Which gas is described as a major driver of Earth's climate?",
              options: shuffle([
                { option: "Carbon dioxide", isCorrect: true },
                { option: "Oxygen", isCorrect: false },
                { option: "Nitrogen", isCorrect: false },
                { option: "Hydrogen", isCorrect: false },
              ]),
            },
            {
              time: 91.1,
              question:
                "What causes repeated glacial periods according to the video?",
              options: shuffle([
                {
                  option: "Cycles in Earth's movement around the Sun",
                  isCorrect: true,
                },
                { option: "Earthquakes", isCorrect: false },
                { option: "Ocean pollution", isCorrect: false },
                { option: "Meteor impacts", isCorrect: false },
              ]),
            },
            {
              time: 231,
              question:
                "Why are scientists concerned about rising carbon dioxide levels?",
              options: shuffle([
                {
                  option: "They may accelerate global warming and ice loss.",
                  isCorrect: true,
                },
                {
                  option: "They will create a new Ice Age immediately.",
                  isCorrect: false,
                },
                { option: "They reduce sea levels.", isCorrect: false },
                { option: "They stop Earth's orbit.", isCorrect: false },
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
                "20,000 years ago, Earth was a cold place where ",
                mark("woolly mammoths"),
                " lived.",
              ],
            }),
          ],
          pt: "Há 20.000 anos, a Terra era um lugar frio onde viviam mamutes peludos.",
        },
        {
          en: [
            ...content({
              parts: [
                "Enormous ",
                mark("ice sheets"),
                ", thousands of meters thick, covered parts of North America, Asia, and Europe, a period popularly known as the Ice Age.",
              ],
            }),
          ],
          pt: "Enormes camadas de gelo, com milhares de metros de espessura, cobriam partes da América do Norte, Ásia e Europa, um período popularmente conhecido como Era do Gelo.",
        },
        {
          en: [
            ...content({
              parts: [
                "But ",
                mark("geologists"),
                " call it the ",
                mark("Last Glacial Maximum"),
                ".",
              ],
            }),
          ],
          pt: "Mas os geólogos chamam isso de Último Máximo Glacial.",
        },
        {
          en: [
            ...content({
              parts: [
                answerMark(
                  'This is because it is the most recent era in which ice covered a very extensive area, and "Ice Age" is an informal term without a simple, established definition.',
                  1,
                ),
                " ",
              ],
            }),
          ],
          pt: 'Isso porque é a era mais recente em que o gelo cobriu uma área muito extensa, e "Era do Gelo" é um termo informal sem uma definição simples e estabelecida.',
        },
        {
          en: [
            ...content({
              parts: [
                "Over the last few million years, there have been approximately ten different ",
                mark("glacial periods"),
                ".",
              ],
            }),
          ],
          pt: "Nos últimos milhões de anos, houve aproximadamente dez períodos glaciais diferentes.",
        },
        {
          en: [
            ...content({
              parts: [
                "Throughout Earth's history, the climate has varied greatly.",
              ],
            }),
          ],
          pt: "Ao longo da história da Terra, o clima variou muito.",
        },
        {
          en: [
            ...content({
              parts: [
                "For hundreds of thousands of years, the planet had no ",
                mark("polar ice caps"),
                ".",
              ],
            }),
          ],
          pt: "Por centenas de milhares de anos, o planeta não teve calotas polares.",
        },
        {
          en: [
            ...content({
              parts: [
                "Without this ice, the sea level would be 70 meters higher.",
              ],
            }),
          ],
          pt: "Sem esse gelo, o nível do mar seria 70 metros mais alto.",
        },
        {
          en: [
            ...content({
              parts: [
                "At the other extreme, about 700 million years ago, Earth was almost entirely covered in ice during an event known as Snowball Earth",
              ],
            }),
          ],
          pt: 'No outro extremo, cerca de 700 milhões de anos atrás, a Terra estava quase totalmente coberta de gelo durante um evento conhecido como "Terra Bola de Neve".',
        },
        {
          en: [
            ...content({
              parts: [
                "So, what causes this immense fluctuation in the planet's climate?",
              ],
            }),
          ],
          pt: "Então, o que causa essa imensa flutuação no clima do planeta?",
        },
        {
          en: [
            ...content({
              parts: [
                answerMark(
                  [
                    "One of the main conductors in the atmosphere is ",
                    mark("carbon dioxide"),
                    ", a ",
                    mark("greenhouse gas"),
                    " that traps heat.",
                  ],
                  2,
                ),
              ],
            }),
          ],
          pt: "Um dos principais condutores na atmosfera é o dióxido de carbono, um gás de efeito estufa que retém o calor.",
        },
        {
          en: [
            ...content({
              parts: [
                "Natural processes such as ",
                mark("volcanism"),
                ", natural ",
                mark("chemical weathering"),
                ", and the burning of organic matter can cause enormous differences in ",
                mark("carbon dioxide"),
                " when they continue for millions of years.",
              ],
            }),
          ],
          pt: "Processos naturais como vulcanismo, intemperismo químico natural e queima de matéria orgânica podem causar enormes variações no dióxido de carbono quando continuam por milhões de anos.",
        },
        {
          en: [
            ...content({
              parts: [
                answerMark(
                  [
                    "Over thousands of years, ",
                    mark("carbon dioxide"),
                    " levels have remained relatively low, and repeated ",
                    mark("glacial periods"),
                    " have been caused by cycles of Earth's movement around the Sun.",
                  ],
                  3,
                ),
              ],
            }),
          ],
          pt: "Por milhares de anos, os níveis de dióxido de carbono permaneceram relativamente baixos, e períodos glaciais repetidos foram causados por ciclos do movimento da Terra ao redor do Sol.",
        },
        {
          en: [
            ...content({
              parts: [
                "As the Earth rotates, it ",
                mark("wobbles"),
                " its axis, and these changes in tilt alter the amount of sunlight that reaches each part of the surface.",
              ],
            }),
          ],
          pt: "À medida que a Terra gira, ela oscila em seu eixo, e essas mudanças na inclinação alteram a quantidade de luz solar que atinge cada parte da superfície.",
        },
        {
          en: [
            ...content({
              parts: [
                "These ",
                mark("oscillations"),
                ", combined with the planet's ",
                mark("elliptical orbit"),
                ", cause temperatures to vary depending on whether the ",
                mark("summer solstice"),
                " occurs when Earth is near or far from the Sun.",
              ],
            }),
          ],
          pt: "Essas oscilações, combinadas com a órbita elíptica do planeta, fazem com que as temperaturas variem dependendo se o solstício de verão ocorre quando a Terra está perto ou longe do Sol.",
        },
        {
          en: [
            ...content({
              parts: [
                "Approximately every 100,000 years, these factors align to create cold conditions for the next millennium.",
              ],
            }),
          ],
          pt: "Aproximadamente a cada 100.000 anos, esses fatores se alinham para criar condições frias para o próximo milênio.",
        },
        {
          en: [
            ...content({
              parts: [
                "Cool summers that aren't warm enough to melt the snow cause ice to ",
                mark("accumulate"),
                " year after year.",
              ],
            }),
          ],
          pt: "Verões frescos que não são quentes o suficiente para derreter a neve fazem com que o gelo se acumule ano após ano.",
        },
        {
          en: [
            ...content({
              parts: [
                "This layer of ice produces additional cooling by reflecting more solar energy back into space.",
              ],
            }),
          ],
          pt: "Essa camada de gelo produz resfriamento adicional ao refletir mais energia solar de volta ao espaço.",
        },
        {
          en: [
            ...content({
              parts: [
                "Simultaneously, cooling conditions transfer ",
                mark("carbon dioxide"),
                " from the atmosphere to the ocean, causing further cooling and expansion of glaciers.",
              ],
            }),
          ],
          pt: "Simultaneamente, condições de resfriamento transferem dióxido de carbono da atmosfera para o oceano, causando mais resfriamento e expansão das geleiras.",
        },
        {
          en: [
            ...content({
              parts: [
                "Approximately 20,000 years ago, these trends reversed when changes in Earth's orbit increased summer sunlight and the giant ",
                mark("ice sheets"),
                " began to melt.",
              ],
            }),
          ],
          pt: "Aproximadamente 20.000 anos atrás, essas tendências se inverteram quando mudanças na órbita da Terra aumentaram a luz solar do verão e as grandes camadas de gelo começaram a derreter.",
        },
        {
          en: [
            ...content({
              parts: [
                "Sea levels rose 130 meters and ",
                mark("carbon dioxide"),
                " was released from the ocean back into the atmosphere.",
              ],
            }),
          ],
          pt: "Os níveis do mar subiram 130 metros e o dióxido de carbono foi liberado do oceano de volta para a atmosfera.",
        },
        {
          en: [
            ...content({
              parts: [
                "By analyzing pollen and ",
                mark("marine fossils"),
                ", ",
                mark("geologists"),
                " can tell that temperatures peaked about 6,000 years ago before another change in Earth's orbit caused further cooling.",
              ],
            }),
          ],
          pt: "Analisando pólen e fósseis marinhos, os geólogos podem dizer que as temperaturas atingiram o pico há cerca de 6.000 anos antes que outra mudança na órbita da Terra causasse novo resfriamento.",
        },
        {
          en: [
            ...content({
              parts: ["So, what comes next?"],
            }),
          ],
          pt: "Então, o que vem a seguir?",
        },
        {
          en: [
            ...content({
              parts: [
                "Based on the repetitive cycle seen in the ",
                mark("climate record"),
                ", we normally expect the Earth to continue with ",
                mark("gradual"),
                " cooling for the next few thousand years.",
              ],
            }),
          ],
          pt: "Com base no ciclo repetitivo visto no registro climático, normalmente esperamos que a Terra continue com um resfriamento gradual pelos próximos milhares de anos.",
        },
        {
          en: [
            ...content({
              parts: [
                "However, this cooling reversed about 150 years ago. Why?",
              ],
            }),
          ],
          pt: "No entanto, esse resfriamento se reverteu há cerca de 150 anos. Por quê?",
        },
        {
          en: [
            ...content({
              parts: [
                "The level of ",
                mark("carbon dioxide"),
                " in the atmosphere has been increasing since the 19th century, when the use of ",
                mark("fossil fuels"),
                " increased.",
              ],
            }),
          ],
          pt: "O nível de dióxido de carbono na atmosfera tem aumentado desde o século 19, quando o uso de combustíveis fósseis cresceu.",
        },
        {
          en: [
            ...content({
              parts: [
                "We know this by studying the air bubbles that get trapped in Antarctica.",
              ],
            }),
          ],
          pt: "Sabemos disso estudando as bolhas de ar que ficam presas na Antártida.",
        },
        {
          en: [
            ...content({
              parts: [
                "This increase in ",
                mark("carbon dioxide"),
                " also ",
                mark("coincides"),
                " with a global temperature increase of almost 1°C.",
              ],
            }),
          ],
          pt: "Esse aumento no dióxido de carbono também coincide com um aumento global da temperatura de quase 1°C.",
        },
        {
          en: [
            ...content({
              parts: [
                mark("Ice cores"),
                " and ",
                mark("atmospheric monitoring stations"),
                " show us that ",
                mark("carbon dioxide"),
                " levels are rising rapidly to higher levels than at any point in the last 800,000 years.",
              ],
            }),
          ],
          pt: "Núcleos de gelo e estações de monitoramento atmosférico nos mostram que os níveis de dióxido de carbono estão subindo rapidamente para níveis mais altos do que em qualquer ponto dos últimos 800.000 anos.",
        },
        {
          en: [
            ...content({
              parts: [
                answerMark(
                  [
                    "Computers predict a temperature increase of 1 to 4 °C by 2100, depending on how much additional ",
                    mark("fossil fuels"),
                    " we will use.",
                  ],
                  4,
                ),
              ],
            }),
          ],
          pt: "Computadores preveem um aumento de temperatura de 1 a 4 °C até 2100, dependendo de quanto combustível fóssil adicional usaremos.",
        },
        {
          en: [
            ...content({
              parts: [
                "What does this mean for the ice in Greenland and Antarctica?",
              ],
            }),
          ],
          pt: "O que isso significa para o gelo na Groenlândia e na Antártida?",
        },
        {
          en: [
            ...content({
              parts: [
                "Past climate changes suggest that even a small shift can initiate a melting process that will continue for thousands of years.",
              ],
            }),
          ],
          pt: "Mudanças climáticas passadas sugerem que até mesmo uma pequena mudança pode iniciar um processo de derretimento que continuará por milhares de anos.",
        },
        {
          en: [
            ...content({
              parts: [
                "By studying past climates, scientists learn about what ",
                mark("drives"),
                " the changes in ice that have shaped our planet for millions of years.",
              ],
            }),
          ],
          pt: "Até o final deste século, espera-se que o gelo derretido eleve os níveis do mar entre 30 e 100 cm, o suficiente para impactar várias cidades costeiras e nações insulares.",
        },
        {
          en: [
            ...content({
              parts: [
                "If a warming of 4°C persists for several millennia, sea levels could rise by up to 10 meters.",
              ],
            }),
          ],
          pt: "Se um aquecimento de 4°C persistir por vários milênios, os níveis do mar podem subir até 10 metros.",
        },
        {
          en: [
            ...content({
              parts: [
                "By studying past climates, scientists learn about what drives the changes in ice that have shaped our planet for millions of years.",
              ],
            }),
          ],
          pt: "Estudando climas passados, os cientistas aprendem sobre o que impulsiona as mudanças no gelo que moldaram nosso planeta por milhões de anos.",
        },
        {
          en: [
            ...content({
              parts: [
                "Research suggests that if we act now to reduce ",
                mark("carbon dioxide"),
                " emissions quickly, we still have an opportunity to reduce ice loss and save coastal cities.",
              ],
            }),
          ],
          pt: "Pesquisas sugerem que, se agirmos agora para reduzir rapidamente as emissões de dióxido de carbono, ainda temos a oportunidade de reduzir a perda de gelo e salvar cidades costeiras.",
        },
      ],
    },
    practice: {
      guess: {
        words: shuffle(words),
      },
      guessFillInTheBlanks: {
        instruction:
          "Complete the sentences with the words from the Guess activity.",
        exercise: {
          blocks: shuffle([
            {
              block: [
                { text: "A " },
                { blank: "glacier" },
                { text: " is a large mass of slowly moving ice." },
              ],
              lineBreak: true,
            },
            {
              block: [
                { text: "An " },
                { blank: "ice age" },
                { text: " is marked by extensive ice coverage." },
              ],
              lineBreak: true,
            },
            {
              block: [
                { text: "Earth follows an elliptical " },
                { blank: "orbit" },
                { text: " around the Sun." },
              ],
              lineBreak: true,
            },
            {
              block: [
                { text: "Human activity is accelerating " },
                { blank: "climate change" },
                { text: "." },
              ],
              lineBreak: true,
            },
            {
              block: [
                { text: "The tilt of the " },
                { blank: "earth axis" },
                { text: " affects how sunlight reaches the surface." },
              ],
              lineBreak: true,
            },
            {
              block: [
                { text: "Atmospheric " },
                { blank: "carbon dioxide" },
                { text: " traps heat." },
              ],
              lineBreak: true,
            },
            {
              block: [
                { text: "A marine " },
                { blank: "fossil" },
                { text: " can provide evidence about past climates." },
              ],
              lineBreak: true,
            },
            {
              block: [
                { text: "Global average " },
                { blank: "temperature" },
                { text: " has risen since the nineteenth century." },
              ],
              lineBreak: true,
            },
          ]),
        },
      },
      fillInTheBlanks: {
        instruction: "Fill in the blanks with the correct answer.",
        exercise: {
          blocks: shuffle([
            {
              block: [
                { text: "Earth's climate has undergone immense " },
                { blank: "fluctuation" },
                { text: " throughout its history." },
              ],
              lineBreak: true,
            },
            {
              block: [
                { text: "The planet " },
                { blank: "wobbles" },
                { text: " on its axis as it rotates." },
              ],
              lineBreak: true,
            },
            {
              block: [
                {
                  text: "Changes in axial tilt create long-term climatic ",
                },
                { blank: "oscillations" },
                { text: "." },
              ],
              lineBreak: true,
            },
            {
              block: [
                { text: "Several orbital factors must " },
                { blank: "align" },
                { text: " to produce colder conditions." },
              ],
              lineBreak: true,
            },
            {
              block: [
                { text: "Snow can " },
                { blank: "accumulate" },
                { text: " when summers are too cool to melt it." },
              ],
              lineBreak: true,
            },
          ]),
        },
      },
      unscramble: {
        instruction: "Unscramble the sentences.",
        exercise: {
          items: shuffle([
            {
              prompt:
                "throughout its history / immense fluctuation / Earth's climate / has undergone",
              answer:
                "Earth's climate has undergone immense fluctuation throughout its history.",
            },
            {
              prompt: "on its axis / the planet / as it rotates / wobbles",
              answer: "The planet wobbles on its axis as it rotates.",
            },
            {
              prompt:
                "long-term climatic oscillations / changes in axial tilt / create",
              answer:
                "Changes in axial tilt create long-term climatic oscillations.",
            },
            {
              prompt:
                "to produce colder conditions / must align / several orbital factors",
              answer:
                "Several orbital factors must align to produce colder conditions.",
            },
            {
              prompt:
                "when summers are too cool / snow / to melt it / can accumulate",
              answer:
                "Snow can accumulate when summers are too cool to melt it.",
            },
          ]),
        },
      },
    },
    followUp: {
      list: {
        type: "ol" as const,
        instruction:
          "Complete the tasks. Distinguish explanation from evaluation and cite information from the video.",
        items: [
          {
            suggestedAnswer:
              "Changes in Earth’s orbit and tilt alter the summer sunlight in the north, ice sheets then grow or melt, and carbon dioxide amplifies the change.",
            content: [
              "Synthesize how orbital cycles, ice cover, and carbon dioxide interact in the video's explanation of glacial periods.",
            ],
          },
          {
            suggestedAnswer:
              "The natural cycle works over tens of thousands of years, while human emissions change the climate within decades. Keeping the two apart avoids blaming current warming on the natural cycle.",
            content: [
              "Distinguish the natural climate cycle described in the video from the influence of human emissions. Why is this distinction important?",
            ],
          },
          {
            suggestedAnswer:
              "The next ice age is tens of thousands of years away and depends on orbital cycles, so it cannot cancel the warming that human emissions cause now. The misunderstanding is that a natural cycle could remove the extra carbon dioxide from the atmosphere.",
            content: [
              "Evaluate the implications of the video's explanation for the claim that a future ice age will solve current global warming. Address one possible misunderstanding.",
            ],
          },
        ],
      },
    },
  },
};
