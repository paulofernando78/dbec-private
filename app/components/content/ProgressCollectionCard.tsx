import { Fragment, useState } from "react";
import type { ReactNode } from "react";
import {
  BookOpenText,
  Check,
  Headphones,
  LockKeyhole,
  RotateCcw,
} from "lucide-react";

import { Button } from "@/components/ui/Button";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";
import { ActionTextRow } from "@/components/content/ActionTextRow";
import { levelButtonClasses, type LevelTheme } from "@/utils/level-theme";

export type ProgressCollectionItem = {
  id: string;
  /** Âncora desta entrada na página (usada pelo índice). */
  anchorId?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  descriptionItalic?: boolean;
  meta?: ReactNode;
  metaItalic?: boolean;
  /** Junta esta entrada ao cartão da entrada anterior (ex.: homework). */
  nested?: boolean;
  isCompleted: boolean;
  isLocked?: boolean;
  isDisabled?: boolean;
  listening?: boolean;
  ariaLabel: string;
  onClick?: () => void;
  groupTitle?: string;
};

type ProgressCollectionCardProps = {
  title: string;
  headerImage?: string;
  headerImageAlt?: string;
  eyebrow?: string;
  description?: string;
  completedCount: number;
  totalCount: number;
  resetAriaLabel: string;
  resetConfirmationMessage?: string;
  onReset: () => void;
  items: ProgressCollectionItem[];
  className?: string;
  disableResetWhenEmpty?: boolean;
  levelTheme?: LevelTheme;
  emptyMessage?: string;
  emptyMessageItalic?: boolean;
  itemIcon?: ReactNode;
};

export function ProgressCollectionCard({
  title,
  headerImage,
  headerImageAlt = "",
  eyebrow,
  description,
  completedCount,
  totalCount,
  resetAriaLabel,
  resetConfirmationMessage,
  onReset,
  items,
  className = "",
  disableResetWhenEmpty = false,
  levelTheme,
  emptyMessage,
  emptyMessageItalic = false,
  itemIcon,
}: ProgressCollectionCardProps) {
  const [isResetConfirmationOpen, setIsResetConfirmationOpen] = useState(false);

  const itemGroups: ProgressCollectionItem[][] = [];
  for (const item of items) {
    if (item.nested && itemGroups.length > 0) {
      itemGroups[itemGroups.length - 1].push(item);
    } else {
      itemGroups.push([item]);
    }
  }

  const confirmReset = () => {
    onReset();
    setIsResetConfirmationOpen(false);
  };

  return (
    <>
      <article
        className={`overflow-hidden rounded-xl bg-(--surface) ${className}`}
      >
        <header className="flex items-start justify-between gap-4 border-b border-gray-200 bg-gray-200 p-4 dark:border-gray-600 dark:bg-gray-700">
          <div>
            {eyebrow && (
              <p className="text-xs font-bold uppercase text-orange-700!">
                {eyebrow}
              </p>
            )}
            <h2 className="text-2xl font-black text-black dark:text-(--text-color)">
              {title}
            </h2>
            {headerImage && (
              <img
                src={headerImage}
                alt={headerImageAlt}
                className="mt-3 h-auto max-h-28 max-w-full object-contain object-left [image-rendering:pixelated]"
              />
            )}
            {description && (
              <p className="text-lg text-slate-500">{description}</p>
            )}
          </div>

          <div className="flex shrink-0 items-center gap-3">
            <span className="rounded-lg border border-gray-300 bg-white px-2 py-1 text-xs text-black dark:bg-(--white) dark:text-(--text-color)">
              {completedCount} / {totalCount}
            </span>
            <Button
              ariaLabel={resetAriaLabel}
              icon={<RotateCcw />}
              onClick={() => setIsResetConfirmationOpen(true)}
              disabled={disableResetWhenEmpty && completedCount === 0}
            />
          </div>
        </header>

        {items.length > 0 && (
          <ol className="px-4 py-4">
            {itemGroups.map((group) => (
              <Fragment key={group[0].id}>
                {group[0].groupTitle && (
                  <div className="mb-2 flex items-center gap-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-orange-700!">
                      {group[0].groupTitle}
                    </span>
                    <span className="h-px flex-1 bg-gray-300 dark:bg-gray-600" />
                  </div>
                )}
                <div
                  className={`${itemGroups.length > 1 ? "mb-4 " : ""}rounded-xl bg-(--white) p-4`}
                >
                  {group.map((item, index) => (
                    <Fragment key={item.id}>
                      <div
                        id={item.anchorId}
                        className={`scroll-mt-2 ${index > 0 ? "mt-4" : ""}`}
                      >
                        <ActionTextRow
                          className="pb-5 last:pb-0"
                          gap="gap-4"
                          textAtTop
                          action={
                            <>
                              <Button
                                ariaLabel={item.ariaLabel}
                                ariaDisabled={item.isLocked}
                                disabled={item.isDisabled}
                                icon={
                                  item.isLocked ? (
                                    <LockKeyhole aria-hidden="true" />
                                  ) : item.listening ? (
                                    <Headphones aria-hidden="true" />
                                  ) : item.isCompleted ? (
                                    <Check aria-hidden="true" />
                                  ) : (
                                    (itemIcon ?? (
                                      <BookOpenText aria-hidden="true" />
                                    ))
                                  )
                                }
                                onClick={item.onClick}
                                className={`z-10 ${
                                  item.isCompleted && !item.isLocked
                                    ? levelTheme
                                      ? levelButtonClasses[levelTheme]
                                      : "brightness-90"
                                    : ""
                                }`}
                              />
                            </>
                          }
                        >
                          <div>
                            {item.eyebrow && (
                              <span className="block text-xs font-bold uppercase text-orange-700!">
                                {item.eyebrow}
                              </span>
                            )}
                            <h3 className="text-xl font-black text-black dark:text-(--text-color)">
                              {item.title}
                            </h3>
                            {item.description && (
                              <p
                                className={`text-base md:text-lg ${item.descriptionItalic ? "italic" : ""}`}
                              >
                                {item.description}
                              </p>
                            )}
                            {item.meta && (
                              <p
                                className={`text-lg text-slate-500 ${item.metaItalic ? "italic" : ""}`}
                              >
                                {item.meta}
                              </p>
                            )}
                          </div>
                        </ActionTextRow>
                      </div>
                    </Fragment>
                  ))}
                </div>
              </Fragment>
            ))}
          </ol>
        )}

        {items.length === 0 && emptyMessage && (
          <p
            className={`px-4 py-5 text-slate-500 ${emptyMessageItalic ? "italic" : ""}`}
          >
            {emptyMessage}
          </p>
        )}
      </article>

      {isResetConfirmationOpen && (
        <ConfirmDialog
          title="Reset progress?"
          description={
            resetConfirmationMessage ??
            `Are you sure you want to reset the progress for ${title}?`
          }
          confirmLabel="Reset"
          onCancel={() => setIsResetConfirmationOpen(false)}
          onConfirm={confirmReset}
        />
      )}
    </>
  );
}
