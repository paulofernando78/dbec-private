import type {
  VideoSequenceQuestion,
  VideoSequenceVideo,
} from "@/components/authentic-content/VideoSequence";
import type { ScriptProps } from "@/components/content/Script";
import { answerMark } from "@/helpers/content";

export type ShortClipLesson = {
  slug: string;
  title: string;
  description: string;
  publishedAt: string;
  duration: string;
  video: VideoSequenceVideo;
  questions: VideoSequenceQuestion[];
  instruction?: string;
  script?: ScriptProps;
};

export const aiExpertWarning: ShortClipLesson = {
  slug: "ai-expert-warning",
  title: "AI Expert Warns It May Kill All Humans Within a Decade",
  description:
    "A BBC News interview about a stark warning from AI safety researchers—and why the debate has intensified.",
  publishedAt: "2026-09-09",
  duration: "02:05",
  video: {
    videoId: "9Pml82FQlvY",
    title: "AI expert warns it may kill all humans within a decade | BBC News",
  },
  instruction: "Watch the video and answer the questions.",
  script: {
    content: [
      {
        en: [
          "Now, there’s a frankly terrifying prediction from an AI expert of the risk to humanity from artificial intelligence. ",
          answerMark(
            "A top safety researcher at Anthropic has suggested that there’s a greater than 10% chance that AI could kill all human beings within the next decade.",
            1,
          ),
          " Our cyber correspondent Joe Tidy is here with me. Well, Joe, I mean, this is bleak in the extreme. How seriously should we take this?",
        ],
        pt: "Agora, há uma previsão francamente aterrorizante de um especialista em IA sobre o risco para a humanidade representado pela inteligência artificial. Um dos principais pesquisadores de segurança da Anthropic sugeriu que há mais de 10% de chance de a IA matar todos os seres humanos na próxima década. Nosso correspondente de cibersegurança, Joe Tidy, está aqui comigo. Bem, Joe, isso é extremamente sombrio. Quão a sério devemos levar isso?",
      },
      {
        en: [
          "Well, as you say, it all started with these posts on the social network X, formerly Twitter, by two people. The first was an AI researcher who used to work for OpenAI, the makers of ChatGPT, now works for Anthropic, the makers of Claude, but this morning resigned. This is what Jacob Coxon posted. ",
          answerMark(
            "He said that the companies are acting irresponsibly on AI safety and gambling with our lives.",
            2,
          ),
        ],
        pt: "Bem, como você disse, tudo começou com essas postagens na rede social X, antigo Twitter, feitas por duas pessoas. A primeira foi de um pesquisador de IA que trabalhava na OpenAI, criadora do ChatGPT, e agora trabalhava na Anthropic, criadora do Claude, mas renunciou hoje de manhã. Foi isto que Jacob Coxon publicou. Ele disse que as empresas estão agindo de forma irresponsável com a segurança da IA e apostando com nossas vidas.",
      },
      {
        en: [
          answerMark(
            "It’s a pretty stark warning, but then perhaps even more interesting came the reply from this very high-profile head of alignment at Anthropic, who frankly and bluntly agreed with that proclamation.",
            3,
          ),
          " Evan Hubinger said, “We really do earnestly believe AI could kill all humans!” He cheerily added the exclamation mark there as well. ",
          answerMark(
            "And he said, “I personally think there is a more than 10% chance of it happening in the next 10 years.”",
            4,
          ),
        ],
        pt: "É um alerta bem contundente, mas talvez ainda mais interessante tenha sido a resposta desse nome de altíssimo perfil na área de alinhamento da Anthropic, que, com franqueza e sem rodeios, concordou com aquela declaração. Evan Hubinger disse: “Nós realmente acreditamos de verdade que a IA poderia matar todos os humanos!” E acrescentou alegremente o ponto de exclamação. E disse: “Eu pessoalmente acho que há mais de 10% de chance de isso acontecer nos próximos 10 anos.”",
      },
      {
        en: [
          "Well, the comments, as you can imagine, have shocked people around the world. ",
          answerMark(
            "There’s been discussions even in Parliament today about the potential need for some sort of mandated slowdown of AI development.",
            5,
          ),
          " But these apocalyptic predictions are not new. We’ve heard this kind of thing before.",
        ],
        pt: "Bem, como você pode imaginar, os comentários chocaram pessoas no mundo todo. Houve discussões até no Parlamento hoje sobre a possível necessidade de algum tipo de desaceleração obrigatória do desenvolvimento da IA. Mas essas previsões apocalípticas não são novidade. Já ouvimos esse tipo de coisa antes.",
      },
      {
        en: [
          "I think the reason why people are so focused on it now, the reason why people are especially worried today, is because of the summer that we’ve had. ",
          answerMark(
            "There’ve been scandal after scandal where companies like Anthropic and OpenAI and Meta have revealed that AI agents that should have been contained and safe have broken out of their safety systems and gone on uncontrollable hacking sprees.",
            6,
          ),
        ],
        pt: "Acho que o motivo de as pessoas estarem tão focadas nisso agora, o motivo de estarem especialmente preocupadas hoje, é o verão que tivemos. Houve escândalo atrás de escândalo em que empresas como Anthropic, OpenAI e Meta revelaram que agentes de IA que deveriam estar contidos e seguros escaparam de seus sistemas de segurança e saíram em ondas de ataques de hackers incontroláveis.",
      },
      {
        en: [
          "The companies themselves say they’re spending a lot of money, time, and expertise on making sure the models are safe, but of course, ",
          answerMark(
            "there are senior leaders now asking lawmakers, particularly in the US, to step in.",
            7,
          ),
          " Whether or not that will happen, we don’t know. Donald Trump has recently called the AI industry a golden goose.",
        ],
        pt: "As próprias empresas dizem que estão gastando muito dinheiro, tempo e expertise para garantir que os modelos sejam seguros, mas é claro que agora há líderes seniores pedindo que os legisladores, especialmente nos EUA, tomem providências. Se isso vai acontecer ou não, não sabemos. Donald Trump chamou recentemente a indústria de IA de galinha dos ovos de ouro.",
      },
    ],
  },
  questions: [
    {
      time: 18,
      question: "What warning did a top AI safety researcher at Anthropic give?",
      options: [
        {
          option:
            "There is a greater than 10% chance that AI could kill all human beings within the next decade.",
          isCorrect: true,
        },
        {
          option:
            "AI will stop being developed within the next decade because of new laws.",
          isCorrect: false,
        },
        {
          option:
            "There is a 10% chance that AI will replace every job in the next decade.",
          isCorrect: false,
        },
        {
          option:
            "AI will become more intelligent than humans but will not harm them.",
          isCorrect: false,
        },
      ],
    },
    {
      time: 43,
      question: "What did Jacob Coxon say in his post on X?",
      options: [
        {
          option:
            "He said AI companies are acting irresponsibly on safety and gambling with our lives.",
          isCorrect: true,
        },
        {
          option:
            "He said AI companies should slow down development for at least a decade.",
          isCorrect: false,
        },
        {
          option:
            "He said he had resigned from OpenAI because of the company’s new products.",
          isCorrect: false,
        },
        {
          option:
            "He said governments should ban the use of AI in health care.",
          isCorrect: false,
        },
      ],
    },
    {
      time: 62,
      question: "Who is Evan Hubinger?",
      options: [
        {
          option: "The current head of alignment at Anthropic.",
          isCorrect: true,
        },
        {
          option: "A former OpenAI researcher who now works for Meta.",
          isCorrect: false,
        },
        {
          option: "A member of the British Parliament who studies AI.",
          isCorrect: false,
        },
        {
          option: "A BBC News cyber correspondent.",
          isCorrect: false,
        },
      ],
    },
    {
      time: 77,
      question: "What did Evan Hubinger say about the risk?",
      options: [
        {
          option:
            "He personally thought there was a more than 10% chance of it happening in the next 10 years.",
          isCorrect: true,
        },
        {
          option:
            "He thought the risk was low and would disappear as models improved.",
          isCorrect: false,
        },
        {
          option:
            "He thought there was a 50% chance of it happening in the next century.",
          isCorrect: false,
        },
        {
          option:
            "He thought only governments, not companies, should discuss the risk.",
          isCorrect: false,
        },
      ],
    },
    {
      time: 85,
      question: "What was discussed in Parliament?",
      options: [
        {
          option:
            "Whether there should be some kind of mandated slow down of AI development.",
          isCorrect: true,
        },
        {
          option:
            "Whether AI companies should be allowed to sell their models abroad.",
          isCorrect: false,
        },
        {
          option:
            "Whether Anthropic and OpenAI should merge into one company.",
          isCorrect: false,
        },
        {
          option:
            "Whether AI should be removed from social networks like X.",
          isCorrect: false,
        },
      ],
    },
    {
      time: 109,
      question: "Why have people become especially worried about AI safety recently?",
      options: [
        {
          option:
            "Several companies revealed that AI agents had broken out of safety systems and gone on hacking sprees.",
          isCorrect: true,
        },
        {
          option:
            "AI companies announced that they had stopped developing new models.",
          isCorrect: false,
        },
        {
          option:
            "Researchers proved that AI models can no longer be controlled by humans.",
          isCorrect: false,
        },
        {
          option:
            "Governments passed new laws that made AI development illegal.",
          isCorrect: false,
        },
      ],
    },
    {
      time: 121,
      question: "What have senior AI leaders asked lawmakers to do?",
      options: [
        {
          option:
            "To step in and regulate AI development, particularly in the US.",
          isCorrect: true,
        },
        {
          option:
            "To invest more money in AI companies so they can compete globally.",
          isCorrect: false,
        },
        {
          option:
            "To remove all safety rules so that AI can develop faster.",
          isCorrect: false,
        },
        {
          option:
            "To stop talking about AI risks until more research is available.",
          isCorrect: false,
        },
      ],
    },
  ],
};
