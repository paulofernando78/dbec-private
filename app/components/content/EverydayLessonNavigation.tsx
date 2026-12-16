import { ChevronLeft, ChevronRight } from "lucide-react";

import { Button } from "@/components/ui/Button";
import {
  everydayLessonNumber,
  everydayUnits,
} from "@/data/learn/specific-purposes/everyday-activities";

const lessons = everydayUnits.flatMap((unit, unitIndex) =>
  unit.subunits.flatMap((subunit, subunitIndex) =>
    subunit.lessons.flatMap((lesson, lessonIndex) =>
      lesson.href
        ? [
            {
              ...lesson,
              number: everydayLessonNumber(
                unitIndex,
                subunitIndex,
                lessonIndex,
              ),
            },
          ]
        : [],
    ),
  ),
);

export function EverydayLessonNavigation({ currentHref }: { currentHref: string }) {
  const index = lessons.findIndex((lesson) => lesson.href === currentHref);
  if (index < 0) return null;

  const previous = lessons[index - 1];
  const next = lessons[index + 1];

  return (
    <nav className="relative mt-6 flex items-center justify-between gap-4" aria-label="Navegação entre aulas" data-sequence-navigation>
      <div data-scroll-to-top-slot className="absolute right-0 bottom-13 z-10 size-10" />
      <div className="flex min-w-0 items-center gap-2">
        <Button
          href={previous?.href ?? "/everyday-activities"}
          ariaLabel={previous ? `Aula anterior: ${previous.title}` : "Todas as aulas de Everyday Activities"}
          icon={<ChevronLeft />}
        />
        <span className="min-w-0 text-sm font-bold">
          {previous ? `${previous.number} ${previous.title}` : "Everyday Activities"}
        </span>
      </div>
      <div className="flex min-w-0 items-center gap-2 text-right">
        <span className="min-w-0 text-sm font-bold">
          {next ? `${next.number} ${next.title}` : "Everyday Activities"}
        </span>
        <Button
          href={next?.href ?? "/everyday-activities"}
          ariaLabel={next ? `Próxima aula: ${next.title}` : "Todas as aulas de Everyday Activities"}
          icon={<ChevronRight />}
        />
      </div>
    </nav>
  );
}
