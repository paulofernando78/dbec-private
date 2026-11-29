import { useEffect, useState, type ReactNode } from "react";
import { useNavigate, useSearchParams } from "react-router";

import { SequenceNavigation } from "@/components/content/SequenceNavigation";

type Props = {
  listen: ReactNode;
  practice: ReactNode;
  backTo: string;
};

export function ExpressionLessonSteps({ listen, practice, backTo }: Props) {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const step = searchParams.get("step") === "practice" ? "practice" : "listen";
  const [practiceOpened, setPracticeOpened] = useState(false);

  useEffect(() => {
    if (step === "practice") setPracticeOpened(true);
  }, [step]);

  const showPractice = () => {
    setSearchParams((previous) => {
      const next = new URLSearchParams(previous);
      next.set("step", "practice");
      return next;
    });
  };
  const showListen = () => {
    setSearchParams((previous) => {
      const next = new URLSearchParams(previous);
      next.delete("step");
      return next;
    });
  };

  return (
    <>
      <p className="mb-4 inline-block rounded-full border border-gray-300 px-3 py-1 text-sm font-bold">
        {step === "listen" ? "Listen — Step 1 of 2" : "Practice — Step 2 of 2"}
      </p>
      {step === "listen" && listen}
      <div className={step === "practice" ? "" : "hidden"} aria-hidden={step !== "practice"}>
        {(practiceOpened || step === "practice") && practice}
      </div>
      <SequenceNavigation
        previousLabel={step === "listen" ? "Expressions" : "Listen"}
        nextLabel={step === "listen" ? "Practice" : "Expressions"}
        onPrevious={() => step === "listen" ? navigate(backTo) : showListen()}
        onNext={() => step === "listen" ? showPractice() : navigate(backTo)}
        ariaLabel="Expression lesson steps"
      />
    </>
  );
}
