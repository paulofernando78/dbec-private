import {
  type ContentToken,
  type ContentValue,
  type RichContent,
} from "@/helpers/content";

export type AudiobookImage = {
  localMedia?: string;
  r2?: string;
  imageAlt?: string;
};

export type AudiobookBlock =
  | {
      text: string | ContentToken | readonly ContentValue[];
      r2?: never;
    }
  | (AudiobookImage & { r2: string; text?: never });

export type AudiobookQuestionOption = {
  option: string;
  isCorrect?: boolean;
};

export type AudiobookQuestion = {
  question: string;
  options: readonly AudiobookQuestionOption[];
};

export type AudiobookRetellCard = {
  img: string;
  alt?: string;
  summary: string;
};

export type AudiobookRetell = {
  cards: readonly AudiobookRetellCard[];
};

/** Palavra ou grupo de linking sounds dentro da frase. */
export type AudiobookSentenceSegment = {
  /** Texto falado: uma palavra ou um grupo, como "take a look". O catálogo de linking sounds aplica `underline` automaticamente. */
  text: string | RichContent;
  /**
   * Transcrição fonética (IPA) opcional, exibida junto do texto no player de
   * repetição — por exemplo, "/ˈfiːlɪks/" para o nome "Felix".
   */
  phonetics?: string;
  /**
   * Início do segmento no MP3 da frase, em segundos. Opcional: os trechos
   * tocam o próprio MP3 (dicionário ou falas conectadas) e podem ser
   * autorados sem tempos.
   */
  start?: number;
  /** Palavras que formam o grupo quando o segmento é um linking sound. */
  words?: readonly string[];
  kind?: "word" | "linking";
  /**
   * MP3s manuais do grupo: um por versão gravada na coleção de falas
   * conectadas. Sem ele, o grupo usa a coleção de falas conectadas.
   */
  audio?: readonly string[];
};

/** Grupo de linking sounds da frase, exibido com `underline(...)` do RichInlineContent. */
export type AudiobookLinkingSound = {
  text: string | RichContent;
  /** MP3s manuais do grupo: um por versão gravada na coleção de falas conectadas. */
  audio?: readonly string[];
};

/** Uma frase do parágrafo com o MP3 que o aluno repete. */
export type AudiobookSentence = {
  text: string;
  /** Marca o início de um novo parágrafo no texto derivado das frases. */
  newParagraph?: boolean;
  /** Tradução em português exibida abaixo dos segmentos, quando houver. */
  translation?: string;
  /** Versão rápida (coelho e fala corrida da página) na raiz da seção. */
  audio: string;
  /** Versão lenta (tartaruga) em `{section}/sentence-by-sentence/`. */
  slowAudio?: string;
  /** Segmentos manuais para destacar palavras e linking sounds. */
  segments?: readonly AudiobookSentenceSegment[];
  /** Linking sounds tocados em botões próprios, separados das palavras. */
  linkingSounds?: readonly AudiobookLinkingSound[];
};

export type AudiobookSection = AudiobookImage & {
  id: string;
  title: string;
  timestamp?: string;
  prose?: string | readonly AudiobookBlock[];
  /** Frases do parágrafo para o player de repetição abaixo do texto. */
  sentences?: readonly AudiobookSentence[];
  questions?: readonly (string | AudiobookQuestion)[];
  answers?: readonly string[];
  retell?: AudiobookRetell;
  footnotes?: readonly string[];
  mediaPosition?: "left" | "right" | "top" | "bottom";
  localAudio?: string;
  r2Audio?: string;
};

