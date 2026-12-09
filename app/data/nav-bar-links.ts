import type { ElementType } from "react";
import {
  CircleUserRound,
  BookOpenCheck,
  Gamepad2,
  Grid3x3,
  Monitor,
  Plane,
  ListTodo,
  Briefcase,
  BookMarked,
  MessageSquareQuote,
  Music2,
  Headphones,
  Landmark,
} from "lucide-react";

export type NavLinkItem = {
  href: string;
  label: string;
  icon?: ElementType;
  locked?: boolean;
};

export type NavGroup = {
  group: string;
  children: Array<NavLinkItem | NavSubgroup>;
};

export type NavSubgroup = {
  subgroup: string;
  children: NavLinkItem[];
};

export type NavItem = NavLinkItem | NavGroup;

export const links: NavItem[] = [
  
  // LEARN
  {
    group: "learn (start here)",
    children: [
      // COURSES
      {
        subgroup: "course",
        children: [
          {
            href: "/course/a1",
            label: "a1 beginner",
            icon: BookOpenCheck,
          },
          {
            href: "/course/a2",
            label: "a2 elementary",
            icon: BookOpenCheck,
          },
          {
            href: "/course/a2-b1",
            label: "a2-b1 pre-intermediate",
            icon: BookOpenCheck,
          },
          {
            href: "/course/b1",
            label: "b1 intermediate",
            icon: BookOpenCheck,
          },
          {
            href: "/course/b2",
            label: "b2 upper-intermediate",
            icon: BookOpenCheck,
          },
          {
            href: "/course/c1",
            label: "c1 advanced",
            icon: BookOpenCheck,
          },
        ],
      },
      // SPECIFIC PURPOSES
      {
        subgroup: "specific purposes",
        children: [
          {
            href: "/everyday-activities",
            label: "everyday activities",
            icon: ListTodo,
          },
          {
            href: "/travel",
            label: "travel english (A2+)",
            icon: Plane,
          },
          {
            href: "/job-interviews",
            label: "job interviews",
            icon: Briefcase,
          },
        ],
      },
      // AUTHENTIC CONTENT
      {
        subgroup: "authentic content",
        children: [
          {
            href: "/authentic-content",
            label: "TED-Ed (B2+)",
            icon: BookOpenCheck,
          },
        ],
      },
    ],
  },
  // SKILLS
  {
    group: "Skills",
    children: [
      // LISTENING
      {
        subgroup: "listening",
        children: [
          // AUDIOBOOKS
          {
            href: "/audiobooks",
            label: "audiobooks",
            icon: Headphones,
          },
          // KPPC Radio (CA - PA)
          {
            href: "https://www.kpcc.org/listen",
            label: "kpcc radio (pasadena – ca)",
            icon: Headphones,
          },
          // BBC WORLD SERVICE
          {
            href: "https://www.bbc.co.uk/sounds/play/live:bbc_world_service",
            label: "bbc world service",
            icon: Headphones,
          },
        ],
      },
    ],
  },
  // LANGUAGE
  {
    group: "language",
    children: [
      // VOCABULARY
      {
        subgroup: "vocabulary",
        children: [
          { href: "/vocabulary", label: "qual usar?", icon: BookMarked },
          {
            href: "/vocabulary/como-se-diz",
            label: "como se diz?",
            icon: BookMarked,
          },
          {
            href: "/vocabulary/reference/false-cognates",
            label: "falsos cognatos",
            icon: BookMarked,
          },
          {
            href: "/vocabulary/reference/homophones-homographs-homonyms",
            label: "homó (-fonos/-grafos/-nimos)",
            icon: BookMarked,
          },
        ],
      },
      // WORD FORMATION
      {
        subgroup: "formação de palavras",
        children: [
          {
            href: "/grammar/prefixes-suffixes",
            label: "prefixos e sufixos",
            icon: BookMarked,
          },
          {
            href: "/grammar/latin-plurals",
            label: "plurais latinos",
            icon: BookMarked,
          },
        ],
      },
      // VERN TENSES
      {
        subgroup: "verb tenses",
        children: [
          {
            href: "/grammar/simple-present",
            label: "simple present",
            icon: BookMarked,
          },
          {
            href: "/grammar/future-forms",
            label: "will & going to",
            icon: BookMarked,
          },
          {
            href: "/grammar/present-continuous",
            label: "present progressive",
            icon: BookMarked,
          },
          {
            href: "/grammar/present-perfect",
            label: "present perfect",
            icon: BookMarked,
          },
          {
            href: "/grammar/present-perfect-progressive",
            label: "present perfect progressive",
            icon: BookMarked,
          },
          {
            href: "/grammar/past-perfect",
            label: "past perfect",
            icon: BookMarked,
          },
          {
            href: "/grammar/past-perfect-progressive",
            label: "past perfect progressive",
            icon: BookMarked,
          },
        ],
      },
      // GRAMMAR STRUCTURES
      {
        subgroup: "grammar structures",
        children: [
          {
            href: "/grammar/relative-pronouns",
            label: "relative pronouns",
            icon: BookMarked,
          },
          {
            href: "/grammar/comparatives",
            label: "comparatives",
            icon: BookMarked,
          },
          {
            href: "/grammar/superlatives",
            label: "superlatives",
            icon: BookMarked,
          },
          {
            href: "/grammar/so-too",
            label: "so / too",
            icon: BookMarked,
          },
          {
            href: "/grammar/there-is-there-are",
            label: "there is / there are",
            icon: BookMarked,
          },
          {
            href: "/grammar/who-and-what-questions",
            label: "who and what questions",
            icon: BookMarked,
          },
          {
            href: "/grammar/conditionals",
            label: "conditionals",
            icon: BookMarked,
          },
          {
            href: "/grammar/modal-verbs",
            label: "modal verbs",
            icon: BookMarked,
          },
          {
            href: "/grammar/prepositions",
            label: "prepositions",
            icon: BookMarked,
          },
          { href: "/grammar/to-vs-for", label: "to vs. for", icon: BookMarked },
          {
            href: "/grammar/collocations",
            label: "collocations",
            icon: BookMarked,
          },
          {
            href: "/grammar/punctuation",
            label: "punctuation",
            icon: BookMarked,
          },
          {
            href: "/grammar/passive-voice",
            label: "passive voice",
            icon: BookMarked,
          },
        ],
      },
      // PRONUCIATION
      {
        subgroup: "pronunciation",
        children: [
          {
            href: "/pronunciation/phonetics",
            label: "phonetics",
            icon: BookMarked,
          },
          {
            href: "/pronunciation/word-stress",
            label: "word stress",
            icon: BookMarked,
          },
          {
            href: "/pronunciation/linking-sounds",
            label: "linking sounds",
            icon: BookMarked,
          },
          {
            href: "/pronunciation/accents",
            label: "accents",
            icon: BookMarked,
          },
          {
            href: "/pronunciation/sites",
            label: "sites",
            icon: BookMarked,
          },
        ],
      },
      // EXPRESSIONS
      {
        subgroup: "expressions",
        children: [
          {
            href: "/expressions/business",
            label: "business 1",
            icon: MessageSquareQuote,
          },
          {
            href: "/expressions/business-2",
            label: "business 2",
            icon: MessageSquareQuote,
          },
          {
            href: "/expressions/everyday-1",
            label: "everyday 1",
            icon: MessageSquareQuote,
          },
          {
            href: "/expressions/everyday-2",
            label: "everyday 2",
            icon: MessageSquareQuote,
          },
          {
            href: "/expressions/everyday-3",
            label: "everyday 3",
            icon: MessageSquareQuote,
          },
        ],
      },
    ],
  },
  // CONTET
  {
    group: "content",
    children: [
      // SONGS
      { href: "/songs", label: "songs", icon: Music2 },
      // CULTURE
      {
        subgroup: "culture",
        children: [
          { href: "/culture/history", label: "history", icon: Landmark },
        ],
      },
      // GAMES
      {
        subgroup: "games",
        children: [
          { href: "/games/uno", label: "UNO", icon: Gamepad2 },
          { href: "/games/draw", label: "Draw & Guess", icon: Gamepad2 },
          { href: "/games/scramble", label: "Scramble", icon: Grid3x3 },
          { href: "/games", label: "old PC games", icon: Monitor },
        ],
      },
    ],
  },
];
