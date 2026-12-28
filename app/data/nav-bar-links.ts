import type { ElementType } from "react";
import {
  Grid3x3,
  Monitor,
  Plane,
  ListTodo,
  Briefcase,
  BookMarked,
  Music2,
  Headphones,
  Landmark,
  Brush,
  PlayingCardsFan,
} from "lucide-react";
import { featuredShortVideoHref } from "@/data/learn/short-videos";

export type NavLinkItem = {
  href: string;
  label: string;
  icon?: ElementType;
  locked?: boolean;
  /** Separa este item do bloco anterior na navbar. */
  divider?: boolean;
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
            icon: BookMarked,
          },
          {
            href: "/course/a2",
            label: "a2 elementary",
            icon: BookMarked,
          },
          {
            href: "/course/a2-b1",
            label: "a2-b1 pre-intermediate",
            icon: BookMarked,
          },
          {
            href: "/course/b1",
            label: "b1 intermediate",
            icon: BookMarked,
          },
          {
            href: "/course/b2",
            label: "b2 upper-intermediate",
            icon: BookMarked,
          },
          {
            href: "/course/c1",
            label: "c1 advanced",
            icon: BookMarked,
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
            href: featuredShortVideoHref,
            label: "short videos (B2+)",
            icon: BookMarked,
          },
          {
            href: "/authentic-content",
            label: "TED-Ed (B2+)",
            icon: BookMarked,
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
        href: "/vocabulary",
        label: "vocabulary",
        icon: BookMarked,
      },
      // WORD FORMATION
      {
        href: "/grammar/collections/word-formation",
        label: "formação de palavras",
        icon: BookMarked,
      },
      // PHRASAL VERBS
      {
        href: "/phrasal-verbs",
        label: "phrasal verbs",
        icon: BookMarked,
      },
      // VERB TENSES
      {
        href: "/grammar/collections/verb-tenses",
        label: "verb tenses",
        icon: BookMarked,
      },
      // GRAMMAR STRUCTURES
      {
        href: "/grammar/collections/grammar-structures",
        label: "grammar structures",
        icon: BookMarked,
      },
      // PRONUCIATION
      {
        href: "/pronunciation",
        label: "pronunciation",
        icon: BookMarked,
      },
      // EXPRESSIONS
      {
        href: "/expressions",
        label: "expressions",
        icon: BookMarked,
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
          { href: "/games/uno", label: "UNO", icon: PlayingCardsFan },
          { href: "/games/draw", label: "Draw & Guess", icon: Brush },
          { href: "/games/scrabble", label: "Scrabble", icon: Grid3x3 },
          { href: "/games", label: "old PC games", icon: Monitor },
        ],
      },
    ],
  },
];