// Starter
import { newZealandAdventure } from "./starter/a-new-zealand-adventure";
import { flyingHome } from "./starter/flying-home";
import { marcelAndTheShakespeareLetters } from "./beginner/marcel-and-the-shakespeare-letters";
import { marcelAndTheMonaLisa } from "./starter/marcel-and-the-mona-lisa";
import { marcelAndTheWhiteStar } from "./starter/marcel-and-the-white-star";
import { newspaperChase } from "./starter/newspaper-chase";
import { simonAndTheSpy } from "./starter/simon-and-the-spy";
import { theBigBagMistake } from "./starter/the-big-bag-mistake";
import { theFireboy } from "./starter/the-fireboy";
import { theLastPhoto } from "./starter/the-last-photo";
import { theLeopardAndTheLighthouse } from "./starter/the-leopard-and-the-lighthouse";
import { thePearlGirl } from "./starter/the-pearl-girl";
import { theTroyStone } from "./starter/the-troy-stone";
import { theWhiteOryx } from "./starter/the-white-oryx";
import { tinkersIsland } from "./starter/tinkers-island";
import { whoWantsToBeAStar } from "./starter/who-wants-to-be-a-star";

// Beginner
import { motherTeresa } from "./beginner/mother-teresa";
import { theAdventuresOfTomSawyer } from "./beginner/the-adventures-of-tom-sawyer";

// Elementary
import { aliceInWonderland } from "./elementary/alice-in-wonderland";
import { donQuixote } from "./elementary/don-quixote";
import { mobyDick } from "./elementary/moby-dick";
import { projectOmega } from "./elementary/project-omega";
import { robinHood } from "./elementary/robin-hood";
import { treasureIsland } from "./elementary/treasure-island";

// Pre-intermediate
import { hamlet } from "./pre-intermediate/hamlet";
import { piratesOfCaribbeanAtWorldsEnd } from "./pre-intermediate/pirates-of-caribbean-at-worlds-end";

// Lower-intermediate

// Intermediate
import { gladiator } from "./intermediate/gladiator";

// Upper-intermediate

// Advanced
import { braveNewWorld } from "./advanced/brave-new-world";

const withSectionAudioPaths = <
  T extends {
    slug: string;
    title: string;
    sections: readonly {
      id: string;
      title: string;
      localAudio?: string;
      r2Audio?: string;
      sentences?: readonly unknown[];
    }[];
  },
>(
  audiobook: T,
  level:
    | "starter"
    | "beginner"
    | "elementary"
    | "pre-intermediate"
    | "low-intermediate"
    | "intermediate"
    | "upper-intermediate"
    | "advanced" = "starter",
  audioVersion?: number,
) => ({
  ...audiobook,
  level,
  mediaFolder: `skills/listening/audiobooks/${level}/${audiobook.slug}`,
  sections: audiobook.sections.map((section) => {
    // Seções com frases não têm um MP3 único de fala corrida: ela é montada
    // com os clipes `sentence-N.mp3` na raiz da seção (os mesmos do coelho),
    // enquanto a tartaruga fica em `{section}/sentence-by-sentence/`. Só as
    // seções sem frases (por exemplo Summary) têm um MP3 próprio na raiz do livro.
    const hasSentences =
      Array.isArray(section.sentences) && section.sentences.length > 0;
    const audioKey = hasSentences
      ? undefined
      : `skills/listening/audiobooks/${level}/${audiobook.slug}/${section.id}.mp3`;

    return {
      ...section,
      localAudio:
        section.localAudio ??
        (audioKey ? `local-media/audio/${audioKey}` : undefined),
      r2Audio:
        section.r2Audio ??
        (audioKey
          ? `/media/audio/${audioKey}${audioVersion ? `?v=${audioVersion}` : ""}`
          : undefined),
    };
  }),
});

