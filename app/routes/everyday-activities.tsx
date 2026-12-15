import { useEffect, useState } from "react";
import { BookOpenText, Check } from "lucide-react";

import { everydaySections } from "@/data/learn/specific-purposes/everyday-activities";
import type { EverydayUnit } from "@/data/learn/specific-purposes/everyday-activities";
import { ActionTextRow } from "@/components/content/ActionTextRow";
import { PageHeader } from "@/components/content/PageHeader";
import { TableOfContents } from "@/components/content/TableOfContents";
import type { TableOfContentsItem } from "@/components/content/TableOfContents";
import { PageContainer } from "@/components/layout/PageContainer";
import { Button } from "@/components/ui/Button";
import {
  everydayUnitSlug,
  isEverydayUnitCompleted,
  subscribeToEverydayProgress,
} from "@/utils/everyday-progress";

/** Agrupa unidades consecutivas que partilham a mesma subsecção e numera-as. */
function groupUnitsBySubsection(units: EverydayUnit[]) {
  const groups: {
    subsection?: string;
    /** Posição da subsecção dentro da secção (1, 2, 3…). */
    ordinal?: number;
    units: EverydayUnit[];
  }[] = [];
  for (const unit of units) {
    const last = groups.at(-1);
    if (last && last.subsection === unit.subsection) last.units.push(unit);
    else groups.push({ subsection: unit.subsection, units: [unit] });
  }
  let ordinal = 0;
  for (const group of groups) {
    if (group.subsection) group.ordinal = ++ordinal;
  }
  return groups;
}

export default function EverydayActivities() {
  const [, setProgressVersion] = useState(0);

  useEffect(
    () =>
      subscribeToEverydayProgress(() =>
        setProgressVersion((version) => version + 1),
      ),
    [],
  );
  return (
    <PageContainer>
      <PageHeader
        eyebrow="Learn • Specific Purposes"
        title="Everyday Activities"
        subtitle="English for your daily routine"
        description="Learn useful English through everyday actions and illustrated sequences."
        footer={`${everydaySections.reduce((total, section) => total + section.units.length, 0)} units across ${everydaySections.length} sections • ${everydaySections.reduce((total, section) => total + section.units.filter((unit) => unit.href).length, 0)} available now`}
        variant="default"
      />

      <TableOfContents
        items={everydaySections.flatMap<TableOfContentsItem>((section) => {
          const subsections = groupUnitsBySubsection(section.units).flatMap(
            (group) =>
              group.subsection && group.ordinal
                ? [
                    {
                      href: `section-${section.number}-${group.ordinal}`,
                      label: `${section.number}.${group.ordinal} ${group.subsection}`,
                      className: "ml-6 text-base",
                    },
                  ]
                : [],
          );

          if (subsections.length === 0) {
            return [
              {
                href: `section-${section.number}`,
                label: `${section.number}. ${section.title}`,
                meta: `${section.units.length} units`,
              },
            ];
          }

          return [
            { title: `${section.number}. ${section.title}` },
            ...subsections,
          ];
        })}
      />

      <div className="grid gap-4">
        {everydaySections.map((section) => (
          <article
            key={section.number}
            id={`section-${section.number}`}
            className="scroll-mt-2 overflow-hidden rounded-xl bg-(--surface)"
          >
            <header className="border-b border-gray-200 bg-gray-200 p-4 dark:border-gray-600 dark:bg-gray-700">
              <p className="text-xs font-bold uppercase text-orange-700">
                Section {section.number}
              </p>
              <h2 className="text-2xl font-black text-black dark:text-(--text-color)">
                {section.title}
              </h2>
              <p className="text-sm text-slate-500">
                {section.units.length} units
              </p>
            </header>

            <div className="grid gap-4 p-4">
              {groupUnitsBySubsection(section.units).map(
                (group, groupIndex) => (
                  <div
                    key={group.subsection ?? `units-${groupIndex}`}
                    id={
                      group.ordinal
                        ? `section-${section.number}-${group.ordinal}`
                        : undefined
                    }
                    className="min-w-0 scroll-mt-2"
                  >
                    {group.subsection && (
                      <h3 className="mb-2 flex items-center gap-3 text-xs font-black uppercase tracking-wider text-orange-700">
                        {section.number}.{group.ordinal} {group.subsection}
                        <span
                          aria-hidden="true"
                          className="h-px flex-1 bg-gray-300 dark:bg-gray-600"
                        />
                      </h3>
                    )}
                    <ol className="grid gap-3">
                      {group.units.map((unit) => (
                        <li
                          key={unit.number}
                          className="rounded-xl bg-(--background) p-4"
                        >
                          <ActionTextRow
                            as="div"
                            gap="gap-4"
                            textAtTop
                            alignCenter
                            action={
                              <Button
                                href={unit.href}
                                disabled={!unit.href}
                                ariaLabel={
                                  unit.href
                                    ? `${isEverydayUnitCompleted(everydayUnitSlug(unit.href)) ? "Completed" : "Open"} Unit ${unit.number}: ${unit.title}`
                                    : `Unit ${unit.number}: ${unit.title} is not available yet`
                                }
                                icon={
                                  unit.href &&
                                  isEverydayUnitCompleted(
                                    everydayUnitSlug(unit.href),
                                  ) ? (
                                    <Check aria-hidden="true" />
                                  ) : (
                                    <BookOpenText aria-hidden="true" />
                                  )
                                }
                              />
                            }
                          >
                            <div>
                              <span className="block text-xs font-bold uppercase text-orange-700">
                                Unit {unit.number}
                              </span>
                              <h4 className="text-xl font-black text-black dark:text-(--text-color)">
                                {unit.title}
                              </h4>
                              {unit.group && (
                                <p className="text-sm text-slate-500">
                                  {unit.group}
                                </p>
                              )}
                            </div>
                          </ActionTextRow>
                        </li>
                      ))}
                    </ol>
                  </div>
                ),
              )}
            </div>
          </article>
        ))}
      </div>
    </PageContainer>
  );
}
