import { useState } from "react";

import { LanguageVariantControls } from "@/components/ui/LanguageVariantControls";
import type { RichContent } from "@/helpers/content";

export type EverydaySentence = string | RichContent;

export function useEverydayLanguage() {
  const [showPortuguese, setShowPortuguese] = useState(true);
  return { showPortuguese, setShowPortuguese };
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
