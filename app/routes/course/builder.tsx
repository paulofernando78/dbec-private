import { PageContainer } from "@/components/layout/PageContainer";
import { useEffect, useState } from "react";
import { useParams } from "react-router";

import { PageHeader } from "@/components/content/PageHeader";
import { TableOfContents } from "@/components/content/TableOfContents";
import { UnitCard } from "@/components/course/UnitCard";
import { levels } from "@/data/learn/course";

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
        items={level.units.map((unit) => ({
          href: `unit-${unit.number}`,
          label: `${unit.number}. ${unit.title}`,
          meta: `${unit.lessons.length} lessons`,
        }))}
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
