export type JobInterviewQuestion = {
  question: string;
  focus: string;
  answers: string[];
  tip?: string;
};

export const jobInterviewQuestions: JobInterviewQuestion[] = [
  {
    question: "Tell me about yourself.",
    focus:
      "A short professional summary: who you are, what you do well and why you are here.",
    answers: [
      "I’m a customer service professional with four years of experience in retail. I enjoy helping people solve problems and staying calm under pressure. I’m now looking for a role where I can use those skills with a larger team.",
      "I studied business administration and I’ve spent the last three years working in sales support. I’m organised, comfortable with numbers and I like improving processes. I’d like to grow into a role with more responsibility.",
    ],
    tip: "Keep it under two minutes and connect your experience to the job.",
  },
  {
    question: "Why do you want to work here?",
    focus:
      "Your motivation for this company and this role, not only for any job.",
    answers: [
      "I’ve used your products for years and I like how you focus on quality. This role would let me combine my experience in logistics with a company whose values I share.",
      "Your team is known for its strong training programme, and I want to learn from experienced people while contributing my skills in customer care.",
    ],
    tip: "Mention something specific about the company, not only the salary or the location.",
  },
  {
    question: "What are your greatest strengths?",
    focus:
      "Two or three qualities that matter for this position, supported by examples.",
    answers: [
      "I’m reliable and well organised. In my last job I managed the weekly schedule for a team of twelve and we reduced missed shifts by half.",
      "I communicate clearly and stay calm in difficult situations. When a customer complained about a late delivery, I listened, found a solution and kept the client.",
    ],
    tip: "Choose strengths that appear in the job advertisement and prove them with a short example.",
  },
  {
    question: "What is your greatest weakness?",
    focus:
      "An honest weakness and the concrete steps you are taking to improve it.",
    answers: [
      "I used to find it hard to delegate because I wanted everything to be perfect. I’ve learned to divide tasks clearly and check progress without doing everything myself.",
      "My English speaking is still improving. I practise every week and I now lead short meetings with international clients.",
    ],
    tip: "Choose a real weakness, then explain what you are doing to improve it.",
  },
  {
    question: "Why did you leave your last job?",
    focus:
      "A calm, positive reason that explains your career decision.",
    answers: [
      "I had learned a lot, but there was no chance to grow. I’m looking for a role where I can take on new responsibilities and keep developing.",
      "My company restructured and my position was removed. I left on good terms and I’m now ready for a new challenge.",
    ],
    tip: "Stay positive. Avoid criticising your former manager or company.",
  },
  {
    question: "Where do you see yourself in five years?",
    focus:
      "Ambition that fits the role and shows you want to grow with the company.",
    answers: [
      "I’d like to be an expert in this field, and perhaps lead a small team. In five years I hope to have deeper knowledge and more responsibility here.",
      "I want to keep learning and take on bigger projects. I see myself growing with the company rather than changing companies every year.",
    ],
    tip: "You don’t need to name a specific job title. Focus on skills and contribution.",
  },
  {
    question: "Why should we hire you?",
    focus:
      "The main reasons you fit the position, connected to the company’s needs.",
    answers: [
      "I have the technical skills you listed and three years of experience in a similar role. I also learn quickly, so I can start contributing in the first weeks.",
      "You need someone who can work with clients and solve problems calmly. That is exactly what I do best, and I can bring examples from my previous job.",
    ],
    tip: "Connect your answer to the needs described in the job advertisement.",
  },
  {
    question: "Tell me about a difficult situation and how you handled it.",
    focus:
      "A real example that shows how you think, communicate and solve problems.",
    answers: [
      "A supplier sent the wrong materials two days before a deadline. I contacted other suppliers, kept the team informed and we delivered on time. I learned to prepare a backup plan.",
      "Two colleagues disagreed about a project. I asked each person to explain their concerns, found the part they agreed on and helped them split the work.",
    ],
    tip: "Use the STAR method: situation, task, action and result.",
  },
  {
    question: "What are your salary expectations?",
    focus:
      "A realistic range based on the role, your experience and the market.",
    answers: [
      "Based on my experience and the responsibilities of the role, I’m looking for a salary in the range of X to Y. I’m open to discussing the complete package.",
      "I’d like to understand the salary range for this position. My priority is a fair offer that matches the role and my experience.",
    ],
    tip: "Research the market first, give a range and remember benefits, training and holidays.",
  },
  {
    question: "Do you have any questions for us?",
    focus:
      "Your chance to show interest and to check whether the job is right for you.",
    answers: [
      "Yes. What would success look like in the first six months? And how does the team usually give feedback?",
      "Could you tell me more about the training and the next steps in the process?",
    ],
    tip: "Always prepare two or three questions before the interview.",
  },
];
