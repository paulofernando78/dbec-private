"use client";

import styles from "./Dictionary.module.css";

import { Button } from "@/components/ui/Button";
import { DictionaryWordCard } from "./DictionaryWordCard";
import {
  compareDictionaryPartOfSpeech,
  flattenDictionaryDefinitions,
  loadDictionaryLetter,
  type DictionaryDefinition,
} from "@/utils/loadDictionaryWord";

import { useState, useEffect, type KeyboardEvent } from "react";
// import { Search, Close } from "@/lib/svg-imports";
import { Search, X, Keyboard } from "lucide-react";

export const Dictionary = () => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [definitions, setDefinitions] = useState<DictionaryDefinition[]>([]);

  useEffect(() => {
    const letters = "abcdefghijklmnopqrstuvwxyz".split("");

    Promise.all(
      letters.map(
        (letter) => loadDictionaryLetter(letter).catch(() => null), // se algum não existir, ignora
      ),
    ).then((results) => {
      const allDefinitions = results
        .filter(Boolean)
        .flatMap(flattenDictionaryDefinitions);

      setDefinitions(allDefinitions);
    });
  }, []);

  const normalize = (str = "") =>
    str
      .toLowerCase()
      .replace(/[’']/g, "'")
      .replace(/[^a-z0-9\s']/g, "")
      .trim();

  const matches =
    query.trim() === ""
      ? []
      : definitions
          .filter((item) => {
            if (!item.word) return false;

            const q = normalize(query);
            const queryTokens = q.split(/\s+/);
            const wordTokens = normalize(item.word).split(/\s+/);

            return queryTokens.every((qt) => wordTokens.includes(qt));
          })
          .sort((a, b) => {
            const q = normalize(query);
            const wa = normalize(a.word);
            const wb = normalize(b.word);

            // exact match first
            if (wa === q && wb !== q) return -1;
            if (wb === q && wa !== q) return 1;

            // startsWith next
            if (wa.startsWith(q) && !wb.startsWith(q)) return -1;
            if (wb.startsWith(q) && !wa.startsWith(q)) return 1;

            // mesma palavra: noun, verb e depois as demais classes
            if (wa === wb) return compareDictionaryPartOfSpeech(a, b);

            return 0;
          });

  // Flexões (“took”) vêm acompanhadas do verbo base (“take”), para o aluno
  // encontrar o significado completo sem precisar buscar de novo.
  const searchedWord = (() => {
    if (!matches.length) return matches;

    const results = [...matches];
    const seen = new Set(results.map((item) => normalize(item.word)));

    for (const item of matches) {
      if (!item.baseWord) continue;

      const base = definitions.find(
        (entry) => normalize(entry.word) === normalize(item.baseWord),
      );
      if (!base) continue;

      const key = normalize(base.word);
      if (seen.has(key)) continue;

      seen.add(key);
      results.push(base);
    }

    return results;
  })();

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      setOpen(true);
    }

    if (e.key === "Escape") {
      setOpen(false);
    }
  };

  return (
    <>
      <div className={styles.container}>
        {/* <div className="flex">
          <DictionaryBook />
          <span className={styles.title}> Dictionary</span>
        </div> */}
        <div className={styles.wrapper}>
          <input
            type="text"
            placeholder="Dictionary"
            className={styles.input}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          <Button icon={<Search />} onClick={() => setOpen(true)}></Button>
          <Button icon={<X />} onClick={() => setOpen(false)}></Button>
        </div>
        <p className={styles.keyWrapper}>
          <Keyboard />
          <span className={styles.key}>
            press &apos;enter&apos; to open · &apos;esc&apos; to close
          </span>
        </p>
      </div>

      {open && (
        <div className={styles.results}>
          {searchedWord.length > 0 ? (
            searchedWord.map((item, index) => (
              <DictionaryWordCard key={`${item.word}-${index}`} entry={item} />
            ))
          ) : (
            <div className={styles.emptyState}>
              <span>This word hasn’t been added yet or it doesn’t exist.</span>
            </div>
          )}
        </div>
      )}
    </>
  );
};
