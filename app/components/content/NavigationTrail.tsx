import { useEffect, useState } from "react";
import { ChevronRight } from "lucide-react";
import { Link, useLocation } from "react-router";

type TrailEntry = { pathname: string; href: string; title: string };

const storageKey = "dbec:navigation-trail";
const maxEntries = 4;

export function NavigationTrail({ title }: { title: string }) {
  const location = useLocation();
  const [entries, setEntries] = useState<TrailEntry[]>([]);

  useEffect(() => {
    const current: TrailEntry = {
      pathname: location.pathname,
      href: location.pathname + location.search,
      title,
    };
    let previous: TrailEntry[] = [];
    try {
      const stored = JSON.parse(sessionStorage.getItem(storageKey) ?? "[]");
      if (Array.isArray(stored)) {
        previous = stored.filter(
          (entry): entry is TrailEntry =>
            typeof entry?.pathname === "string" &&
            entry.pathname.startsWith("/") &&
            typeof entry.href === "string" &&
            entry.href.startsWith("/") &&
            typeof entry.title === "string",
        );
      }
    } catch {
      // A trilha começa nesta página se o armazenamento estiver indisponível.
    }

    const existingIndex = previous.findIndex((entry) => entry.pathname === current.pathname);
    const next = [
      ...(existingIndex >= 0 ? previous.slice(0, existingIndex) : previous),
      current,
    ].slice(-maxEntries);
    setEntries(next);
    try {
      sessionStorage.setItem(storageKey, JSON.stringify(next));
    } catch {
      // A navegação continua funcionando sem persistir a trilha.
    }
  }, [location.pathname, location.search, title]);

  return (
    <nav aria-label="Visited pages" className="mt-2 flex min-w-0 items-center gap-1.5 overflow-x-auto whitespace-nowrap text-xs text-gray-600 dark:text-gray-300">
      <Link to="/" className="shrink-0 rounded-sm hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500">
        Home
      </Link>
      {entries.map((entry, index) => (
        <span key={`${entry.pathname}-${index}`} className="inline-flex min-w-0 items-center gap-1.5">
          <ChevronRight className="size-3 shrink-0 text-gray-400" aria-hidden="true" />
          {index === entries.length - 1 ? (
            <span aria-current="page" className="max-w-40 truncate font-semibold text-gray-800 dark:text-gray-100" title={entry.title}>
              {entry.title}
            </span>
          ) : (
            <Link to={entry.href} className="max-w-40 truncate rounded-sm hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500" title={entry.title}>
              {entry.title}
            </Link>
          )}
        </span>
      ))}
    </nav>
  );
}
