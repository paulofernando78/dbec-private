import type { LessonStepData } from "@/data/learn/course/lesson-step-types";
import type { PracticeLevel } from "@/components/content/PracticeActivities";
import { CanYouStep } from "./CanYouStep";
import { ConceptCheckStep } from "./ConceptCheckStep";
import { GetReadyStep } from "./GetReadyStep";
import { LanguageFocusStep } from "./LanguageFocusStep";
import { ListenStep } from "./ListenStep";
import { ReviewStep } from "./ReviewStep";
import { TryItStep } from "./TryItStep";
import { UseItStep } from "./UseItStep";

export function StepRenderer({
  data,
  practiceBlock,
  onStepCompletionChange,
  onReviewComplete,
}: {
  data: LessonStepData;
  practiceBlock?: PracticeLevel;
  onStepCompletionChange: (complete: boolean) => void;
  onReviewComplete: () => void;
}) {
  const Component = data.component;
  let step;

  switch (data.type) {
    case "get-ready":
      step = <GetReadyStep data={data} />;
      break;
    case "listen":
      step = <ListenStep data={data} onCompletionChange={onStepCompletionChange} />;
      break;
    case "language-focus":
      step = <LanguageFocusStep data={data} />;
      break;
    case "concept-check":
      step = <ConceptCheckStep data={data} onCompletionChange={onStepCompletionChange} />;
      break;
    case "try-it":
      step = (
        <TryItStep
          key={practiceBlock ?? "practice"}
          data={data}
          practiceBlock={practiceBlock}
          onCompletionChange={onStepCompletionChange}
        />
      );
      break;
    case "use-it":
      step = <UseItStep data={data} />;
      break;
    case "can-you":
      step = <CanYouStep data={data} onCompletionChange={onStepCompletionChange} />;
      break;
    case "review":
      step = <ReviewStep data={data} onComplete={onReviewComplete} />;
      break;
  }

  return (
    <>
      {step}
      {Component && (
        <div className="mt-4">
          <Component />
        </div>
      )}
    </>
  );
}
