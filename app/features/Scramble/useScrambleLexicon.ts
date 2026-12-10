import { useEffect, useState } from "react";

import type { WordIndex } from "../../../shared/scramble/index.mjs";

export function useScrambleLexicon(enabled = true) {
  const [lexicon, setLexicon] = useState<WordIndex | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!enabled) return;
    let active = true;

    import("../../../shared/scramble/standard-lexicon.mjs")
      .then((module) => {
        if (active) setLexicon(module.createStandardLexicon());
      })
      .catch(() => {
        if (active) {
          setError("The course dictionary could not be loaded. Try again.");
        }
      });

    return () => {
      active = false;
    };
  }, [enabled]);

  return { lexicon, error };
}
