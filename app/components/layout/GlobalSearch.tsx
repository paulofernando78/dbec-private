import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useNavigate } from "react-router";
import { CircleX, LockKeyhole, Search, X } from "lucide-react";

import { Button } from "@/components/ui/Button";
import { DictionaryWordCard } from "@/features/Dictionary/DictionaryWordCard";
import { useSession } from "@/hooks/useSession";
import { searchSite, searchWords, wordForms } from "@/search/query";
import type { SearchItem } from "@/search/types";
import { useDictionaryLookup } from "@/hooks/useDictionaryLookup";

function HighlightedSnippet({ text, query }: { text: string; query: string }) {
  const forms = new Set(
    searchWords(query).flatMap(({ word }) => [...wordForms(word)]),
  );
  const match = searchWords(text).find(({ word }) => forms.has(word));

  if (!match) return text;

  return (
    <>
      {text.slice(0, match.index)}
      <mark className="rounded bg-yellow-200 px-0.5 text-inherit dark:bg-yellow-700">
        {match.text}
      </mark>
      {text.slice(match.index + match.text.length)}
    </>
  );
}

export function GlobalSearch({ closeNavBar }: { closeNavBar: () => void }) {
  const session = useSession();
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [shortcutLabel, setShortcutLabel] = useState<string | null>(null);
  // O índice é grande e só serve quando alguém busca: carrega no primeiro uso.
  const [index, setIndex] = useState<readonly SearchItem[] | null>(null);
  const [isIndexLoading, setIsIndexLoading] = useState(false);
  // Guarda a requisição em andamento: fechar o modal não cancela o download, ele
  // só termina na próxima abertura.
  const isIndexRequested = useRef(false);
  const { entries: dictionaryEntries, isLoading: isDictionaryLoading } =
    useDictionaryLookup(query);
  const inputRef = useRef<HTMLInputElement>(null);
  const dialogRef = useRef<HTMLElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const navigate = useNavigate();

  // Fecha e devolve o foco para onde ele estava antes de abrir (o gatilho ou o
  // atalho de teclado).
  useEffect(() => {
    if (isOpen) {
      previousFocusRef.current =
        document.activeElement instanceof HTMLElement
          ? document.activeElement
          : null;
      return;
    }

    previousFocusRef.current?.focus();
    previousFocusRef.current = null;
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen || index || isIndexRequested.current) return;

    isIndexRequested.current = true;
    setIsIndexLoading(true);

    // O índice é público e imutável: não há o que cancelar ao fechar o modal.
    void import("@/search/index-data")
      .then(({ searchIndex }) => setIndex(searchIndex))
      .catch(() => {
        // Falhou o carregamento: o modal continua abrindo, sem resultados.
        setIndex([]);
      })
      .finally(() => setIsIndexLoading(false));
  }, [isOpen, index]);

  const results = useMemo(
    () => (index ? searchSite(query, index) : []),
    [query, index],
  );

  // A navegação por setas não pode deixar o item ativo fora da área visível.
  useEffect(() => {
    const items = resultsRef.current?.querySelectorAll<HTMLElement>(
      "button, a",
    );

    items?.[activeIndex]?.scrollIntoView({ block: "nearest" });
  }, [activeIndex, results]);

  const close = () => {
    setIsOpen(false);
    setQuery("");
    setActiveIndex(0);
  };

  const selectResult = (item: SearchItem) => {
    // Cadeado = precisa entrar. Sem sessão, fecha a busca e abre o login; o
    // mesmo evento que a navbar e as aulas usam.
    if (item.locked && !session) {
      close();
      closeNavBar();
      window.dispatchEvent(new Event("dbec:open-login"));
      return;
    }

    if (/^https?:\/\//i.test(item.href)) {
      window.open(item.href, "_blank", "noopener,noreferrer");
      close();
      closeNavBar();
      return;
    }

    navigate(item.href);
    close();
    closeNavBar();
  };

  useEffect(() => {
    const browserNavigator = navigator as Navigator & {
      userAgentData?: { mobile?: boolean; platform?: string };
    };
    const isTouchMac =
      /mac/i.test(browserNavigator.platform) &&
      browserNavigator.maxTouchPoints > 1;
    const isMobile =
      browserNavigator.userAgentData?.mobile === true ||
      /Android|iPhone|iPad|iPod|Mobile/i.test(browserNavigator.userAgent) ||
      isTouchMac;

    if (isMobile) {
      setShortcutLabel(null);
      return;
    }

    const platform =
      browserNavigator.userAgentData?.platform ?? browserNavigator.platform;
    setShortcutLabel(/mac/i.test(platform) ? "⌘ K" : "Ctrl + K");
  }, []);

  useEffect(() => {
    const handleShortcut = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setIsOpen((current) => !current);
      }
    };
    window.addEventListener("keydown", handleShortcut);
    return () => window.removeEventListener("keydown", handleShortcut);
  }, []);

  useEffect(() => {
    if (isOpen) inputRef.current?.focus();
  }, [isOpen]);

  useEffect(() => setActiveIndex(0), [query]);

  return (
    <>
      <div className="flex items-center gap-2">
        <Button
          ariaLabel="Search"
          icon={<Search />}
          onClick={() => setIsOpen(true)}
          className="size-10! p-0.75!"
        />
        {shortcutLabel && (
          <kbd className="ml-auto rounded bg-(--background) px-1.5 py-0.5 text-xs">
            {shortcutLabel}
          </kbd>
        )}
      </div>

      {isOpen &&
        typeof document !== "undefined" &&
        createPortal(
          <div className="fixed inset-0 z-100 flex items-center justify-center bg-black/45 p-4 backdrop-blur-[2px]">
            <section
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-label="Global search"
              className="flex h-[min(70vh,600px)] w-full max-w-2xl flex-col overflow-hidden rounded-2xl bg-(--surface) shadow-2xl ring-1 ring-slate-300"
              onKeyDown={(event) => {
                // Tab circula dentro do modal em vez de vazar para a página.
                if (event.key === "Tab") {
                  const focusables =
                    dialogRef.current?.querySelectorAll<HTMLElement>(
                      'button:not([disabled]), input:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
                    );

                  if (focusables?.length) {
                    const first = focusables[0];
                    const last = focusables[focusables.length - 1];

                    if (event.shiftKey && document.activeElement === first) {
                      event.preventDefault();
                      last.focus();
                    } else if (
                      !event.shiftKey &&
                      document.activeElement === last
                    ) {
                      event.preventDefault();
                      first.focus();
                    }
                  }
                }
                if (event.key === "Escape") {
                  if (query) {
                    setQuery("");
                    inputRef.current?.focus();
                  } else {
                    close();
                  }
                }
                if (event.key === "ArrowDown") {
                  event.preventDefault();
                  setActiveIndex((index) =>
                    Math.min(index + 1, results.length - 1),
                  );
                }
                if (event.key === "ArrowUp") {
                  event.preventDefault();
                  setActiveIndex((index) => Math.max(index - 1, 0));
                }
                if (event.key === "Enter" && results[activeIndex])
                  selectResult(results[activeIndex]);
              }}
            >
              <div className="flex items-center gap-3 border-b border-slate-200 p-3 dark:border-slate-700">
                <Search className="size-5 shrink-0 text-slate-400" />
                <input
                  ref={inputRef}
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search the site…"
                  aria-label="Search all content"
                  className="min-w-0 flex-1 bg-transparent py-2 text-lg outline-none placeholder:text-slate-400"
                />
                {query && (
                  <Button
                    ariaLabel="Clear search"
                    icon={<CircleX />}
                    onClick={() => {
                      setQuery("");
                      inputRef.current?.focus();
                    }}
                    className="size-10! p-0.75!"
                  />
                )}
                <Button
                  ariaLabel="Close search"
                  icon={<X />}
                  onClick={close}
                  className="size-10! p-0.75!"
                />
              </div>
              <div className="min-h-0 flex-1 overflow-y-auto p-2">
                {!query.trim() && (
                  <p className="p-6 text-center text-slate-500">
                    Type any word to search across the site.
                  </p>
                )}
                {query.trim() && isIndexLoading && (
                  <p className="px-4 py-2 text-sm text-slate-500">
                    Loading the search index…
                  </p>
                )}
                {query.trim() && isDictionaryLoading && (
                  <p className="px-4 py-2 text-sm text-slate-500">
                    Checking Dictionary…
                  </p>
                )}
                {dictionaryEntries.length > 0 && (
                  <section className="mb-3">
                    <h2 className="px-2 pb-2 text-xs font-black uppercase tracking-wider text-blue-600 dark:text-blue-400">
                      Dictionary
                    </h2>
                    <div className="grid gap-2">
                      {dictionaryEntries.map((entry) => (
                        <DictionaryWordCard key={entry.word} entry={entry} />
                      ))}
                    </div>
                  </section>
                )}
                {query.trim() &&
                  index &&
                  !isIndexLoading &&
                  !isDictionaryLoading &&
                  !dictionaryEntries.length &&
                  !results.length && (
                    <p className="p-6 text-center text-slate-500">
                      No results found.
                    </p>
                  )}
                {!!results.length && (
                  <h2 className="px-2 pb-1 pt-2 text-xs font-black uppercase tracking-wider text-slate-500">
                    Site results
                  </h2>
                )}
                <div ref={resultsRef} className="grid gap-2">
                  {results.map((item, resultIndex) => {
                    // Cadeado = precisa entrar. Continua clicável para abrir o
                    // login, por isso `ariaDisabled` e não `disabled`.
                    const isLocked = Boolean(item.locked) && !session;

                    return (
                      <Button
                        key={`${item.href}-${item.category}-${item.title}-${resultIndex}`}
                        ariaLabel={
                          isLocked
                            ? `Locked: ${item.title}`
                            : `Open ${item.title}`
                        }
                        variant="list"
                        pressed={resultIndex === activeIndex}
                        ariaDisabled={isLocked}
                        onClick={() => selectResult(item)}
                        className={`bg-(--background) p-3! ${isLocked ? "opacity-70" : ""}`}
                      >
                        <span
                          onMouseEnter={() => setActiveIndex(resultIndex)}
                          className="block w-full"
                        >
                          <span className="mb-1 block text-xs font-black uppercase tracking-wide text-blue-600 dark:text-blue-400">
                            {item.category}
                          </span>
                          <span className="flex items-center gap-1.5 font-black text-(--text-color)">
                            {isLocked && (
                              <LockKeyhole
                                className="size-3.5 shrink-0"
                                aria-hidden="true"
                              />
                            )}
                            {item.title}
                          </span>
                          {item.snippet && (
                            <span className="mt-1 block text-sm font-normal whitespace-normal text-slate-500">
                              <HighlightedSnippet
                                text={item.snippet}
                                query={query}
                              />
                            </span>
                          )}
                        </span>
                      </Button>
                    );
                  })}
                </div>
              </div>
            </section>
          </div>,
          document.body,
        )}
    </>
  );
}
