import { useSession } from "@/hooks/useSession";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { BookMarked, Clock2, Files } from "lucide-react";

import { PageHeader } from "@/components/content/PageHeader";
import { ProgressCollectionCard } from "@/components/content/ProgressCollectionCard";
import { TableOfContents } from "@/components/content/TableOfContents";
import {
  audiobooks,
  audiobookPreview,
  availableAudiobookSlugs,
  type AudiobookSlug,
} from "@/data/skills/listening/audiobooks/index";
import { listeningLevels } from "@/data/skills/listening/audiobooks/levels";
import {
  isAudiobookCompleted,
  resetAudiobook,
} from "@/utils/audiobook-progress";

const countLabel = (count: number, singular: string, plural: string) =>
  `${count} ${count === 1 ? singular : plural}`;

const readingCount = (slug: string): { label: string; kind: "pages" | "chapters" } | undefined => {
  if (!availableAudiobookSlugs.has(slug as AudiobookSlug)) return undefined;
  const sections = audiobooks[slug as AudiobookSlug].sections;
  const pageCount = sections.filter((section) =>
    section.id.startsWith("page-"),
  ).length;
  if (pageCount > 0) {
    return { label: countLabel(pageCount, "page", "pages"), kind: "pages" };
  }
  const chapterCount = sections.filter((section) =>
    section.id.startsWith("chapter-"),
  ).length;
  if (chapterCount > 0) {
    return {
      label: countLabel(chapterCount, "chapter", "chapters"),
      kind: "chapters",
    };
  }
  const actCount = sections.filter((section) =>
    section.id.startsWith("act-"),
  ).length;
  if (actCount > 0) {
    return { label: countLabel(actCount, "act", "acts"), kind: "chapters" };
  }
  return undefined;
};

export default function Audiobooks() {
  const navigate = useNavigate();
  const session = useSession();
  const isAuthenticated = session === undefined ? null : Boolean(session);
  const [completedAudiobooks, setCompletedAudiobooks] = useState<Set<string>>(
    new Set(),
  );

  useEffect(() => {
    setCompletedAudiobooks(
      new Set(
        listeningLevels.flatMap((level) =>
          level.titles
            .filter((item) => {
              const slug = item.slug as AudiobookSlug;
              return availableAudiobookSlugs.has(slug) &&
                isAudiobookCompleted(item.slug, audiobooks[slug].sections.slice(1));
            })
            .map((item) => item.slug),
        ),
      ),
    );
  }, []);

  return (
    <div>
      <PageHeader eyebrow="Skills • Listening" title="Audiobooks" />

      <TableOfContents
        items={listeningLevels.map((level) => ({
          href: level.slug,
          label: level.title,
          meta: `${level.titles.length} ${level.titles.length === 1 ? "book" : "books"}`,
        }))}
      />

      <div className="grid gap-4">
        {listeningLevels.map((level) => {
          const completedCount = level.titles.filter((item) =>
            availableAudiobookSlugs.has(item.slug as AudiobookSlug) &&
            completedAudiobooks.has(item.slug),
          ).length;
          const resetLevel = () => {
            level.titles.forEach((item) => {
              if (availableAudiobookSlugs.has(item.slug as AudiobookSlug)) {
                resetAudiobook(item.slug);
              }
            });
            setCompletedAudiobooks((current) => {
              const next = new Set(current);
              level.titles.forEach((item) => next.delete(item.slug));
              return next;
            });
          };

          return (
            <div key={level.slug} id={level.slug} className="scroll-mt-4">
              <ProgressCollectionCard
                title={level.title}
                eyebrow={level.exam}
                description={level.wordCount}
                completedCount={completedCount}
                totalCount={level.titles.length}
                resetAriaLabel={`Reset ${level.title} progress`}
                onReset={resetLevel}
                disableResetWhenEmpty
                emptyMessage="Books coming soon."
                emptyMessageItalic
                items={level.titles.map((item) => {
                  const isAvailable = availableAudiobookSlugs.has(
                    item.slug as AudiobookSlug,
                  );
                  const isCompleted =
                    isAvailable && completedAudiobooks.has(item.slug);
                  const isPreview = item.slug === audiobookPreview.slug;
                  const isLocalDraft =
                    import.meta.env.DEV && item.slug === "treasure-island";
                  const isLocked =
                    isAuthenticated === false && !isPreview && !isLocalDraft;
                  const count = readingCount(item.slug);
                  const CountIcon =
                    count?.kind === "pages" ? Files : BookMarked;

                  return {
                    id: item.slug,
                    title: item.title,
                    description: item.description,
                    meta: (
                      <span className="inline-flex flex-wrap items-center gap-x-3 gap-y-1">
                        <span className="inline-flex items-center gap-1.5">
                          <Clock2
                            aria-hidden="true"
                            className="size-5 shrink-0"
                          />
                          <span>{item.duration}</span>
                        </span>
                        {count && (
                          <span className="inline-flex items-center gap-1.5">
                            <CountIcon
                              aria-hidden="true"
                              className="size-5 shrink-0"
                            />
                            <span>{count.label}</span>
                          </span>
                        )}
                      </span>
                    ),
                    isCompleted,
                    isLocked,
                    ariaLabel: `${isLocked ? "Locked" : isCompleted ? "Completed" : "Open"} ${item.title}`,
                    onClick:
                      (isAuthenticated || isPreview || isLocalDraft) &&
                      isAvailable &&
                      item.slug in audiobooks
                        ? () => navigate(`/audiobooks/${item.slug}`)
                        : undefined,
                  };
                })}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}
