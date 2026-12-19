import { useEffect, useRef, useState, type ComponentProps } from "react";

import { EverydaySequencePractice } from "@/components/content/EverydaySequencePractice";
import { everydayStepAudioUrl } from "@/components/content/EverydayAudio";
import { FlipCards } from "@/components/content/FlipCards";
import { TableOfContents } from "@/components/content/TableOfContents";
import { Card } from "@/components/ui/Card";
import { FillInTheBlanks } from "@/features/exercises/FillInTheBlanks";
import type { EverydaySentence } from "@/components/content/EverydayLanguageControls";

import { TrueFalse, type TrueFalseExercise } from "@/features/exercises/TrueFalse";

type PracticeStep = {
  id: string;
  image: string;
  alt: string;
  sentence: EverydaySentence;
};
type VerbBlanks = {
  blocks: NonNullable<
    NonNullable<ComponentProps<typeof FillInTheBlanks>["exercise"]>["blocks"]
  >;
};

type TrueFalsePractice = {
  exercise: TrueFalseExercise;
};

type EverydayPracticeProps = {
  steps: readonly PracticeStep[];
  verbs: VerbBlanks;
  trueFalse?: TrueFalsePractice;
  practiceTitle?: string;
  practiceId?: string;
  /** Pasta com os MP3s curados da lição para o Fill in the Blanks. */
  audioFolder?: string;
  /** Avisa quando a ordem e as lacunas estão 100% completas. */
  onCompletionChange?: (complete: boolean) => void;
};

/**
 * Exercícios de uma unidade do Everyday Activities: ordenar a rotina e completar as lacunas dos verbos. O retell fica de fora.
 */
export function EverydayPractice({
  steps,
  verbs,
  trueFalse,
  practiceId,
  audioFolder,
  onCompletionChange,
}: EverydayPracticeProps) {
  const [sequenceDone, setSequenceDone] = useState(false);
  const [blanksDone, setBlanksDone] = useState(false);
  const [trueFalseDone, setTrueFalseDone] = useState(!trueFalse);
  const completionRef = useRef(onCompletionChange);
  completionRef.current = onCompletionChange;
  const baseId = practiceId ?? "practice";
  const trueFalseId = `${baseId}-true-false`;
  const sequenceId = `${baseId}-sequence`;
  const blanksId = `${baseId}-blanks`;

  useEffect(() => {
    completionRef.current?.(sequenceDone && blanksDone && trueFalseDone);
  }, [sequenceDone, blanksDone, trueFalseDone]);

  return (
    <section
      id={practiceId}
      className="scroll-mt-4 flex flex-col gap-4"
    >
      <TableOfContents
        title="Practice Activities"
        items={[
          ...(trueFalse
            ? [
                {
                  href: trueFalseId,
                  label: "True or False",
                },
              ]
            : []),
          { href: sequenceId, label: "Put in Order" },
          { href: blanksId, label: "Fill in the Blanks" },
        ]}
      />

      {trueFalse && (
        <Card id={trueFalseId} className="scroll-mt-4">
          <TrueFalse
            exercise={trueFalse.exercise}
            onCompletionChange={setTrueFalseDone}
          />
        </Card>
      )}

      <Card id={sequenceId} className="scroll-mt-4">
        <EverydaySequencePractice
          steps={steps}
          onCompletionChange={setSequenceDone}
        />
      </Card>

      <Card id={blanksId} className="scroll-mt-4">
        <FillInTheBlanks
          audioSources={
            audioFolder
              ? verbs.blocks.map((_, index) =>
                  everydayStepAudioUrl(audioFolder, index),
                )
              : undefined
          }
          exercise={{ blocks: verbs.blocks }}
          onCompletionChange={setBlanksDone}
        />
      </Card>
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
