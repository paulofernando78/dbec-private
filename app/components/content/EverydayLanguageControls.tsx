import { useState, type Dispatch, type SetStateAction } from "react";

import { LanguageVariantControls } from "@/components/ui/LanguageVariantControls";
import type { RichContent } from "@/helpers/content";

export type EverydaySentence = string | RichContent;

export function useEverydayLanguage() {
  const [showPortuguese, setShowPortuguese] = useState(true);
  return { showPortuguese, setShowPortuguese };
}

export type EverydayLanguage = ReturnType<typeof useEverydayLanguage>;

/** Tradução independente para cada passo da lesson. */
export function useEverydayLanguageBySlug(defaultValue = true) {
  const [values, setValues] = useState<Record<string, boolean>>({});

  return (slug: string): EverydayLanguage => {
    const showPortuguese = values[slug] ?? defaultValue;
    const setShowPortuguese: Dispatch<SetStateAction<boolean>> = (value) => {
      setValues((previous) => {
        const current = previous[slug] ?? defaultValue;
        const next = typeof value === "function" ? value(current) : value;
        return previous[slug] === next ? previous : { ...previous, [slug]: next };
      });
    };

    return { showPortuguese, setShowPortuguese };
  };
}

export function everydaySentence(sentence: EverydaySentence) {
  if (typeof sentence === "string") return sentence;
  return sentence
    .map((part) => (typeof part === "string" ? part : (part.part ?? "")))
    .join("");
}

export function everydaySentenceContent(
  sentence: EverydaySentence,
): EverydaySentence {
  return sentence;
}

export function EverydayLanguageControls({
  showPortuguese,
  setShowPortuguese,
  className = "mb-4",
}: ReturnType<typeof useEverydayLanguage> & { className?: string }) {
  return (
    <LanguageVariantControls
      showPortuguese={showPortuguese}
      onPortugueseChange={setShowPortuguese}
      className={className}
    />
  );
}
