import { Link, Navigate, useParams } from "react-router";

import { PageHeader } from "@/components/content/PageHeader";
import { ExpressionLessonSteps } from "@/components/content/ExpressionLessonSteps";
import { Card } from "@/components/ui/Card";
import { businessTwoGroups, businessTwoPath, businessTwoReviewElevenToFifteen, businessTwoReviewOneToFive, businessTwoReviewSixteenToTwenty, businessTwoReviewSixToTen, businessTwoReviewTwentyOneToTwentyFive, businessTwoReviewTwentySixToThirty } from "@/data/language/expressions/business-2/business-two";
import { Dialogue } from "@/features/Dialogue";
import { FillInTheBlanks } from "@/features/exercises/FillInTheBlanks";
import { Radio } from "@/features/exercises/Radio";
import {
  fillInTheBlanksFromDialogue,
  fillInTheBlanksFromQuestions,
  hasFillInTheBlanks,
} from "@/utils/expressionFillInTheBlanks";

export default function BusinessTwoLesson() {
  const { lesson } = useParams();
  const entry = businessTwoGroups.flatMap(({ entries }) => entries)
    .find(({ slug }) => slug === lesson);
  if (!entry) return <Navigate to={businessTwoPath} replace />;
  const { content } = entry;
  const reviewExercise = entry.slug === "review-1-5"
    ? businessTwoReviewOneToFive
    : entry.slug === "review-6-10"
      ? businessTwoReviewSixToTen
      : entry.slug === "review-11-15"
        ? businessTwoReviewElevenToFifteen
        : entry.slug === "review-16-20"
          ? businessTwoReviewSixteenToTwenty
          : entry.slug === "review-21-25"
            ? businessTwoReviewTwentyOneToTwentyFive
            : entry.slug === "review-26-30"
              ? businessTwoReviewTwentySixToThirty
      : undefined;
  const reviewFillInTheBlanks = reviewExercise
    ? fillInTheBlanksFromQuestions(reviewExercise.questions)
    : undefined;
  const dialogueFillInTheBlanks = content
    ? fillInTheBlanksFromDialogue(content.lines)
    : undefined;

  return (
    <div>
      <PageHeader
        eyebrow={`Language • Expressions • Business 2 • ${entry.label}`}
        title={entry.title}
      />
      {!content && !reviewExercise ? (
        <Card>
          <p className="mb-4 italic">Coming soon.</p>
          <Link to={businessTwoPath} className="font-bold underline">Back to Business 2</Link>
        </Card>
      ) : reviewExercise ? (
        <>
          <Card title="Practice the Idioms">
            <Radio instruction={reviewExercise.instruction} exercise={reviewExercise} questionClassName="rounded-xl bg-(--background) p-4" />
          </Card>
          {reviewFillInTheBlanks && hasFillInTheBlanks(reviewFillInTheBlanks) && (
            <Card title="Complete the Sentences" className="mt-4">
              <FillInTheBlanks
                instruction="Complete each sentence by typing the missing word or words."
                exercise={reviewFillInTheBlanks}
              />
            </Card>
          )}
        </>
      ) : (
        <ExpressionLessonSteps key={entry.slug} backTo={businessTwoPath} listen={<Card>
            <Dialogue
              audioSrc={`/media/audio/language/expressions/business-2/${entry.slug}.mp3`}
              context={content!.context}
              lines={content!.lines}
              segmented
            />
          </Card>} practice={<>
            {content!.exercise && (
              <Card title="Practice the Idioms">
                <Radio
                  instruction={content!.exercise.instruction ?? "Choose the most appropriate response to each question."}
                  exercise={content!.exercise}
                  questionClassName="rounded-xl bg-(--background) p-4"
                />
              </Card>
            )}
            {dialogueFillInTheBlanks && hasFillInTheBlanks(dialogueFillInTheBlanks) && (
              <Card title="Complete the Expressions" className="mt-4">
                <FillInTheBlanks
                  instruction="Complete each line by typing the expression you heard."
                  exercise={dialogueFillInTheBlanks}
                />
              </Card>
            )}
          </>} />
      )}
    </div>
  );
}
