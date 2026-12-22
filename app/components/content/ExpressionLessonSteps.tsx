import type { ReactNode } from "react";
import { useLocation, useNavigate, useSearchParams } from "react-router";

import { SequenceNavigation } from "@/components/content/SequenceNavigation";
import { StepPills } from "@/components/content/StepPills";
import { TableOfContents } from "@/components/content/TableOfContents";
import {
  PracticeActivities,
  practicePageHeading,
  practiceStepLabel,
  type PracticeActivity,
  type PracticeLevel,
} from "@/components/content/PracticeActivities";

type ExpressionStepSlug = "listen" | "practice-one" | "practice-two";

type Props = {
  listen?: ReactNode;
  lower: readonly PracticeActivity[];
  higher: readonly PracticeActivity[];
  backTo: string;
};

const practiceLevelForSlug = (
  slug: ExpressionStepSlug,
): PracticeLevel | undefined =>
  slug === "practice-one" ? "lower" : slug === "practice-two" ? "higher" : undefined;

export function ExpressionLessonSteps({
  listen,
  lower,
  higher,
  backTo,
}: Props) {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();

  const steps: { slug: ExpressionStepSlug; label: string }[] = [
    ...(listen ? [{ slug: "listen" as const, label: "Listen" }] : []),
    { slug: "practice-one", label: practiceStepLabel("lower") },
    { slug: "practice-two", label: practiceStepLabel("higher") },
  ];

  const rawStep = searchParams.get("step");
  const normalizedStep = rawStep === "practice" ? "practice-one" : rawStep;
  const stepIndex = steps.findIndex((item) => item.slug === normalizedStep);
  const current = stepIndex >= 0 ? steps[stepIndex] : undefined;

  const goToStep = (slug: ExpressionStepSlug) => {
    setSearchParams((previous) => {
      const next = new URLSearchParams(previous);
      next.set("step", slug);
      return next;
    });
  };

  const goToBase = () => {
    setSearchParams((previous) => {
      const next = new URLSearchParams(previous);
      next.delete("step");
      return next;
    });
  };

  if (!current) {
    return (
      <>
        <TableOfContents
          items={steps.map((step) => ({
            to: `${location.pathname}?step=${step.slug}`,
            label: step.label,
          }))}
        />
        <SequenceNavigation
          previousLabel="Expressions"
          onPrevious={() => navigate(backTo)}
          ariaLabel="Expression lesson steps"
        />
      </>
    );
  }

  const practiceLevel = practiceLevelForSlug(current.slug);

  return (
    <>
      <StepPills
        items={steps.map((step) => ({ id: step.slug, label: step.label }))}
        currentIndex={stepIndex}
        onSelect={(slug) => goToStep(slug as ExpressionStepSlug)}
        className="mb-4 mt-4"
      />
      {current.slug === "listen" ? (
        listen
      ) : practiceLevel ? (
        <PracticeActivities
          id={`practice-${practiceLevel}`}
          heading={practicePageHeading(practiceLevel)}
          activities={practiceLevel === "lower" ? lower : higher}
        />
      ) : null}
    </>
  );
}
