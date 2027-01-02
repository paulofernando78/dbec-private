import { levels } from "@/data/learn/course";
import { authenticContentTedEdLessons } from "@/data/learn/ted-ed/ted-ed-lessons-card-data";
import { authenticContentsTedEdRoutes } from "@/data/learn/ted-ed";
import { shortClipLessons, shortClipsPath } from "@/data/learn/short-clips";
import { lessonRegistry } from "@/data/learn/course/lesson-registry";
import businessOneLessons from "@/data/language/expressions/business-1/business-1-search.generated.json";
import {
  businessTwoGroups,
  businessTwoPath,
} from "@/data/language/expressions/business-2/business-two";
import { gamesLucasArtsCardData } from "@/data/content/games/old-pc-games/lucas-arts/games-lucas-arts-card-data";
import { gamesSierraCardData } from "@/data/content/games/old-pc-games/sierra/games-sierra-card-data";
import { links } from "@/data/nav-bar-links";
import { audiobooks } from "@/data/skills/listening/audiobooks/index";
import { listeningLevels } from "@/data/skills/listening/audiobooks/levels";
import { albumId, bands } from "@/data/content/songs";

import type { SearchItem } from "./types";

// O índice inteiro é montado uma vez, no escopo do módulo. Ele só é importado
// quando o modal de busca abre (import dinâmico), então este trabalho não entra
// no carregamento inicial da página.

const ignoredContentKeys = new Set([
  "audio",
  "component",
  "href",
  "image",
  "poster",
  "src",
  "video",
]);

const extractText = (
  value: unknown,
  seen = new WeakSet<object>(),
): string[] => {
  if (typeof value === "string") return [value];
  if (value == null || typeof value !== "object") return [];
  if (seen.has(value)) return [];
  seen.add(value);

  if (Array.isArray(value)) {
    return value.flatMap((item) => extractText(item, seen));
  }

  return Object.entries(value).flatMap(([key, item]) =>
    ignoredContentKeys.has(key) ? [] : extractText(item, seen),
  );
};

const cleanText = (parts: readonly string[]) =>
  parts.join(" ").replace(/\s+/g, " ").trim();

