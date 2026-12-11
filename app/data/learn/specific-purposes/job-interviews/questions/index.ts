import type { JobInterviewQuestion } from "../types";

import { tellMeAboutYourself } from "./1.tell-me-about-yourself";
import { whyDoYouWantToWorkHere } from "./2.why-do-you-want-to-work-here";
import { greatestStrengths } from "./3.greatest-strengths";
import { greatestWeakness } from "./4.greatest-weakness";
import { whyDidYouLeave } from "./5.why-did-you-leave";
import { fiveYears } from "./6.five-years";
import { whyShouldWeHireYou } from "./7.why-should-we-hire-you";
import { difficultSituation } from "./8.difficult-situation";
import { salaryExpectations } from "./9.salary-expectations";
import { questionsForUs } from "./10.questions-for-us";

export const jobInterviewQuestions: JobInterviewQuestion[] = [
  tellMeAboutYourself,
  whyDoYouWantToWorkHere,
  greatestStrengths,
  greatestWeakness,
  whyDidYouLeave,
  fiveYears,
  whyShouldWeHireYou,
  difficultSituation,
  salaryExpectations,
  questionsForUs,
];
