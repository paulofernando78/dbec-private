import type { GrammarTopic } from "./types";

export type GrammarTopicSection = {
  kind: "usage" | "warning" | "quick-rule";
  slug: string;
  title: string;
  index?: number;
};

export const grammarQuickRuleSlug = "regra-rapida";

export function slugifyGrammarTitle(title: string) {
  return title
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function getGrammarTopicSections(
  topic: Pick<GrammarTopic, "usages" | "warnings">,
): GrammarTopicSection[] {
  const usedSlugs = new Map<string, number>();
  const uniqueSlug = (base: string) => {
    const count = usedSlugs.get(base) ?? 0;
    usedSlugs.set(base, count + 1);
    return count === 0 ? base : `${base}-${count + 1}`;
  };

  return [
    ...topic.usages.map((usage, index) => ({
      kind: "usage" as const,
      slug: uniqueSlug(slugifyGrammarTitle(usage.title)),
      title: usage.title,
      index,
    })),
    ...(topic.warnings ?? []).map((warning, index) => ({
      kind: "warning" as const,
      slug: uniqueSlug(slugifyGrammarTitle(warning.title)),
      title: warning.title,
      index,
    })),
    {
      kind: "quick-rule" as const,
      slug: grammarQuickRuleSlug,
      title: "Regra rápida",
    },
  ];
}

export function findGrammarTopicSection(
  topic: Pick<GrammarTopic, "usages" | "warnings">,
  slug: string,
) {
  return getGrammarTopicSections(topic).find((section) => section.slug === slug);
}
