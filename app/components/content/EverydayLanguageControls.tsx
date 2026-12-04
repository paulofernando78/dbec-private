import { useState } from "react";

import {
  LanguageVariantControls,
  type EnglishVariant,
} from "@/components/ui/LanguageVariantControls";
import type { RichContent } from "@/helpers/content";

export type EverydaySentence = string | RichContent;

const localizeText = (text: string, accent: EnglishVariant) =>
  accent === "us"
    ? text
    : text
        .replace(/\bpants\b/g, "trousers")
        .replace(/\bsneakers\b/g, "trainers");

export function useEverydayLanguage() {
  const [accent, setAccent] = useState<EnglishVariant>("us");
  const [showPortuguese, setShowPortuguese] = useState(false);
  return { accent, setAccent, showPortuguese, setShowPortuguese };
}

export function everydaySentence(
  sentence: EverydaySentence,
  accent: EnglishVariant,
) {
  if (typeof sentence === "string") return localizeText(sentence, accent);
  return sentence
    .map((part) =>
      localizeText(typeof part === "string" ? part : (part.part ?? ""), accent),
    )
    .join("");
}

export function everydaySentenceContent(
  sentence: EverydaySentence,
  accent: EnglishVariant,
): EverydaySentence {
  if (typeof sentence === "string") return localizeText(sentence, accent);
  return sentence.map((part) =>
    typeof part === "string"
      ? localizeText(part, accent)
      : {
          ...part,
          part:
            part.part === undefined
              ? undefined
              : localizeText(part.part, accent),
        },
  );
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