// Páginas sem fonte automática (nenhum registro lista estas rotas) precisam
// entrar aqui à mão. Para as demais, a descrição daqui sobrescreve a da navbar.
const pageItems: readonly SearchItem[] = [
  {
    title: "Course (A1-C1)",
    category: "Learn",
    description: "English courses from A1 to C1.",
    href: "/course/a1",
    keywords: "levels lessons units",
  },
  {
    title: "TED-Ed",
    category: "Learn",
    description: "Authentic videos and real-world topics.",
    href: "/authentic-content",
    keywords: "authentic content",
  },
  {
    title: "Travel",
    category: "Learn · Specific purposes",
    description: "English for common travel situations.",
    href: "/travel",
  },
  {
    title: "Job Interviews",
    category: "Learn · Specific purposes",
    description:
      "Perguntas e respostas para entrevistas de emprego, com notas em português.",
    href: "/job-interviews",
    keywords:
      "jobs work interview perguntas respostas entrevista emprego currículo salário",
  },
  {
    title: "Audiobooks",
    category: "Skills · Listening",
    description: "Practice listening with graded stories.",
    href: "/audiobooks",
    keywords: "audio books listening",
  },
  {
    title: "Vocabulary",
    category: "Language",
    description:
      "Vocabulário: palavras parecidas, expressões e falsos cognatos.",
    href: "/vocabulary",
    keywords: "vocabulary vocabulário palavras",
  },
  {
    title: "Qual usar?",
    category: "Language · Vocabulary",
    description: "Commonly confused English words.",
    href: "/vocabulary/qual-usar",
    keywords: "vocabulary which one palavras parecidas",
  },
  {
    title: "Como se diz?",
    category: "Language · Vocabulary",
    description: "Como dizer em inglês expressões e palavras do português.",
    href: "/vocabulary/como-se-diz",
  },
  {
    title: "Como se diz “acabar” em inglês?",
    category: "Language · Vocabulary · Como se diz?",
    description: "Entenda quando usar finish, end ou run out of.",
    href: "/vocabulary/como-se-diz/acabar",
  },
  {
    title: "Como se diz “miolo” em inglês?",
    category: "Language · Vocabulary · Como se diz?",
    description: "Entenda quando usar core, crumb, text block, marrow ou brains.",
    href: "/vocabulary/como-se-diz/miolo",
  },
  {
    title: "Phrasal Verbs",
    category: "Language",
    description:
      "Os phrasal verbs mais comuns com explicações, exemplos e áudio.",
    href: "/phrasal-verbs",
    keywords:
      "phrasal verbs get up wake up turn on turn off look for find out run out of give up look after put off call off",
  },
  {
    title: "Grammar",
    category: "Language",
    description: "English grammar forms and structures.",
    href: "/grammar/present-perfect",
  },
  {
    title: "Phonetics",
    category: "Language",
    description: "English vowel and consonant sounds.",
    href: "/pronunciation/phonetics",
    keywords: "pronunciation sounds",
  },
  {
    title: "Connected Speech",
    category: "Language · Pronunciation",
    description: "How sounds connect across words in spoken English.",
    href: "/pronunciation/connected-speech",
  },
  {
    title: "Songs",
    category: "Content",
    description: "Learn English through songs.",
    href: "/songs",
  },
  {
    title: "Games",
    category: "Content",
    description: "Learn and explore through games.",
    href: "/games",
  },
  {
    title: "CEFR",
    category: "Page",
    description: "The Common European Framework of Reference.",
    href: "/cefr",
  },
  {
    title: "Accept vs. Except",
    category: "Vocabulary",
    description: "Aprenda a distinguir “aceitar” de “exceto”.",
    href: "/vocabulary/accept-vs-except",
    keywords: "aceitar exceto excluir",
  },
  {
    title: "Hear vs. Listen",
    category: "Vocabulary",
    description: "Receiving a sound versus paying attention to it.",
    href: "/vocabulary/hear-vs-listen",
    keywords: "ouvir escutar sound",
  },
  {
    title: "Speak vs. Say vs. Tell",
    category: "Vocabulary",
    description: "Speaking and giving information.",
    href: "/vocabulary/speak-vs-say-vs-tell",
    keywords: "falar dizer contar",
  },
  {
    title: "Quick vs. Fast",
    category: "Vocabulary",
    description: "Short duration versus high speed.",
    href: "/vocabulary/quick-vs-fast",
    keywords: "quickly fastly rápido velocidade",
  },
  {
    title: "Frozen vs. Frostbite",
    category: "Vocabulary",
    description: "Being frozen versus an injury caused by extreme cold.",
    href: "/vocabulary/frozen-vs-frostbite",
    keywords: "frostbitten congelado frio lesão",
  },
  {
    title: "Stative and Dynamic Verbs",
    category: "Grammar",
    description:
      "Verbos de estado e verbos de ação: quando usar simple present ou present progressive.",
    href: "/grammar/stative-dynamic-verbs",
    keywords:
      "stative dynamic verbs verbos de estado ação simple present present progressive",
  },
  {
    title: "Future Forms",
    category: "Grammar",
    description: "Will, be going to, and the present continuous.",
    href: "/grammar/future-forms",
    keywords: "will going to future futuro",
  },
  {
    title: "Maybe vs. May be",
    category: "Grammar",
    description: "An adverb versus the modal may followed by be.",
    href: "/grammar/modal-verbs",
    keywords: "perhaps might possibility possibilidade",
  },
  {
    title: "Who and What Questions",
    category: "Grammar",
    description: "Subject and object questions with who and what.",
    href: "/grammar/who-and-what-questions",
    keywords:
      "who what questions do does did auxiliar sujeito objeto perguntas",
  },
  {
    title: "Prepositions",
    category: "Grammar",
    description: "In, on, at, since, for and common mistakes.",
    href: "/grammar/prepositions",
    keywords: "preposition preposições preposicao tempo lugar duração",
  },
  {
    title: "Collocations",
    category: "Grammar",
    description:
      "Common word combinations like make a decision and heavy rain.",
    href: "/grammar/collocations",
    keywords: "collocation colocações colocacoes combinações make do take have",
  },
  {
    title: "Punctuation",
    category: "Grammar",
    description: "How commas change the meaning of a sentence.",
    href: "/grammar/punctuation",
    keywords: "punctuation pontuação pontuacao comma vírgula virgula",
  },
  {
    title: "Passive Voice",
    category: "Grammar",
    description: "Be + past participle.",
    href: "/grammar/passive-voice",
    keywords: "passive voice voz passiva past participle",
  },
];

