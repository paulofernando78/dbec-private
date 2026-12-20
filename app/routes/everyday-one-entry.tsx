import { Navigate, useParams } from "react-router";
import { PageHeader } from "@/components/content/PageHeader";
import { ExpressionLessonSteps } from "@/components/content/ExpressionLessonSteps";
import { Surface } from "@/components/ui/Surface";
import { Dialogue } from "@/features/Dialogue";
import { FillInTheBlanks } from "@/features/exercises/FillInTheBlanks";
import { Radio } from "@/features/exercises/Radio";
import {
  fillInTheBlanksFromDialogue,
  fillInTheBlanksFromQuestions,
  hasFillInTheBlanks,
} from "@/utils/expressionFillInTheBlanks";
import { everydayOneEntries, everydayOnePath } from "@/data/language/expressions/everyday-1/lessons";

export default function EverydayOneEntry() {
  const { entry } = useParams();
  const current = everydayOneEntries.find((item) => item.id === entry);

  if (!current) return <Navigate to={everydayOnePath} replace />;
  const listen = current.dialogue && (
    <Surface>
      <Dialogue
        audioSrc={`/media/audio/language/expressions/everyday-1/${current.id}.mp3`}
        context={current.dialogue.context}
        lines={current.dialogue.lines}
        segmented
      />
    </Surface>
  );
  const practice = current.exercises.map(({ instruction, questions }, index) => (
    <Surface key={index} title={current.dialogue ? "Practice the Idioms" : "Review"}>
      <Radio instruction={instruction} exercise={{ questions }} questionClassName="rounded-xl bg-(--white) p-4" />
    </Surface>
  ));
  const fillInTheBlanks = current.dialogue
    ? fillInTheBlanksFromDialogue(current.dialogue.lines)
    : fillInTheBlanksFromQuestions(
        current.exercises.flatMap(({ questions }) => questions),
      );

  if (hasFillInTheBlanks(fillInTheBlanks)) {
    practice.push(
      <Surface
        key="fill-in-the-blanks"
        title={current.dialogue ? "Complete the Expressions" : "Complete the Sentences"}
      >
        <FillInTheBlanks
          exercise={fillInTheBlanks}
        />
      </Surface>,
    );
  }

  return (
    <div className="space-y-4">
      <PageHeader
        eyebrow={`Language • Expressions • Everyday English 1 • ${current.label}`}
        title={current.title}
      />
      {listen && practice.length > 0
        ? <ExpressionLessonSteps key={current.id} backTo={everydayOnePath} listen={listen} practice={practice} />
        : <>{listen}{practice}</>}
    </div>
  );
}
