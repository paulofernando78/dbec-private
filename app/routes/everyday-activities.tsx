import { useEffect, useState } from "react";
import { Check } from "lucide-react";

import {
  everydayLessonNumber,
  everydaySubunitNumber,
  everydayUnitNumber,
  everydayUnits,
} from "@/data/learn/specific-purposes/everyday-activities";
import { TableOfContents } from "@/components/content/TableOfContents";
import type { TableOfContentsItem } from "@/components/content/TableOfContents";
import { PageContainer } from "@/components/layout/PageContainer";
import {
  everydayUnitSlug,
  isEverydayUnitCompleted,
  subscribeToEverydayProgress,
} from "@/utils/everyday-progress";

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
                      to: lesson.href!,
                      label: `Lesson ${everydayLessonNumber(unitIndex, subunitIndex, lessonIndex)} • ${lesson.title}`,
                      className: subunit.title ? "ml-6" : undefined,
                      icon: isEverydayUnitCompleted(
                        everydayUnitSlug(lesson.href),
                      )
                        ? Check
                        : undefined,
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
      <TableOfContents items={tocItems} />
    </PageContainer>
  );
}