const businessExpressionItems: readonly SearchItem[] = businessOneLessons.map(
  ({ lesson, title, terms }) => ({
    title: `Lesson ${lesson} · ${title}`,
    category: "Language · Expressions · Business 1",
    description: terms.join(" · "),
    fullText: terms.join(" "),
    href: `/expressions/business/lesson-${lesson}`,
  }),
);

const pageItemHrefs = new Set(pageItems.map(({ href }) => href));

// O cadeado é definido em `nav-bar-links.ts`. A chave é o href, e não o item,
// para valer também quando a mesma página entra no índice por outra fonte.
const lockedHrefs = new Set(
  links.flatMap((item) =>
    "group" in item
      ? item.children.flatMap((child) =>
          ("subgroup" in child ? child.children : [child])
            .filter((link) => link.locked)
            .map(({ href }) => href),
        )
      : item.locked
        ? [item.href]
        : [],
  ),
);

const navigationItems: SearchItem[] = links
  .flatMap((item) =>
    "group" in item
      ? item.children.flatMap((child) =>
          ("subgroup" in child ? child.children : [child]).map(
            ({ label, href }) => ({
              title: label,
              category:
                "subgroup" in child
                  ? `${item.group} · ${child.subgroup}`
                  : item.group,
              description: "",
              href,
            }),
          ),
        )
      : [],
  )
  .filter(({ href }) => !pageItemHrefs.has(href));

const musicItems: SearchItem[] = bands.flatMap((band) => {
  const bandPath = `/songs/${band.slug}`;
  const albums = new Map(
    band.songs.map(({ album, year }) => [
      albumId(album, year),
      { album, year },
    ]),
  );

  return [
    {
      title: band.name,
      category: "Songs · Artist",
      description: band.description ?? "",
      href: bandPath,
    },
    ...Array.from(albums, ([id, { album, year }]) => ({
      title: album,
      category: "Songs · Album",
      description: `${band.name} · ${year}`,
      href: `${bandPath}/albums/${id}`,
    })),
    ...band.songs.map((song) => ({
      title: song.title,
      category: "Songs · Track",
      description: `${band.name} · ${song.album}`,
      href: `${bandPath}/${song.slug}`,
    })),
  ];
});

const audiobookItems: SearchItem[] = listeningLevels.flatMap((level) =>
  level.titles
    .filter(({ slug }) => Object.hasOwn(audiobooks, slug))
    .map(({ slug, title, description }) => ({
      title,
      category: `Audiobooks · ${level.title}`,
      description,
      href: `/audiobooks/${slug}`,
    })),
);

const gameItems: SearchItem[] = [
  ...Object.values(gamesSierraCardData),
  ...Object.values(gamesLucasArtsCardData),
].map(({ label, description, href }) => ({
  title: label,
  category: "Games",
  description,
  href,
}));

const businessTwoItems: SearchItem[] = businessTwoGroups.flatMap(
  ({ entries }) =>
    entries.map(({ slug, title, content }) => ({
      title,
      category: "Language · Expressions · Business 2",
      description: content?.context ?? "",
      keywords: cleanText(extractText(content)),
      href: `${businessTwoPath}/${slug}`,
    })),
);

const authenticContentItems: readonly SearchItem[] =
  authenticContentTedEdLessons.map((lesson) => ({
    title: lesson.label,
    category: "Authentic Content · TED-Ed",
    description: lesson.description,
    href: lesson.href,
    keywords: [
      lesson.objective,
      lesson.usefulLanguage,
      lesson.vocabulary,
      lesson.skills,
      lesson.finalTask,
      lesson.date,
    ].join(" "),
  }));

