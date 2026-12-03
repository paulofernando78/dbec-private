import { useEffect, useState } from "react";

import { normalizeDictionaryTerm, rankDictionaryMatches } from "@/search/query";
import {
  loadDictionarySearchSpace,
  type DictionaryDefinition,
} from "@/utils/loadDictionaryWord";

// Espera o aluno parar de digitar antes de carregar o dicionário: sem isso, cada
// tecla disparava a leitura das 26 letras.
const DICTIONARY_DEBOUNCE_MS = 250;
const MAX_DICTIONARY_ENTRIES = 6;

export const useDictionaryLookup = (query: string) => {
  const [entries, setEntries] = useState<DictionaryDefinition[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const searchedWord = normalizeDictionaryTerm(query);

    if (!searchedWord) {
      setEntries([]);
      setIsLoading(false);
      return;
    }

    let cancelled = false;
    setIsLoading(true);

    const timeoutId = window.setTimeout(() => {
      loadDictionarySearchSpace(searchedWord)
        .then((definitions) => {
          if (cancelled) return;
          setEntries(
            rankDictionaryMatches(
              definitions,
              searchedWord,
              query,
              MAX_DICTIONARY_ENTRIES,
            ),
          );
        })
        .catch(() => {
          if (!cancelled) setEntries([]);
        })
        .finally(() => {
          if (!cancelled) setIsLoading(false);
        });
    }, DICTIONARY_DEBOUNCE_MS);

    return () => {
      cancelled = true;
      window.clearTimeout(timeoutId);
    };
  }, [query]);

  return { entries, isLoading };
};
