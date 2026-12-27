import { useSession } from "@/hooks/useSession";
import { useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router";

import { PageHeader } from "@/components/content/PageHeader";
import { LessonSteps } from "@/components/content/LessonSteps";
import { StepRenderer } from "@/components/course/steps/StepRenderer";
import { levels } from "@/data/learn/course";
import type { LessonStepData } from "@/data/learn/course/lesson-step-types";
import { lessonRegistry } from "@/data/learn/course/lesson-registry";
import {
  practiceStepLabel,
  type PracticeLevel,
} from "@/components/content/PracticeActivities";
import { travel } from "@/data/learn/specific-purposes/travel";
import {
  completeLesson,
  completeLessonStep,
  isLessonStepCompleted,
} from "@/utils/course-progress";

/** Steps com exercícios que contam para concluir a lição. */
const EXERCISE_STEP_TYPES = new Set([
  "listen",
  "concept-check",
  "try-it",
  "can-you",
]);

type LessonDisplayStep = LessonStepData & {
  practiceBlock?: PracticeLevel;
};

/** Cada Try It aparece no sumário como Practice One e Practice Two. */
const expandLessonSteps = (
  steps: readonly LessonStepData[],
): LessonDisplayStep[] =>
  steps.flatMap((item): LessonDisplayStep[] => {
    if (item.type !== "try-it") return [item];

    return [
      {
        ...item,
        label: practiceStepLabel("lower"),
        practiceBlock: "lower",
      },
      {
        ...item,
        slug: `${item.slug}-two`,
        label: practiceStepLabel("higher"),
        practiceBlock: "higher",
      },
    ];
  });

export function meta() {
  return [
    { title: "Lesson | Daily Basis English Course" },
    { name: "robots", content: "noindex, nofollow" },
  ];
}

export default function LessonPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { level: routeLevel, unit = "1", lesson = "1", step } = useParams();
  const isTravel = location.pathname.startsWith("/travel/");
  const level = isTravel ? "travel" : (routeLevel ?? "a1");
  const sectionPath = isTravel ? "/travel" : `/course/${level}`;
  const lessonData =
    lessonRegistry[`${level}/${unit}/${lesson}` as keyof typeof lessonRegistry];
  const displayedSteps = lessonData
    ? expandLessonSteps(lessonData.steps)
    : [];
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
    expandLessonSteps(lessonData.steps).forEach((item) => {
      stored[item.slug] = isLessonStepCompleted(level, unit, lesson, item.slug);
    });
    setStepCompletion(stored);
  }, [level, unit, lesson, lessonData]);

  // Uma lição só conta como concluída com todos os exercícios e o Can You feitos.
  const requiredStepSlugs =
    lessonData && !lessonData.isCheckpoint
      ? displayedSteps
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
    displayedSteps.findIndex((item) => item.slug === step),
  );
  const current = displayedSteps[stepIndex];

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

  const basePath = `${sectionPath}/unit/${unit}/lesson/${lesson}`;

  const pageHeader = (
    <PageHeader
      eyebrow="Learn • Course"
      title={`${levelData.code} ${levelData.name}`}
      subtitle={levelData.subtitle}
      description={levelData.description}
      footer={`${levelData.units.length} units available`}
      trail={[
        ...(isTravel ? [{ label: "Travel", to: "/travel" }] : []),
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

  return (
    <LessonSteps
      basePath={basePath}
      steps={displayedSteps}
      currentStep={step}
      header={
        <>
          {pageHeader}
          {lessonHeading}
        </>
      }
      renderStep={() => (
        <StepRenderer
          key={location.key}
          data={current}
          practiceBlock={current.practiceBlock}
          onReviewComplete={() => {
            if (lessonData.isCheckpoint) completeLesson(level, unit, lesson);
          }}
          onStepCompletionChange={reportStepCompletion}
        />
      )}
      levelTheme={levelData.theme}
      skipOverview
    />
  );
}