const shortClipItems: readonly SearchItem[] = shortClipLessons.map(
  (lesson) => ({
    title: lesson.title,
    category: "Authentic Content · Short Clips",
    description: lesson.description,
    href: `${shortClipsPath}/${lesson.slug}`,
    keywords: lesson.questions
      .map((question) =>
        typeof question.question === "string" ? question.question : "",
      )
      .join(" "),
  }),
);

const courseItems: readonly SearchItem[] = Object.values(levels).flatMap(
  (level) =>
    level.units.flatMap((unit) => [
      {
        title: `${level.code} · Unit ${unit.number}: ${unit.title}`,
        category: "Course unit",
        description: unit.description,
        href: `/course/${level.slug}`,
        keywords: `${level.name} ${level.subtitle}`,
      },
      // As duas aulas reais; o 3º item de `unit.lessons` é o checkpoint, que não
      // tem página própria.
      ...unit.lessons.slice(0, 2).map((lesson, index) => ({
        title: lesson.title,
        category: `${level.code} · Unit ${unit.number} · Lesson ${index + 1}`,
        description: lesson.description,
        href: `/course/${level.slug}/unit/${unit.number}/lesson/${index + 1}`,
        keywords: `${unit.title} ${unit.description}`,
      })),
    ]),
);

const courseStepItems: readonly SearchItem[] = Object.entries(lessonRegistry)
  .filter(([key]) => /^(a1|a2|a2-b1|b1|b2|c1|travel)\//.test(key))
  .flatMap(([key, lesson]) => {
    const [level, unit, lessonNumber] = key.split("/");

    return lesson.steps.map((step) => {
      const fullText = cleanText([
        lesson.unit.title,
        lesson.lesson.title,
        step.label,
        ...extractText(step),
      ]);

      return {
        title: lesson.lesson.title,
        category: `${level.toUpperCase()} · Unit ${unit} · ${step.label}`,
        description: fullText,
        fullText,
        href: `${level === "travel" ? "/travel" : `/course/${level}`}/unit/${unit}/lesson/${lessonNumber}/${step.slug}`,
      };
    });
  });

// As chaves de `sections` não são o slug da página: quem manda é `lessonSteps`
// em `app/routes/authentic-content/builder.tsx`. Só duas não são kebab-case.
const authenticStepSlugOverrides: Record<string, string> = {
  // O script é renderizado dentro do passo "details".
  script: "details",
  // A seção `followUp` é o passo "follow-up-discussion".
  followUp: "follow-up-discussion",
};

// `beforeWatching` → `before-watching`.
const toStepSlug = (section: string) =>
  authenticStepSlugOverrides[section] ??
  section.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();

const authenticStepItems: readonly SearchItem[] = Object.entries(
  authenticContentsTedEdRoutes,
).flatMap(([slug, lesson]) => {
  const card = authenticContentTedEdLessons.find(
    (item) => item.href === `/authentic-content/ted-ed/${slug}`,
  );
  const title = card?.label ?? slug;

  return Object.entries(lesson.sections).map(([section, content]) => {
    const stepSlug = toStepSlug(section);
    const fullText = cleanText([title, section, ...extractText(content)]);

    return {
      title,
      category: `Authentic Content · ${stepSlug.replaceAll("-", " ")}`,
      description: fullText,
      fullText,
      href: `/authentic-content/ted-ed/${slug}/${stepSlug}`,
    };
  });
});

export const searchIndex: readonly SearchItem[] = [
  ...pageItems,
  ...navigationItems,
  ...musicItems,
  ...audiobookItems,
  ...gameItems,
  ...businessExpressionItems,
  ...businessTwoItems,
  ...authenticContentItems,
  ...authenticStepItems,
  ...shortClipItems,
  ...courseItems,
  ...courseStepItems,
].map((item) =>
  lockedHrefs.has(item.href) ? { ...item, locked: true } : item,
);
