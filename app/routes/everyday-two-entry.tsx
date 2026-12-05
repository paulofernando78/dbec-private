import { Navigate, useParams } from "react-router";
import { PageHeader } from "@/components/content/PageHeader";
import { ExpressionLessonSteps } from "@/components/content/ExpressionLessonSteps";
import { Card } from "@/components/ui/Card";
import { Dialogue } from "@/features/Dialogue";
import { FillInTheBlanks } from "@/features/exercises/FillInTheBlanks";
import { Radio } from "@/features/exercises/Radio";
import {
  fillInTheBlanksFromDialogue,
  fillInTheBlanksFromQuestions,
  hasFillInTheBlanks,
} from "@/utils/expressionFillInTheBlanks";
import { everydayTwoEntries, everydayTwoPath } from "@/data/language/expressions/everyday-2/lessons";

export default function EverydayTwoEntry() {
  const { entry } = useParams();
  const current = everydayTwoEntries.find((item) => item.id === entry);

  if (!current) return <Navigate to={everydayTwoPath} replace />;
  const listen = current.dialogue && (
    <Card>
      <Dialogue
        audioSrc={`/media/audio/language/expressions/everyday-2/${current.id}.mp3`}
        context={current.description}
        lines={current.dialogue.lines}
        segmented
      />
    </Card>
  );
  const practice = current.exercises.map(({ instruction, questions }, index) => (
    <Card key={index} title={current.dialogue ? "Practice the Idioms" : "Review"}>
      <Radio instruction={instruction} exercise={{ questions }} questionClassName="rounded-xl bg-(--background) p-4" />
    </Card>
  ));
  const fillInTheBlanks = current.dialogue
    ? fillInTheBlanksFromDialogue(current.dialogue.lines)
    : fillInTheBlanksFromQuestions(
        current.exercises.flatMap(({ questions }) => questions),
      );

  if (hasFillInTheBlanks(fillInTheBlanks)) {
    practice.push(
      <Card
        key="fill-in-the-blanks"
        title={current.dialogue ? "Complete the Expressions" : "Complete the Sentences"}
      >
        <FillInTheBlanks
          instruction={
            current.dialogue
              ? "Complete each line by typing the expression you heard."
              : "Complete each sentence by typing the missing word or words."
          }
          exercise={fillInTheBlanks}
        />
      </Card>,
    );
  }

  return (
    <div className="space-y-4">
      <PageHeader
        eyebrow={`Language • Expressions • Everyday English 2 • ${current.label}`}
        title={current.title}
      />
      {listen && practice.length > 0
        ? <ExpressionLessonSteps key={current.id} backTo={everydayTwoPath} listen={listen} practice={practice} />
        : <>{listen}{practice}</>}
    </div>
  );
}
