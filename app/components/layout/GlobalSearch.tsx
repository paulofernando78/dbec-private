import {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type UIEvent,
} from "react";
import { useNavigate } from "react-router";
import { LockKeyhole, Search, X } from "lucide-react";

import { Button } from "@/components/ui/Button";
import { DictionaryWordCard } from "@/features/Dictionary/DictionaryWordCard";
import { useSession } from "@/hooks/useSession";
import { searchSite, searchWords, wordForms } from "@/search/query";
import type { SearchItem } from "@/search/types";
import { useDictionaryLookup } from "@/hooks/useDictionaryLookup";
import { DICTIONARY_SEARCH_EVENT } from "@/utils/dictionary-search";

const DICTIONARY_PAGE_SIZE = 6;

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

export function GlobalSearch({
  closeNavBar,
  triggerClassName,
}: {
  closeNavBar: () => void;
  triggerClassName?: string;
}) {
  const session = useSession();
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [visibleDictionaryCount, setVisibleDictionaryCount] = useState(
    DICTIONARY_PAGE_SIZE,
  );
  // O índice é grande e só serve quando alguém busca: carrega no primeiro uso.
  const [index, setIndex] = useState<readonly SearchItem[] | null>(null);
  const [isIndexLoading, setIsIndexLoading] = useState(false);
  // O painel de resultados ocupa a tela toda: altura medida a partir da posição
  // real dele até o fim da viewport.
  const [panelHeight, setPanelHeight] = useState<number>();
  const [panelTop, setPanelTop] = useState<number>();
  // Guarda a requisição em andamento: fechar o painel não cancela o download.
  const isIndexRequested = useRef(false);
  // Só rola até o resultado ativo quando o aluno navega com as setas; ao
  // carregar os resultados, o painel precisa continuar no topo.
  const scrollActiveResultIntoViewRef = useRef(false);
  const { entries: dictionaryEntries, isLoading: isDictionaryLoading } =
    useDictionaryLookup(query);
  const visibleDictionaryEntries = useMemo(
    () => dictionaryEntries.slice(0, visibleDictionaryCount),
    [dictionaryEntries, visibleDictionaryCount],
  );
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!query.trim() || index || isIndexRequested.current) return;

    isIndexRequested.current = true;
    setIsIndexLoading(true);

    // O índice é público e imutável: não há o que cancelar ao fechar o painel.
    void import("@/search/index-data")
      .then(({ searchIndex }) => setIndex(searchIndex))
      .catch(() => {
        // Falhou o carregamento: o painel continua abrindo, sem resultados.
        setIndex([]);
      })
      .finally(() => setIsIndexLoading(false));
  }, [query, index]);

  const results = useMemo(
    () => (index ? searchSite(query, index) : []),
    [query, index],
  );

  // A navegação por setas não pode deixar o item ativo fora da área visível,
  // mas a chegada de novos resultados não pode puxar o scroll para o fim.
  useEffect(() => {
    if (!scrollActiveResultIntoViewRef.current) return;
    scrollActiveResultIntoViewRef.current = false;

    const items = resultsRef.current?.querySelectorAll<HTMLElement>(
      "button, a",
    );

    items?.[activeIndex]?.scrollIntoView({ block: "nearest" });
  }, [activeIndex, results]);

  // O painel acompanha o campo: clique fora (ou Esc) fecha.
  useEffect(() => {
    if (!isOpen) return;

    const handlePointerDown = (event: MouseEvent | TouchEvent) => {
      if (containerRef.current?.contains(event.target as Node)) return;
      setIsOpen(false);
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("touchstart", handlePointerDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("touchstart", handlePointerDown);
    };
  }, [isOpen]);

  const close = () => {
    setIsOpen(false);
    setQuery("");
    setActiveIndex(0);
    inputRef.current?.blur();
  };

  const selectResult = (item: SearchItem) => {
    // Cadeado = precisa entrar. Sem sessão, fecha a busca e abre o login; o mesmo evento que a navbar e as aulas usam.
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
    const handleShortcut = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setIsOpen(true);
        inputRef.current?.focus();
        inputRef.current?.select();
      }
    };
    window.addEventListener("keydown", handleShortcut);
    return () => window.removeEventListener("keydown", handleShortcut);
  }, []);

  useEffect(() => {
    const handleDictionarySearch = (event: Event) => {
      const term = (event as CustomEvent<string>).detail;
      if (!term?.trim()) return;

      setIsOpen(true);
      setQuery(term);
      requestAnimationFrame(() => {
        inputRef.current?.focus();
        inputRef.current?.select();
      });
    };

    window.addEventListener(DICTIONARY_SEARCH_EVENT, handleDictionarySearch);
    return () =>
      window.removeEventListener(
        DICTIONARY_SEARCH_EVENT,
        handleDictionarySearch,
      );
  }, []);

  useEffect(() => {
    setActiveIndex(0);
    setVisibleDictionaryCount(DICTIONARY_PAGE_SIZE);
    scrollActiveResultIntoViewRef.current = false;
    scrollContainerRef.current?.scrollTo({ top: 0 });
  }, [query]);

  const handleResultsScroll = (event: UIEvent<HTMLDivElement>) => {
    const container = event.currentTarget;
    const isNearBottom =
      container.scrollHeight - container.scrollTop - container.clientHeight <
      120;

    if (
      !isNearBottom ||
      visibleDictionaryCount >= dictionaryEntries.length
    ) {
      return;
    }

    setVisibleDictionaryCount((count) =>
      Math.min(count + DICTIONARY_PAGE_SIZE, dictionaryEntries.length),
    );
  };

  const isPanelOpen = isOpen && Boolean(query.trim());

  // Posição e altura do painel. `mt-*` controla o respiro de cima (do card, se
  // existir, ou do campo) e `mb-*` controla o respiro de baixo (até o footer).
  useLayoutEffect(() => {
    const panel = panelRef.current;
    const container = containerRef.current;

    if (!isPanelOpen || !panel || !container) {
      setPanelHeight(undefined);
      setPanelTop(undefined);
      return;
    }

    const updateHeight = () => {
      const styles = getComputedStyle(panel);
      const marginTop = Number.parseFloat(styles.marginTop) || 0;
      const marginBottom = Number.parseFloat(styles.marginBottom) || 0;
      // Sem `mb-*`, o respiro de baixo espelha o de cima.
      const bottomGap = marginBottom || marginTop;

      // Ancora no card que envolve a busca (quando existe) para o `mt-*` ser
      // exatamente o espaço visível entre o card e o painel.
      const parent = container.parentElement;
      const reference =
        parent &&
        getComputedStyle(parent).backgroundColor !== "rgba(0, 0, 0, 0)"
          ? parent
          : container;

      const containerTop = container.getBoundingClientRect().top;
      const anchorBottom = reference.getBoundingClientRect().bottom;
      const panelTopAbsolute = anchorBottom + marginTop;

      const viewport = window.visualViewport;
      const viewportBottom = viewport
        ? viewport.offsetTop + viewport.height
        : window.innerHeight;
      // O painel nunca passa do footer nem é cortado pelo container principal.
      const footerTop = document
        .querySelector("footer")
        ?.getBoundingClientRect().top;
      const mainBottom = container
        .closest("main, nav")
        ?.getBoundingClientRect().bottom;
      const panelBottom = Math.min(
        viewportBottom,
        (footerTop ?? viewportBottom) - bottomGap,
        mainBottom ?? viewportBottom,
      );

      setPanelTop(anchorBottom - containerTop);
      setPanelHeight(Math.max(panelBottom - panelTopAbsolute, 0));
    };

    updateHeight();
    window.addEventListener("resize", updateHeight);
    window.visualViewport?.addEventListener("resize", updateHeight);
    return () => {
      window.removeEventListener("resize", updateHeight);
      window.visualViewport?.removeEventListener("resize", updateHeight);
    };
  });

  return (
    <div ref={containerRef} className={`relative ${triggerClassName ?? ""}`}>
      <div className="flex w-full min-w-0 items-center gap-2">
        <Button
          ariaLabel="Search"
          icon={<Search />}
          onClick={() => {
            setIsOpen(true);
            inputRef.current?.focus();
          }}
        />
        <input
          ref={inputRef}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          onFocus={() => setIsOpen(true)}
          placeholder="Search…"
          aria-label="Search all content"
          role="combobox"
          aria-expanded={isPanelOpen}
          aria-controls="global-search-results"
          aria-autocomplete="list"
          className="min-w-0 flex-1 rounded-xl border border-slate-200 bg-(--white) px-3 py-2 text-sm outline-none transition-shadow placeholder:text-slate-400 focus:ring-2 focus:ring-blue-500/40 dark:border-slate-700"
          onKeyDown={(event) => {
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
              if (results.length) {
                const nextIndex = Math.min(
                  activeIndex + 1,
                  results.length - 1,
                );
                if (nextIndex !== activeIndex) {
                  scrollActiveResultIntoViewRef.current = true;
                  setActiveIndex(nextIndex);
                }
              }
            }
            if (event.key === "ArrowUp") {
              event.preventDefault();
              if (results.length) {
                const nextIndex = Math.max(activeIndex - 1, 0);
                if (nextIndex !== activeIndex) {
                  scrollActiveResultIntoViewRef.current = true;
                  setActiveIndex(nextIndex);
                }
              }
            }
            if (event.key === "Enter" && results[activeIndex])
              selectResult(results[activeIndex]);
          }}
        />
        <Button
          ariaLabel="Clear search"
          icon={<X />}
          onClick={() => {
            setQuery("");
            inputRef.current?.focus();
          }}
        />
      </div>

      {isPanelOpen && (
        <section
          ref={panelRef}
          id="global-search-results"
          aria-label="Search results"
          style={{ top: panelTop, height: panelHeight }}
          className="absolute -left-4 -right-4 z-60 mt-4 mb-8 flex flex-col overflow-hidden rounded-2xl bg-(--surface) shadow-2xl ring-1 ring-slate-300 dark:ring-slate-700"
        >
          <div
            ref={scrollContainerRef}
            onScroll={handleResultsScroll}
            className="min-h-0 flex-1 overflow-y-auto p-2"
          >
            {isIndexLoading && (
              <p className="px-4 py-2 text-sm text-slate-500">
                Loading the search index…
              </p>
            )}
            {isDictionaryLoading && (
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
                  {visibleDictionaryEntries.map((entry, index) => (
                    <DictionaryWordCard
                      key={`${entry.word}-${entry.baseWord ?? ""}-${entry.partOfSpeech ?? ""}-${index}`}
                      entry={entry}
                    />
                  ))}
                </div>
                {visibleDictionaryCount < dictionaryEntries.length && (
                  <p className="px-2 py-2 text-center text-xs text-slate-400">
                    Scroll down to see more dictionary results.
                  </p>
                )}
              </section>
            )}
            {index &&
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
                      isLocked ? `Locked: ${item.title}` : `Open ${item.title}`
                    }
                    variant="list"
                    pressed={resultIndex === activeIndex}
                    ariaDisabled={isLocked}
                    onClick={() => selectResult(item)}
                    className={`bg-(--white) p-3! ${isLocked ? "opacity-70" : ""}`}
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
      )}
    </div>
  );
}
