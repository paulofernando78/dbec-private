import { useEffect, useRef, useState, type ComponentProps } from "react";

import { EverydaySequencePractice } from "@/components/content/EverydaySequencePractice";
import { FlipCards } from "@/components/content/FlipCards";
import { FillInTheBlanks } from "@/features/exercises/FillInTheBlanks";
import type { EverydaySentence } from "@/components/content/EverydayLanguageControls";

type PracticeStep = {
  id: string;
  image: string;
  alt: string;
  sentence: EverydaySentence;
};
type VerbBlanks = {
  instruction: string;
  blocks: NonNullable<
    NonNullable<ComponentProps<typeof FillInTheBlanks>["exercise"]>["blocks"]
  >;
};

type EverydayPracticeProps = {
  steps: readonly PracticeStep[];
  verbs: VerbBlanks;
  practiceTitle?: string;
  sequenceTitle?: string;
  practiceId?: string;
  /** Avisa quando a ordem e as lacunas estão 100% completas. */
  onCompletionChange?: (complete: boolean) => void;
};

/**
 * Exercícios de uma unidade do Everyday Activities: ordenar a rotina e completar as lacunas dos verbos. O retell fica de fora.
 */
export function EverydayPractice({
  steps,
  verbs,
  sequenceTitle = "Put the routine in order",
  practiceId,
  onCompletionChange,
}: EverydayPracticeProps) {
  const [sequenceDone, setSequenceDone] = useState(false);
  const [blanksDone, setBlanksDone] = useState(false);
  const completionRef = useRef(onCompletionChange);
  completionRef.current = onCompletionChange;

  useEffect(() => {
    completionRef.current?.(sequenceDone && blanksDone);
  }, [sequenceDone, blanksDone]);

  return (
    <section
      id={practiceId}
      className="scroll-mt-4 rounded-xl bg-(--surface) p-4 sm:p-6"
    >
      <h3 className="mb-3 text-lg font-bold">{sequenceTitle}</h3>
      <EverydaySequencePractice
        steps={steps}
        onCompletionChange={setSequenceDone}
      />

      <h3 className="mb-3 mt-8 text-lg font-bold">Fill in the blanks</h3>
      <FillInTheBlanks
        instruction={verbs.instruction}
        exercise={{ blocks: verbs.blocks }}
        onCompletionChange={setBlanksDone}
      />
    </section>
  );
}

type EverydayRetellProps = {
  steps: readonly PracticeStep[];
  id?: string;
};

/** Retell the steps: virar cada cartão para conferir a imagem do passo. */
export function EverydayRetell({ steps, id }: EverydayRetellProps) {
  return (
    <section
      id={id}
      className="scroll-mt-4 rounded-xl bg-(--surface) p-4 sm:p-6"
    >
      <p className="mb-4">
        Look at each number. Say what happens in that step, then flip the card
        to check.
      </p>
      <FlipCards
        cards={steps.map((step, index) => ({
          frontContent: (
            <span className="font-luckiest-guy text-5xl leading-none text-slate-700">
              {String(index + 1)}
            </span>
          ),
          backImg: step.image,
          backAlt: step.alt,
        }))}
      />
    </section>
  );
}
