import { useEffect, useRef, useState, type ComponentProps } from "react";

import { EverydaySequencePractice } from "@/components/content/EverydaySequencePractice";
import { everydayStepAudioUrl } from "@/components/content/EverydayAudio";
import { FlipCards } from "@/components/content/FlipCards";
import { TableOfContents } from "@/components/content/TableOfContents";
import { Surface } from "@/components/ui/Surface";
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
        title="Activities"
        items={[
          ...(trueFalse
            ? [
                {
                  href: trueFalseId,
                  label: "True or False",
                },
              ]
            : []),
          { href: sequenceId, label: "Drag & Order" },
          { href: blanksId, label: "Fill in the Blanks" },
        ]}
      />

      {trueFalse && (
        <Surface id={trueFalseId} title="True or False" className="scroll-mt-4">
          <TrueFalse
            showTitle={false}
            exercise={trueFalse.exercise}
            onCompletionChange={setTrueFalseDone}
          />
        </Surface>
      )}

      <Surface id={sequenceId} title="Drag & Order" className="scroll-mt-4">
        <EverydaySequencePractice
          steps={steps}
          onCompletionChange={setSequenceDone}
        />
      </Surface>

      <Surface id={blanksId} title="Fill in the Blanks" className="scroll-mt-4">
        <FillInTheBlanks
          showTitle={false}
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
      </Surface>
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
    <Surface as="section" id={id} className="scroll-mt-4">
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
    </Surface>
  );
}
