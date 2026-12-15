import { PageContainer } from "@/components/layout/PageContainer";
import { useEffect, useState } from "react";
import { useParams } from "react-router";

import { PageHeader } from "@/components/content/PageHeader";
import { TableOfContents } from "@/components/content/TableOfContents";
import type { TableOfContentsItem } from "@/components/content/TableOfContents";
import { UnitCard } from "@/components/course/UnitCard";
import { levels } from "@/data/learn/course";
import { extraListeningByUnit } from "@/data/learn/course/extra-listening";

export default function LevelBuilder() {
  const { level: levelSlug } = useParams();
  const level = levels[levelSlug as keyof typeof levels];
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);

  useEffect(() => {
    let active = true;

    fetch("/api/session", { headers: { Accept: "application/json" } })
      .then((response) => {
        if (active) setIsAuthenticated(response.ok);
      })
      .catch(() => {
        if (active) setIsAuthenticated(false);
      });

    return () => {
      active = false;
    };
  }, []);

  if (!level) return <p>Level not found.</p>;

  return (
    <PageContainer>
      <PageHeader
        eyebrow="Learn • Course"
        title={`${level.code} ${level.name}`}
        subtitle={level.subtitle}
        description={level.description}
        footer={`${level.units.length} units available`}
        variant="level"
        levelTheme={level.theme}
      />
      <TableOfContents
        items={level.units.flatMap<TableOfContentsItem>((unit) => {
          const extraListening =
            extraListeningByUnit[`${level.slug}/${unit.number}`];

          const lessonItems = unit.lessons.map<TableOfContentsItem>(
            (lesson, index) => ({
              href: `unit-${unit.number}-lesson-${index + 1}`,
              label:
                index >= 2
                  ? lesson.title
                  : `Lesson ${index + 1} • ${lesson.title}`,
              className: "ml-6",
            }),
          );

          return [
            {
              title: `Unit ${unit.number} • ${unit.title}`,
              titleClassName: "mt-3 font-bold uppercase",
            },
            ...lessonItems.slice(0, 2),
            ...(extraListening
              ? [
                  {
                    href: `unit-${unit.number}-extra-listening`,
                    label: `Extra Listening • ${extraListening.title}`,
                    className: "ml-6",
                  },
                ]
              : []),
            ...lessonItems.slice(2),
          ];
        })}
      />

      <div className="grid gap-4">
        {level.units.map((unit) => (
          <div
            key={unit.number}
            id={`unit-${unit.number}`}
            className="min-w-0 scroll-mt-2"
          >
            <UnitCard
              unit={unit}
              levelSlug={level.slug}
              levelTheme={level.theme}
              isAuthenticated={isAuthenticated}
            />
          </div>
        ))}
      </div>
    </PageContainer>
  );
}
