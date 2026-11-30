import type { LanguageFocusData } from "../../../lesson-step-types";
import { bold } from "@/helpers/content";

export const languageFocus = {
  type: "language-focus",
  slug: "language-focus",
  label: "Language focus",
  supportLanguage: "pt-BR",
  instruction:
    "Discuss advertising strategies, evaluate the ethics of marketing practices, and support opinions about consumer behaviour using verbs in the subjunctive and vocabulary for marketing techniques.",
  items: [
    [
      [
        "It is ",
        bold("essential that sponsored content be identified"),
        " clearly enough for audiences to recognize it.",
      ],
      "After It is essential that, the verb takes the base form even in the present: be identified, not is identified. The sentence presents clear labelling as a requirement rather than a preference.",
      "Stress essential and recognize, keep that weak, and link content be.",
      "It is essential/vital/important that + subject + base verb · passive: be + past participle",
      undefined,
      "É essencial que o conteúdo patrocinado seja identificado com clareza suficiente para que o público o reconheça.",
      "Subjunctive after impersonal expressions",
    ],
    [
      [
        "The committee ",
        bold("recommended that advertisers disclose"),
        " how personal data shapes individual offers.",
      ],
      "Recommend that + base verb reports a formal suggestion. Disclose means make information public rather than keep it hidden.",
      "Stress recommended and disclose, and pause after advertisers.",
      "recommend/insist/propose/demand that + subject + base verb · disclose + noun",
      undefined,
      "O comité recomendou que os anunciantes divulguem como os dados pessoais moldam as ofertas individuais.",
      "Subjunctive after verbs of recommendation",
    ],
    [
      [
        "The campaign ",
        bold("subtly implies"),
        " that responsible consumers ",
        bold("ought to replace"),
        " perfectly functional products.",
      ],
      "Imply means suggest without stating directly. Ought to replace presents the replacement as a duty, which is what makes the message feel manipulative.",
      "Stress subtly /ˈsʌtli/ and functional, and keep ought to weak: /ˈɔːt tə/.",
      "imply that + clause · ought to + base verb · perfectly functional + noun",
      undefined,
      "A campanha sugere sutilmente que consumidores responsáveis deveriam substituir produtos perfeitamente funcionais.",
      "Implied messages",
    ],
    [
      [
        "Effective marketing ",
        bold("need not be manipulative"),
        ", but its persuasive methods should ",
        bold("remain open to scrutiny"),
        ".",
      ],
      "Need not be means it is not necessarily so; must not be would forbid it completely. Open to scrutiny means available to be questioned and examined.",
      "Stress effective and scrutiny, and make the contrast between need not and should audible.",
      "need not + base verb (no obligation) vs must not (prohibition) · remain + adjective · open to + noun",
      undefined,
      "O marketing eficaz não precisa ser manipulador, mas seus métodos persuasivos devem permanecer abertos ao escrutínio.",
      "Degrees of obligation",
    ],
    [
      [
        "Consumers increasingly ",
        bold("insist that influencers disclose"),
        " paid partnerships rather than bury them in hashtags.",
      ],
      "Insist that + base verb shows a firm demand. Bury them in hashtags means hide the disclosure among many other tags.",
      "Stress insist and disclose, and link rather than before the contrast.",
      "insist that + subject + base verb · disclose + noun · rather than + base verb",
      undefined,
      "Os consumidores exigem cada vez mais que os influenciadores divulguem parcerias pagas em vez de escondê-las entre hashtags.",
      "Subjunctive after verbs of recommendation",
    ],
    [
      [
        bold("Targeted advertising"),
        " can feel helpful when it reflects a genuine need and intrusive when it simply follows you around.",
      ],
      "Targeted advertising is advertising aimed at people selected from their data. Intrusive means entering private space in an unwelcome way.",
      "Stress targeted and intrusive, and pause before each when-clause.",
      "targeted advertising / targeted ads · feel + adjective · when + present for general cases",
      undefined,
      "A publicidade segmentada pode parecer útil quando reflete uma necessidade real e invasiva quando simplesmente te segue por toda parte.",
      "Marketing techniques",
    ],
  ],
} satisfies LanguageFocusData;
