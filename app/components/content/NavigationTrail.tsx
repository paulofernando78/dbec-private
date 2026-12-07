import { useEffect, useState } from "react";
import { ChevronRight, MapPin } from "lucide-react";
import { Link, useLocation } from "react-router";

type TrailEntry = { pathname: string; href: string; title: string };

export type NavigationTrailCrumb = {
  label: string;
  /** Página que contém o índice/TOC da trilha atual. */
  to: string;
};

const storageKey = "dbec:navigation-trail";
const maxEntries = 4;

const crumbClassName =
  "min-w-0 truncate rounded-sm hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500";

export function NavigationTrail({
  title,
  trail,
}: {
  title: string;
  trail?: readonly NavigationTrailCrumb[];
}) {
  const location = useLocation();
  const [entries, setEntries] = useState<TrailEntry[]>([]);
  const explicitTrail = trail && trail.length > 0 ? trail : null;
  const hasPreviousCrumb = explicitTrail
    ? explicitTrail.length > 0
    : entries.length > 1;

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

    const existingIndex = previous.findIndex(
      (entry) => entry.pathname === current.pathname,
    );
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
    <nav
      aria-label="Breadcrumb"
      className="mt-2 flex min-w-0 items-center gap-1.5 overflow-x-auto whitespace-nowrap text-xs text-gray-600 dark:text-gray-300"
    >
      <span
        aria-hidden="true"
        className="flex size-5 shrink-0 items-center justify-center rounded-full bg-gray-100 text-gray-500 dark:bg-gray-800 dark:text-gray-400"
      >
        <MapPin className="size-3" />
      </span>
      {explicitTrail
        ? explicitTrail.map((crumb, index) => (
            <span
              key={`${crumb.to}-${index}`}
              className="inline-flex min-w-0 items-center gap-1.5"
            >
              {index > 0 && (
                <ChevronRight
                  className="size-3 shrink-0 text-gray-400"
                  aria-hidden="true"
                />
              )}
              <Link
                to={crumb.to}
                className={crumbClassName}
                title={crumb.label}
              >
                {crumb.label}
              </Link>
            </span>
          ))
        : entries.slice(0, -1).map((entry, index) => (
            <span
              key={`${entry.pathname}-${index}`}
              className="inline-flex min-w-0 items-center gap-1.5"
            >
              {index > 0 && (
                <ChevronRight
                  className="size-3 shrink-0 text-gray-400"
                  aria-hidden="true"
                />
              )}
              <Link
                to={entry.href}
                className={crumbClassName}
                title={entry.title}
              >
                {entry.title}
              </Link>
            </span>
          ))}

      <span className="inline-flex min-w-0 items-center gap-1.5">
        {hasPreviousCrumb && (
          <ChevronRight
            className="size-3 shrink-0 text-gray-400"
            aria-hidden="true"
          />
        )}
        <span
          aria-current="page"
          className="min-w-0 truncate font-semibold text-gray-800 dark:text-gray-100"
          title={title}
        >
          {title}
        </span>
      </span>
    </nav>
  );
}
