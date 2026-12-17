import { useEffect, useState, type ComponentProps } from "react";

import { EverydaySequencePractice } from "@/components/content/EverydaySequencePractice";
import { FlipCards } from "@/components/content/FlipCards";
import { FillInTheBlanks } from "@/features/exercises/FillInTheBlanks";
import {
  completeEverydayUnit,
  everydayUnitSlug,
} from "@/utils/everyday-progress";

type PracticeStep = { id: string; image: string; alt: string };
type VerbBlanks = {
  instruction: string;
  blocks: NonNullable<
    NonNullable<ComponentProps<typeof FillInTheBlanks>["exercise"]>["blocks"]
  >;
};

type EverydayPracticeProps = {
  /** Ex.: `/everyday-activities/taking-a-shower`. */
  unitHref: string;
  steps: readonly PracticeStep[];
  verbs: VerbBlanks;
  practiceTitle?: string;
  sequenceTitle?: string;
  sequenceInstruction?: string;
  practiceId?: string;
};

/**
 * Exercícios de uma unidade do Everyday Activities: ordenar a rotina e completar as lacunas dos verbos. A unidade só conta como concluída com os dois exercícios a 100%; o retell fica de fora.
 */
export function EverydayPractice({
  unitHref,
  steps,
  verbs,
  practiceTitle = "Practice",
  sequenceTitle = "Put the routine in order",
  sequenceInstruction,
  practiceId,
}: EverydayPracticeProps) {
  const [sequenceDone, setSequenceDone] = useState(false);
  const [blanksDone, setBlanksDone] = useState(false);
  const unitSlug = everydayUnitSlug(unitHref);

  useEffect(() => {
    if (sequenceDone && blanksDone) completeEverydayUnit(unitSlug);
  }, [sequenceDone, blanksDone, unitSlug]);

  return (
    <section
      id={practiceId}
      className="mt-4 scroll-mt-4 rounded-xl bg-(--surface) p-4 sm:p-6"
    >
      <h2 className="mb-4 text-2xl font-black">{practiceTitle}</h2>

      <h3 className="mb-3 text-lg font-bold">{sequenceTitle}</h3>
      <EverydaySequencePractice
        steps={steps}
        instruction={sequenceInstruction}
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
  title?: string;
  id?: string;
};

/** Retell the steps: virar cada cartão para conferir a frase da imagem. */
export function EverydayRetell({
  steps,
  title = "Retell the routine",
  id,
}: EverydayRetellProps) {
  return (
    <section
      id={id}
      className="mt-4 scroll-mt-4 rounded-xl bg-(--surface) p-4 sm:p-6"
    >
      <h2 className="mb-4 text-2xl font-black">{title}</h2>
      <p className="mb-4">
        Look at each picture. Say what happens, then, flip the card to check.
      </p>
      <FlipCards
        cards={steps.map((step) => ({
          frontImg: step.image,
          frontAlt: step.alt,
          backContent: step.alt,
        }))}
      />
    </section>
  );
}
