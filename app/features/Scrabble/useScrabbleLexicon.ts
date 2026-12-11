import { useEffect, useState } from "react";

import type { WordIndex } from "../../../shared/scrabble/index.mjs";

export function useScrabbleLexicon(enabled = true) {
  const [lexicon, setLexicon] = useState<WordIndex | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!enabled) return;
    let active = true;

    import("../../../shared/scrabble/standard-lexicon.mjs")
      .then((module) => {
        if (active) setLexicon(module.createStandardLexicon());
      })
      .catch(() => {
        if (active) {
          setError("The English word list could not be loaded. Try again.");
        }
      });

    return () => {
      active = false;
    };
  }, [enabled]);

  return { lexicon, error };
}
