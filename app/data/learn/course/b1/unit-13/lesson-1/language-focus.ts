import type { LanguageFocusData } from "../../../lesson-step-types";
import { bold } from "@/helpers/content";

export const languageFocus = {
  type: "language-focus",
  slug: "language-focus",
  label: "Language focus",
  instruction: "Use past modals to explain past events with different degrees of certainty.",
  items: [
    [
      ["He ", bold("must have fallen"), " asleep."],
      "Use must have plus the past participle for an explanation you believe is almost certain.",
      "Have is reduced after the modal: must've fallen.",
      "must have + past participle",
      undefined,
      "Ele deve ter adormecido.",
    ],
    [
      ["He ", bold("must not have heard"), " the doorbell."],
      "Use must not have when you are almost certain something did not happen.",
      "Not remains clear and is not contracted or reduced.",
      "must not have + past participle",
      undefined,
      "Ele não deve ter ouvido a campainha.",
    ],
    [
      ["She ", bold("may have gone"), " out. / She ", bold("might have gone"), " out."],
      "Use may have or might have for a possible explanation of a past event.",
      "Have is normally reduced after may or might.",
      "may / might have + past participle",
      undefined,
      "Ela pode ter saído.",
    ],
    [
      ["He ", bold("could have had"), " an emergency."],
      "Use could have to introduce another possible past explanation.",
      "Reduce have and stress the important content word.",
      "could have + past participle",
      undefined,
      "Ele pode ter tido uma emergência.",
    ],
    [
      ["He ", bold("couldn't have forgotten"), " about it. / He ", bold("can't have forgotten"), " about it."],
      "Use couldn't have or can't have when you believe a past explanation is impossible.",
      "Have is reduced; the negative modal carries the meaning.",
      "couldn't / can't have + past participle",
      undefined,
      "É impossível que ele tenha esquecido disso.",
    ],
    [
      ["They may have ", bold("taken the wrong exit"), " or ", bold("misunderstood the directions"), "."],
      "Use vocabulary for possible causes and evidence when you explain a past event.",
      "Stress the possible cause and keep have reduced.",
      "take the wrong exit · misunderstand the directions · road closure · breakdown · heavy traffic · witness · alibi",
      undefined,
      "Eles podem ter pegado a saída errada ou entendido mal as instruções.",
    ],
  ],
} satisfies LanguageFocusData;
