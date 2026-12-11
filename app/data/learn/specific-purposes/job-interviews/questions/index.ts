import type { JobInterviewQuestion } from "../types";

import { tellMeAboutYourself } from "./01-tell-me-about-yourself";
import { whyDoYouWantToWorkHere } from "./02-why-do-you-want-to-work-here";
import { greatestStrengths } from "./03-greatest-strengths";
import { greatestWeakness } from "./04-greatest-weakness";
import { whyDidYouLeave } from "./05-why-did-you-leave";
import { fiveYears } from "./06-five-years";
import { whyShouldWeHireYou } from "./07-why-should-we-hire-you";
import { difficultSituation } from "./08-difficult-situation";
import { salaryExpectations } from "./09-salary-expectations";
import { questionsForUs } from "./10-questions-for-us";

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
