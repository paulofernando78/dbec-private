import type { Philosopher } from "./types";
import { socrates } from "./socrates";
import { plato } from "./plato";
import { aristotle } from "./aristotle";
import { epicurus } from "./epicurus";
import { cicero } from "./cicero";
import { lucretius } from "./lucretius";
import { seneca } from "./seneca";
import { epictetus } from "./epictetus";
import { marcusAurelius } from "./marcus-aurelius";

export const greekPhilosophers: readonly Philosopher[] = [
  socrates,
  plato,
  aristotle,
  epicurus,
];

export const romanPhilosophers: readonly Philosopher[] = [
  cicero,
  lucretius,
  seneca,
  epictetus,
  marcusAurelius,
];

export const philosophers: readonly Philosopher[] = [
  ...greekPhilosophers,
  ...romanPhilosophers,
];

export function findPhilosopher(slug: string | undefined) {
  return philosophers.find((philosopher) => philosopher.slug === slug);
}

export const philosophersIndex = {
  title: "Philosophers",
  href: "/culture/history/philosophers",
  description: {
    en: "Greek and Roman philosophers and what they said, in English and Portuguese.",
    pt: "Filósofos gregos e romanos e o que disseram, em inglês e em português.",
  },
} as const;
