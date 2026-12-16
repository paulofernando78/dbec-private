import { useEffect, useState } from "react";
import { BookOpenText, Check } from "lucide-react";

import {
  everydayLessonNumber,
  everydaySubunitNumber,
  everydayUnitNumber,
  everydayUnits,
} from "@/data/learn/specific-purposes/everyday-activities";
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

const lessonCount = everydayUnits.reduce(
  (total, unit) =>
    total +
    unit.subunits.reduce(
      (unitTotal, subunit) => unitTotal + subunit.lessons.length,
      0,
    ),
  0,
);

const availableLessonCount = everydayUnits.reduce(
  (total, unit) =>
    total +
    unit.subunits.reduce(
      (unitTotal, subunit) =>
        unitTotal +
        subunit.lessons.filter((lesson) => lesson.href).length,
      0,
    ),
  0,
);

export default function EverydayActivities() {
  const [, setProgressVersion] = useState(0);

  useEffect(
    () =>
      subscribeToEverydayProgress(() =>
        setProgressVersion((version) => version + 1),
      ),
    [],
  );

  const tocItems = everydayUnits.flatMap<TableOfContentsItem>(
    (unit, unitIndex) => {
      const unitNumber = everydayUnitNumber(unitIndex);

      return [
        {
          title: `Unit ${unitNumber} • ${unit.title}`,
          titleClassName: "mt-3 font-bold uppercase",
        },
        ...unit.subunits.flatMap<TableOfContentsItem>(
          (subunit, subunitIndex) => {
            const subunitNumber = everydaySubunitNumber(unitIndex, subunitIndex);

            return [
              ...(subunit.title
                ? [
                    {
                      title: `${subunitNumber} • ${subunit.title}`,
                      titleClassName:
                        "mt-2 ml-6 text-base font-semibold text-slate-500",
                    },
                  ]
                : []),
              ...subunit.lessons.flatMap<TableOfContentsItem>(
                (lesson, lessonIndex) => {
                  if (!lesson.href) return [];

                  return [
                    {
                      href: `unit-${everydayUnitSlug(lesson.href)}`,
                      label: `Lesson ${everydayLessonNumber(unitIndex, subunitIndex, lessonIndex)} • ${lesson.title}`,
                      className: subunit.title ? "ml-6" : undefined,
                    },
                  ];
                },
              ),
            ];
          },
        ),
      ];
    },
  );

  return (
    <PageContainer>
      <PageHeader
        eyebrow="Learn • Specific Purposes"
        title="Everyday Activities"
        subtitle="English for your daily routine"
        description="Learn useful English through everyday actions and illustrated sequences."
        footer={`${lessonCount} lessons across ${everydayUnits.length} units • ${availableLessonCount} available now`}
        variant="default"
      />

      <TableOfContents items={tocItems} />

      <div className="grid gap-4">
        {everydayUnits.map((unit, unitIndex) => {
          const unitNumber = everydayUnitNumber(unitIndex);
          const unitLessonCount = unit.subunits.reduce(
            (total, subunit) => total + subunit.lessons.length,
            0,
          );

          return (
            <article
              key={unitNumber}
              id={`unit-${unitNumber}`}
              className="scroll-mt-2 overflow-hidden rounded-xl bg-(--surface)"
            >
              <header className="border-b border-gray-200 bg-gray-200 p-4 dark:border-gray-600 dark:bg-gray-700">
                <p className="text-xs font-bold uppercase text-orange-700">
                  Unit {unitNumber}
                </p>
                <h2 className="text-2xl font-black text-black dark:text-(--text-color)">
                  Unit {unitNumber} • {unit.title}
                </h2>
                <p className="text-sm text-slate-500">
                  {unitLessonCount} lessons
                </p>
              </header>

              <div className="grid gap-4 p-4">
                {unit.subunits.map((subunit, subunitIndex) => {
                  const subunitNumber = everydaySubunitNumber(
                    unitIndex,
                    subunitIndex,
                  );

                  return (
                    <div
                      key={subunit.title ?? `subunit-${subunitIndex + 1}`}
                      id={`unit-${unitNumber}-subunit-${subunitIndex + 1}`}
                      className="min-w-0 scroll-mt-2"
                    >
                      {subunit.title && (
                        <div className="mb-2">
                          <p className="text-xs font-bold uppercase tracking-wider text-orange-700">
                            Sub-unit {subunitNumber}
                          </p>
                          <h3 className="flex items-center gap-3 text-base font-black">
                            {subunitNumber} • {subunit.title}
                            <span
                              aria-hidden="true"
                              className="h-px flex-1 bg-gray-300 dark:bg-gray-600"
                            />
                          </h3>
                        </div>
                      )}
                      <ol className="grid gap-3">
                        {subunit.lessons.map((lesson, lessonIndex) => {
                          const lessonNumber = everydayLessonNumber(
                            unitIndex,
                            subunitIndex,
                            lessonIndex,
                          );

                          return (
                            <li
                              key={lessonNumber}
                              id={
                                lesson.href
                                  ? `unit-${everydayUnitSlug(lesson.href)}`
                                  : undefined
                              }
                              className="scroll-mt-2 rounded-xl bg-(--background) p-4"
                            >
                              <ActionTextRow
                                as="div"
                                gap="gap-4"
                                textAtTop
                                alignCenter
                                action={
                                  <Button
                                    href={lesson.href}
                                    disabled={!lesson.href}
                                    ariaLabel={
                                      lesson.href
                                        ? `${isEverydayUnitCompleted(everydayUnitSlug(lesson.href)) ? "Completed" : "Open"} Lesson ${lessonNumber}: ${lesson.title}`
                                        : `Lesson ${lessonNumber}: ${lesson.title} is not available yet`
                                    }
                                    icon={
                                      lesson.href &&
                                      isEverydayUnitCompleted(
                                        everydayUnitSlug(lesson.href),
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
                                  <div className="flex flex-wrap items-center gap-2">
                                    <span className="font-mono text-xl font-bold text-black dark:text-(--text-color)">
                                      {lessonNumber} •
                                    </span>
                                    <h4 className="text-xl font-black text-black dark:text-(--text-color)">
                                      {lesson.title}
                                    </h4>
                                  </div>
                                  {lesson.group && (
                                    <p className="text-sm text-slate-500">
                                      {lesson.group}
                                    </p>
                                  )}
                                </div>
                              </ActionTextRow>
                            </li>
                          );
                        })}
                      </ol>
                    </div>
                  );
                })}
              </div>
            </article>
          );
        })}
      </div>
    </PageContainer>
  );
}
