import type { ReactNode } from "react";

import { TableOfContents } from "@/components/content/TableOfContents";
import { Surface } from "@/components/ui/Surface";

export type PracticeLevel = "lower" | "higher";

export type PracticeActivity = {
  id: string;
  title: string;
  content: ReactNode;
};

/** Rótulo curto usado no sumário da lesson. */
export const practiceStepLabel = (
  level: PracticeLevel,
  prefix = "Practice",
) => `${prefix} ${level === "lower" ? "One" : "Two"}`;

/** Título completo exibido no topo da página de Practice. */
export const practicePageHeading = (
  level: PracticeLevel,
  prefix = "Practice",
) =>
  `${prefix} ${level === "lower" ? "One (Lower)" : "Two (Higher)"}`;

type PracticeActivitiesProps = {
  id?: string;
  heading?: ReactNode;
  activities: readonly PracticeActivity[];
};

/**
 * Índice Activities com âncoras e cartões das atividades de uma página de
 * Practice (Practice One ou Practice Two).
 */
export function PracticeActivities({
  id = "practice",
  heading,
  activities,
}: PracticeActivitiesProps) {
  return (
    <section id={id} className="scroll-mt-4 flex flex-col gap-4">
      {heading && <h2 className="text-2xl font-black">{heading}</h2>}
      {activities.length > 0 && (
        <TableOfContents
          title="Activities"
          items={activities.map((activity) => ({
            href: activity.id,
            label: activity.title,
          }))}
        />
      )}
      {activities.length > 0 ? (
        activities.map((activity) => (
          <Surface
            key={activity.id}
            id={activity.id}
            className="scroll-mt-4"
            title={activity.title}
            titleAs="h3"
          >
            {activity.content}
          </Surface>
        ))
      ) : (
        <Surface>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            No activities in this block yet.
          </p>
        </Surface>
      )}
    </section>
  );
}
