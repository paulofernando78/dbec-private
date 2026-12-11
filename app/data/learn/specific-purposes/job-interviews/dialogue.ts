import type { JobInterviewDialogueLine } from "./types";

export const jobInterviewOpening: JobInterviewDialogueLine[] = [
  {
    speaker: "Interviewer",
    text: "Hi, thanks for coming in. I’m Ana, the hiring manager. Did you find the office okay?",
    translation:
      "Olá, obrigada por vir. Eu sou a Ana, gestora responsável pela contratação. Você encontrou o escritório sem problemas?",
  },
  {
    speaker: "Candidate",
    text: "Yes, thank you. The directions were very clear. It’s nice to meet you.",
    translation:
      "Sim, obrigado. As instruções eram bem claras. Prazer em conhecê-la.",
  },
  {
    speaker: "Interviewer",
    text: "Great. Can I get you some water before we start?",
    translation: "Ótimo. Posso trazer um pouco de água antes de começarmos?",
  },
  {
    speaker: "Candidate",
    text: "Yes, please. Thank you.",
    translation: "Sim, por favor. Obrigado.",
  },
];

export const jobInterviewClosing: JobInterviewDialogueLine[] = [
  {
    speaker: "Interviewer",
    text: "Thank you for your time. We’ll review everything and get back to you by Friday.",
    translation:
      "Obrigada pelo seu tempo. Vamos revisar tudo e retornar até sexta-feira.",
  },
  {
    speaker: "Candidate",
    text: "Thank you for the opportunity. I really enjoyed our conversation. I look forward to hearing from you.",
    translation:
      "Obrigado pela oportunidade. Gostei muito da nossa conversa. Aguardo notícias.",
  },
  {
    speaker: "Interviewer",
    text: "Do you have any questions about the next steps?",
    translation: "Você tem alguma pergunta sobre as próximas etapas?",
  },
  {
    speaker: "Candidate",
    text: "Not for now. You’ve answered my main questions. Thank you again, and have a great day.",
    translation:
      "No momento, não. Você respondeu às minhas principais perguntas. Obrigado novamente e tenha um ótimo dia.",
  },
];
