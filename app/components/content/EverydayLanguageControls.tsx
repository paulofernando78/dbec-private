import { useState } from "react";

import { LanguageVariantControls, type EnglishVariant } from "@/components/ui/LanguageVariantControls";

export function useEverydayLanguage() {
  const [accent, setAccent] = useState<EnglishVariant>("us");
  const [showPortuguese, setShowPortuguese] = useState(false);
  return { accent, setAccent, showPortuguese, setShowPortuguese };
}

export function everydaySentence(sentence: string, accent: EnglishVariant) {
  if (accent === "us") return sentence;
  return sentence.replace(/\bpants\b/g, "trousers").replace(/\bsneakers\b/g, "trainers");
}

export function EverydayLanguageControls({
  accent,
  setAccent,
  showPortuguese,
  setShowPortuguese,
}: ReturnType<typeof useEverydayLanguage>) {
  return (
    <LanguageVariantControls
      variant={accent}
      onVariantChange={setAccent}
      showPortuguese={showPortuguese}
      onPortugueseChange={setShowPortuguese}
      className="mb-4"
      />
  );
}
