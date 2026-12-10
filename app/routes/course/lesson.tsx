import { useSession } from "@/hooks/useSession";
import { useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router";

import { PageHeader } from "@/components/content/PageHeader";
import { TableOfContents } from "@/components/content/TableOfContents";
import { SequenceNavigation } from "@/components/content/SequenceNavigation";
import { StepRenderer } from "@/components/course/steps/StepRenderer";
import { levels } from "@/data/learn/course";
import { lessonRegistry } from "@/data/learn/course/lesson-registry";
import { travel } from "@/data/learn/specific-purposes/travel";
import { completeLesson, completeLessonStep, isLessonStepCompleted } from "@/utils/course-progress";

/** Steps com exercícios que contam para concluir a lição. */
const EXERCISE_STEP_TYPES = new Set(["listen", "concept-check", "try-it", "can-you"]);

export function meta() {
  return [
    { title: "Lesson | Daily Basis English Course" },
    { name: "robots", content: "noindex, nofollow" },
  ];
}

export default function LessonPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const {
    level: routeLevel,
    unit = "1",
    lesson = "1",
    step,
  } = useParams();
  const isTravel = location.pathname.startsWith("/travel/");
  const level = isTravel ? "travel" : (routeLevel ?? "a1");
  const sectionPath = isTravel ? "/travel" : `/course/${level}`;
  const lessonData =
    lessonRegistry[`${level}/${unit}/${lesson}` as keyof typeof lessonRegistry];
  const levelData = isTravel ? travel : levels[level as keyof typeof levels];
  const isFreeLesson = level === "a1" && Number(unit) <= 3;
  const [stepCompletion, setStepCompletion] = useState<Record<string, boolean>>(
    {},
  );
  const session = useSession();
  const isAuthenticated = session === undefined ? null : Boolean(session);

  useEffect(() => {
    if (!isFreeLesson && isAuthenticated === false) {
      navigate(sectionPath, { replace: true });
      window.dispatchEvent(new Event("dbec:open-login"));
    }
  }, [isAuthenticated, isFreeLesson, navigate, sectionPath]);

  useEffect(() => {
    if (!lessonData) return;

    const stored: Record<string, boolean> = {};
    lessonData.steps.forEach((item) => {
      stored[item.slug] = isLessonStepCompleted(level, unit, lesson, item.slug);
    });
    setStepCompletion(stored);
  }, [level, unit, lesson, lessonData]);

  // Uma lição só conta como concluída com todos os exercícios e o Can You feitos.
  const requiredStepSlugs =
    lessonData && !lessonData.isCheckpoint
      ? lessonData.steps
          .filter((item) => EXERCISE_STEP_TYPES.has(item.type))
          .map((item) => item.slug)
      : [];
  const allRequiredStepsComplete =
    requiredStepSlugs.length > 0 &&
    requiredStepSlugs.every((slug) => stepCompletion[slug]);

  useEffect(() => {
    if (!lessonData || lessonData.isCheckpoint) return;
    if (!allRequiredStepsComplete) return;

    completeLesson(level, unit, lesson);
  }, [allRequiredStepsComplete, level, unit, lesson, lessonData]);

  if (!lessonData || !levelData) return <p>Lesson not found.</p>;
  if (!isFreeLesson && isAuthenticated !== true) return null;

  const stepIndex = Math.max(
    0,
    lessonData.steps.findIndex((item) => item.slug === step),
  );
  const current = lessonData.steps[stepIndex];
  const previous = lessonData.steps[stepIndex - 1];
  const next = lessonData.steps[stepIndex + 1];
  const isLastStep = !next;

  const reportStepCompletion = (complete: boolean) => {
    const slug = current.slug;

    if (complete && !stepCompletion[slug]) {
      completeLessonStep(level, unit, lesson, slug);
    }

    setStepCompletion((previousCompletion) =>
      previousCompletion[slug] === complete
        ? previousCompletion
        : { ...previousCompletion, [slug]: complete },
    );
  };

  // O último passo só libera quando todos os exercícios e o Can You estão feitos.
  const nextDisabled =
    isLastStep && !lessonData.isCheckpoint && !allRequiredStepsComplete;

  const basePath = `${sectionPath}/unit/${unit}/lesson/${lesson}`;
  const go = (slug: string) => navigate(`${basePath}/${slug}`);
  const finish = () => {
    if (lessonData.isCheckpoint) {
      navigate(sectionPath);
      return;
    }

    if (requiredStepSlugs.length === 0) completeLesson(level, unit, lesson);
    navigate(sectionPath);
  };

  const pageHeader = (
    <PageHeader
      eyebrow="Learn • Course"
      title={`${levelData.code} ${levelData.name}`}
      subtitle={levelData.subtitle}
      description={levelData.description}
      footer={`${levelData.units.length} units available`}
      trail={[
        {
          label: isTravel ? "Travel" : "Course",
          to: isTravel ? "/travel" : "/course",
        },
        { label: `${levelData.code} ${levelData.name}`, to: sectionPath },
        ...(step ? [{ label: lessonData.lesson.title, to: basePath }] : []),
      ]}
      trailTitle={step ? current.label : lessonData.lesson.title}
      variant="level"
      levelTheme={levelData.theme}
    />
  );

  const lessonHeading = (
    <header className="grid grid-cols-2 overflow-hidden rounded-xl border border-slate-300 max-[560px]:grid-cols-1">
      <div className="p-4 bg-gray-200">
        <p className="text-xs font-bold uppercase text-orange-700">
          Unit {lessonData.unit.number}
        </p>
        <h1 className="text-xl font-black">{lessonData.unit.title}</h1>
      </div>
      <div className="border-l border-slate-300 p-4 max-[560px]:border-l-0 max-[560px]:border-t">
        <p className="text-xs font-bold uppercase text-orange-700">
          Lesson {lessonData.lesson.number}
        </p>
        <h2 className="text-xl font-black">{lessonData.lesson.title}</h2>
      </div>
    </header>
  );

  if (!step || !lessonData.steps.some((item) => item.slug === step)) {
    return (
      <div className="w-full">
        {pageHeader}
        {lessonHeading}
        <div className="mt-4">
          <TableOfContents
            items={lessonData.steps.map((item) => ({
              to: `${basePath}/${item.slug}`,
              label: item.label,
            }))}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="w-full">
      {pageHeader}
      {lessonHeading}

      <p className="mt-4 inline-block rounded-full border border-gray-300 px-3 py-1 text-sm font-bold mb-12">
        {current.slug.charAt(0).toUpperCase() +
          current.slug.slice(1).replaceAll("-", " ")}
        {" — Step "}
        {stepIndex + 1} of {lessonData.steps.length}
      </p>

      <StepRenderer
        key={location.key}
        data={current}
        onReviewComplete={() => {
          if (lessonData.isCheckpoint) completeLesson(level, unit, lesson);
        }}
        onStepCompletionChange={reportStepCompletion}
      />

      {nextDisabled && (
        <p className="mt-4 text-sm font-semibold text-slate-500" role="status">
          Finish every exercise in this lesson and check all the Can You items to
          complete it.
        </p>
      )}

      <SequenceNavigation
        previousLabel={previous?.label ?? "Table of Contents"}
        nextLabel={next?.label ?? (isTravel ? "Travel" : "Course")}
        onPrevious={() =>
          previous ? go(previous.slug) : navigate(basePath)
        }
        nextDisabled={nextDisabled}
        onNext={() => {
          if (nextDisabled) return;
          if (next) go(next.slug);
          else finish();
        }}
        ariaLabel="Lesson steps"
      />
    </div>
  );
}