export const audiobooks = {
  // Starter
  // v=1: o áudio destes livros foi apagado para ser regerado com a voz de
  // audiobook, então a URL precisa mudar para o cache antigo ser descartado.
  [newZealandAdventure.slug]: withSectionAudioPaths(
    newZealandAdventure,
    "starter",
    2,
  ),
  [flyingHome.slug]: withSectionAudioPaths(flyingHome, "starter", 1),
  [marcelAndTheMonaLisa.slug]: withSectionAudioPaths(
    marcelAndTheMonaLisa,
    "starter",
    1,
  ),
  [marcelAndTheWhiteStar.slug]: withSectionAudioPaths(marcelAndTheWhiteStar),
  [newspaperChase.slug]: withSectionAudioPaths(newspaperChase),
  [simonAndTheSpy.slug]: withSectionAudioPaths(simonAndTheSpy),
  [theBigBagMistake.slug]: withSectionAudioPaths(theBigBagMistake),
  [theFireboy.slug]: withSectionAudioPaths(theFireboy),
  [theLastPhoto.slug]: withSectionAudioPaths(theLastPhoto),
  [theLeopardAndTheLighthouse.slug]: withSectionAudioPaths(
    theLeopardAndTheLighthouse,
  ),
  [thePearlGirl.slug]: withSectionAudioPaths(thePearlGirl),
  [theTroyStone.slug]: withSectionAudioPaths(theTroyStone),
  [theWhiteOryx.slug]: withSectionAudioPaths(theWhiteOryx),
  [tinkersIsland.slug]: withSectionAudioPaths(tinkersIsland),
  [whoWantsToBeAStar.slug]: withSectionAudioPaths(whoWantsToBeAStar),

  // Beginner
  [marcelAndTheShakespeareLetters.slug]: withSectionAudioPaths(
    marcelAndTheShakespeareLetters,
    "beginner",
  ),
  [motherTeresa.slug]: withSectionAudioPaths(motherTeresa, "beginner"),
  [theAdventuresOfTomSawyer.slug]: withSectionAudioPaths(
    theAdventuresOfTomSawyer,
    "beginner",
  ),

  // Elementary
  [treasureIsland.slug]: withSectionAudioPaths(treasureIsland, "elementary"),
  [aliceInWonderland.slug]: withSectionAudioPaths(
    aliceInWonderland,
    "elementary",
  ),
  [donQuixote.slug]: withSectionAudioPaths(donQuixote, "elementary", 2),
  [mobyDick.slug]: withSectionAudioPaths(mobyDick, "elementary"),
  [projectOmega.slug]: withSectionAudioPaths(projectOmega, "elementary"),
  [robinHood.slug]: withSectionAudioPaths(robinHood, "elementary"),

  // Pre-intermediate
  [hamlet.slug]: withSectionAudioPaths(hamlet, "pre-intermediate"),
  [piratesOfCaribbeanAtWorldsEnd.slug]: withSectionAudioPaths(
    piratesOfCaribbeanAtWorldsEnd,
    "pre-intermediate",
  ),

  // Intermediate
  [gladiator.slug]: withSectionAudioPaths(gladiator, "intermediate"),

  // Upper-intermediate

  // Advanced
  [braveNewWorld.slug]: withSectionAudioPaths(braveNewWorld, "advanced"),
};

export type AudiobookSlug = keyof typeof audiobooks;

export const audiobookPreview = {
  slug: newZealandAdventure.slug,
  audioSectionId: "summary",
} as const;

export const availableAudiobookSlugs: ReadonlySet<AudiobookSlug> = new Set([
  // Starter
  "a-new-zealand-adventure",
  "flying-home",
  "marcel-and-the-mona-lisa",
  "marcel-and-the-shakespeare-letters",
  "marcel-and-the-white-star",
  "newspaper-chase",
  "simon-and-the-spy",
  "the-big-bag-mistake",
  "the-fireboy",
  "the-last-photo",
  "the-leopard-and-the-lighthouse",
  "the-pearl-girl",
  "the-troy-stone",
  "the-white-oryx",
  "tinkers-island",
  "who-wants-to-be-a-star",

  // Beginner
  motherTeresa.slug,
  theAdventuresOfTomSawyer.slug,

  // Elementary
  treasureIsland.slug,
  aliceInWonderland.slug,
  donQuixote.slug,
  mobyDick.slug,
  projectOmega.slug,
  robinHood.slug,

  // Pre-Intermediate
  hamlet.slug,
  piratesOfCaribbeanAtWorldsEnd.slug,

  // Lower-Intermediate

  // Intermediate
  gladiator.slug,

  // Upper-Intermediate

  // Advanced
  braveNewWorld.slug,
]);
