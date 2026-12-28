import type {
  VideoSequenceQuestion,
  VideoSequenceVideo,
} from "@/components/authentic-content/VideoSequence";

export type ShortVideoLesson = {
  slug: string;
  title: string;
  description: string;
  publishedAt: string;
  duration: string;
  video: VideoSequenceVideo;
  questions: VideoSequenceQuestion[];
  instruction?: string;
};

export const aiExpertWarning: ShortVideoLesson = {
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
