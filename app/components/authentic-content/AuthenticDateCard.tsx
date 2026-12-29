import { Clock2 } from "lucide-react";
import { useNavigate } from "react-router";

import { ProgressCollectionCard } from "@/components/content/ProgressCollectionCard";

type AuthenticDateLesson = {
  href: string;
  label: string;
  description: string;
  publishedAt: string;
  duration: string;
};

type AuthenticDateCardProps = {
  year: string;
  lessons: AuthenticDateLesson[];
  lessonCompletion: Record<string, boolean>;
  onLessonCompletionChange: (lessonId: string, completed: boolean) => void;
};

export function AuthenticDateCard({
  year,
  lessons,
  lessonCompletion,
  onLessonCompletionChange,
}: AuthenticDateCardProps) {
  const navigate = useNavigate();
  const completedLessons = lessons.filter(
    (lesson) => lessonCompletion[lesson.href],
  ).length;

  const resetDate = () => {
    lessons.forEach((lesson) => {
      if (lessonCompletion[lesson.href]) {
        onLessonCompletionChange(lesson.href, false);
      }
    });
  };

  return (
    <ProgressCollectionCard
      className="mb-4"
      title={year}
      completedCount={completedLessons}
      totalCount={lessons.length}
      resetAriaLabel={`Reset progress for ${year}`}
      onReset={resetDate}
      disableResetWhenEmpty
      items={lessons.map(({ publishedAt, href, ...lesson }) => {
        const isCompleted = lessonCompletion[href] ?? false;

        return {
          id: href,
          eyebrow: new Date(`${publishedAt}T00:00:00`).toLocaleDateString(
            "en-US",
            { month: "long", day: "numeric" },
          ),
          title: lesson.label,
          description: lesson.description,
          meta: (
            <span className="inline-flex items-center gap-1.5">
              <Clock2 aria-hidden="true" className="size-5 shrink-0" />
              <span>{lesson.duration}</span>
            </span>
          ),
          isCompleted,
          isLocked: false,
          ariaLabel: `${isCompleted ? "Completed" : "Open"} ${lesson.label}`,
          onClick: () => navigate(href),
        };
      })}
    />
  );
}
