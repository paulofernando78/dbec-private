import { Navigate, useParams } from "react-router";
import {
  useEffect,
  useRef,
  useState,
  type ComponentProps,
  type ReactNode,
} from "react";

// Content routes
import { authenticContentsTedEdRoutes } from "@/data/learn/ted-ed";
import { authenticContentTedEdLessons } from "@/data/learn/ted-ed/ted-ed-lessons-card-data";

import { PageHeader } from "@/components/content/PageHeader";
import { LessonSteps } from "@/components/content/LessonSteps";
import { GetReadyStep } from "@/components/course/steps/GetReadyStep";
import { Surface } from "@/components/ui/Surface";
import { List } from "@/components/content/List";
import { KeyVocabulary } from "@/components/content/KeyVocabulary";
import { VideoPlayer } from "@/components/ui/VideoPlayer";
import { Script } from "@/components/content/Script";
import { Radio } from "@/features/exercises/Radio";
import { Guess } from "@/features/exercises/Guess";
import { FillInTheBlanks } from "@/features/exercises/FillInTheBlanks";
import { Unscramble } from "@/features/exercises/Unscramble";
import { EverydaySequencePractice } from "@/components/content/EverydaySequencePractice";
import {
  PracticeActivities,
  practicePageHeading,
  practiceStepLabel,
  type PracticeActivity,
  type PracticeLevel,
} from "@/components/content/PracticeActivities";
import { VocabularyReview } from "@/components/authentic-content/VocabularyReview";
import {
  VideoSequence,
  type VideoSequenceQuestion,
  type VideoSequenceVideo,
} from "@/components/authentic-content/VideoSequence";

const lessonSteps = [
  { slug: "before-watching", label: "Get Ready" },
  { slug: "vocabulary", label: "Key Vocabulary" },
  { slug: "gist", label: "Gist" },
  { slug: "details", label: "Details" },
  { slug: "review", label: "Review" },
  { slug: "practice-one", label: practiceStepLabel("lower") },
  { slug: "practice-two", label: practiceStepLabel("higher") },
  { slug: "follow-up-discussion", label: "Follow-up discussion" },
] as const;

const detailsInstruction = "Watch again for specific information.";

const fullMonthNames: Record<string, string> = {
  Jan: "January",
  Feb: "February",
  Mar: "March",
  Apr: "April",
  Jun: "June",
  Jul: "July",
  Aug: "August",
  Sep: "September",
  Oct: "October",
  Nov: "November",
  Dec: "December",
};

const expandMonthName = (date: string) =>
  date.replace(/^([A-Z][a-z]{2})(?=\s)/, (month) => fullMonthNames[month] ?? month);

/** Texto simples de um conteúdo rico, para as perguntas do Get Ready. */
const richText = (value: unknown): string => {
  if (typeof value === "string") return value;
  if (Array.isArray(value)) return value.map(richText).join("");
  if (!value || typeof value !== "object") return "";

  const item = value as Record<string, unknown>;
  if (typeof item.part === "string") return item.part;

  return richText(item.parts ?? item.content ?? "");
};

type PracticeStepProps = {
  block: PracticeLevel;
  guess: ComponentProps<typeof Guess>;
  guessFillInTheBlanks?: ComponentProps<typeof FillInTheBlanks>;
  dragAndOrder?: Omit<
    ComponentProps<typeof EverydaySequencePractice>,
    "onCompletionChange"
  >;
  fillInTheBlanks: ComponentProps<typeof FillInTheBlanks>;
  unscramble: ComponentProps<typeof Unscramble>;
  /** Avisa quando todos os exercícios do passo estão a 100%. */
  onCompletionChange?: (complete: boolean) => void;
};

/** Step de Practice do TED-Ed: concluído quando os exercícios com "Check" estão feitos. */
function PracticeStep({
  block,
  guess,
  guessFillInTheBlanks,
  dragAndOrder,
  fillInTheBlanks,
  unscramble,
  onCompletionChange,
}: PracticeStepProps) {
  const [checks, setChecks] = useState<Record<string, boolean>>({});
  const completionRef = useRef(onCompletionChange);
  completionRef.current = onCompletionChange;

  const report =
    (key: string) =>
    (complete: boolean) =>
      setChecks((previous) =>
        previous[key] === complete
          ? previous
          : { ...previous, [key]: complete },
      );

  // O Guess não tem botão "Check", então não conta para concluir a lesson.
  const keys =
    block === "lower"
      ? [
          ...(guessFillInTheBlanks ? ["guess-blanks"] : []),
          "blanks",
        ]
      : [
          ...(dragAndOrder ? ["drag-order"] : []),
          "unscramble",
        ];
  const complete = keys.every((key) => checks[key]);

  useEffect(() => {
    completionRef.current?.(complete);
  }, [complete]);

  const lower: PracticeActivity[] = [
    {
      id: "practice-guess",
      title: "Guess",
      content: <Guess {...guess} />,
    },
    ...(guessFillInTheBlanks
      ? [
          {
            id: "practice-guess-blanks",
            title: "Guess Fill in the Blanks",
            content: (
              <FillInTheBlanks
                {...guessFillInTheBlanks}
                showTitle={false}
                onCompletionChange={report("guess-blanks")}
              />
            ),
          },
        ]
      : []),
    {
      id: "practice-blanks",
      title: "Fill in the Blanks",
      content: (
        <FillInTheBlanks
          {...fillInTheBlanks}
          showTitle={false}
          onCompletionChange={report("blanks")}
        />
      ),
    },
  ];

  const higher: PracticeActivity[] = [
    ...(dragAndOrder
      ? [
          {
            id: "practice-drag-order",
            title: "Drag & Order",
            content: (
              <EverydaySequencePractice
                {...dragAndOrder}
                onCompletionChange={report("drag-order")}
              />
            ),
          },
        ]
      : []),
    {
      id: "practice-unscramble",
      title: "Unscramble",
      content: (
        <Unscramble
          {...unscramble}
          onCompletionChange={report("unscramble")}
        />
      ),
    },
  ];

  return (
    <PracticeActivities
      id={`practice-${block}`}
      heading={practicePageHeading(block)}
      activities={block === "lower" ? lower : higher}
    />
  );
}

export default function AuthenticContents() {
  const { category, slug, step } = useParams();
  const lessonHref = `/authentic-content/${category}/${slug}`;
  const lessonCard =
    category === "ted-ed"
      ? authenticContentTedEdLessons.find((card) => card.href === lessonHref)
      : undefined;

  // Passos que contam: os exercícios com "Check" e o Key Vocabulary.
  const checkableSteps = [
    "vocabulary",
    "practice-one",
    "practice-two",
  ];
  const [stepCompletion, setStepCompletion] = useState<
    Record<string, boolean>
  >({});
  const markedRef = useRef(false);
  const allCheckableDone = checkableSteps.every(
    (stepSlug) => stepCompletion[stepSlug],
  );

  useEffect(() => {
    if (!allCheckableDone || markedRef.current) return;

    markedRef.current = true;
    fetch("/api/lesson-progress", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ lessonId: lessonHref, completed: true }),
    }).catch(() => {
      markedRef.current = false;
    });
  }, [allCheckableDone, lessonHref]);

  let contents;

  switch (category) {
    case "ted-ed":
      contents = authenticContentsTedEdRoutes;
      break;

    default:
      contents = undefined;
  }

  const content =
    slug && contents ? contents[slug as keyof typeof contents] : undefined;

  if (!content) {
    return <Navigate to="/authentic-content" replace />;
  }

  const practice = content.sections.practice as typeof content.sections.practice & {
    guessFillInTheBlanks?: ComponentProps<typeof FillInTheBlanks>;
    dragAndOrder?: ComponentProps<typeof EverydaySequencePractice>;
    unscramble?: ComponentProps<typeof Unscramble> & {
      sentences?: NonNullable<
        NonNullable<ComponentProps<typeof Unscramble>["exercise"]>["items"]
      >;
    };
  };
  const guessFillInTheBlanks = practice.guessFillInTheBlanks;
  const dragAndOrder = practice.dragAndOrder;
  const normalizeUnscramble = ({
    sentences,
    ...unscramble
  }: NonNullable<typeof practice.unscramble>): ComponentProps<
    typeof Unscramble
  > =>
    unscramble.exercise || !sentences
      ? unscramble
      : { ...unscramble, exercise: { items: sentences } };
  const unscramble = normalizeUnscramble(
    practice.unscramble as NonNullable<typeof practice.unscramble>,
  );
  const beforeWatching = content.sections.beforeWatching as ComponentProps<
    typeof List
  > & {
    image?: string;
    imageAlt?: string;
  };
  const details = content.sections.details as {
    video?: VideoSequenceVideo;
    questions?: VideoSequenceQuestion[];
    radio?: ComponentProps<typeof Radio>;
  };
  const hasVideoSequence = Boolean(details.video && details.questions?.length);

  const basePath = `/authentic-content/${category}/${slug}`;  const getReadySlides = [
    {
      image: beforeWatching.image,
      audio: false as const,
      quote: "",
      discuss: {
        interaction: ["pairs", "teacher-class"] as const,
        questions: (beforeWatching.items ?? []).map((item) => ({
          prompt: richText(item.content),
          support: item.suggestedAnswer ? [item.suggestedAnswer] : undefined,
        })),
      },
    },
  ];
  const reportStep =
    (stepSlug: string) =>
    (complete: boolean) =>
      setStepCompletion((previous) =>
        previous[stepSlug] === complete
          ? previous
          : { ...previous, [stepSlug]: complete },
      );

  const stepBlocks: Record<string, ReactNode> = {
    "before-watching": (
      <section id="before-watching" className="scroll-mt-4">
        <GetReadyStep
          data={{
            type: "get-ready",
            slug: "before-watching",
            label: "Get Ready",
            slides: getReadySlides,
          }}
        />
      </section>
    ),
    
    vocabulary: (
      <KeyVocabulary
        id="vocabulary"
        groups={[{ words: content.sections.vocabulary.words }]}
        onCompletionChange={reportStep("vocabulary")}
      />
    ),

    gist: (
      <Surface className="grid gap-4">
        <div className="rounded-xl bg-(--white) p-4">
          <VideoPlayer {...content.sections.gist.videoPlayer} />
        </div>
        <div className="rounded-xl bg-(--white) p-4">
          <Radio {...content.sections.gist.radio} />
        </div>
      </Surface>
    ),

    details: (
      <Surface className="grid gap-4">
        <div className="rounded-xl bg-(--white) p-4">
          {hasVideoSequence ? (
            <VideoSequence
              video={details.video!}
              questions={details.questions!}
              instruction={detailsInstruction}
              script={content.sections.script}
            />
          ) : (
            details.radio && <Radio {...details.radio} />
          )}
        </div>
        {!hasVideoSequence && (
          <div className="rounded-xl bg-(--white) p-4">
            <Script {...content.sections.script} />
          </div>
        )}
      </Surface>
    ),

    review: (
      <Surface inset>
        <VocabularyReview words={content.sections.vocabulary.words} />
      </Surface>
    ),

    "practice-one": (
      <PracticeStep
        block="lower"
        guess={content.sections.practice.guess}
        guessFillInTheBlanks={guessFillInTheBlanks}
        dragAndOrder={dragAndOrder}
        fillInTheBlanks={content.sections.practice.fillInTheBlanks}
        unscramble={unscramble}
        onCompletionChange={reportStep("practice-one")}
      />
    ),
    "practice-two": (
      <PracticeStep
        block="higher"
        guess={content.sections.practice.guess}
        guessFillInTheBlanks={guessFillInTheBlanks}
        dragAndOrder={dragAndOrder}
        fillInTheBlanks={content.sections.practice.fillInTheBlanks}
        unscramble={unscramble}
        onCompletionChange={reportStep("practice-two")}
      />
    ),
    "follow-up-discussion": (
      <Surface inset>
        <List {...content.sections.followUp.list} />
      </Surface>
    ),
  };

  const normalizedStep = step === "practice" ? "practice-one" : step;
  const currentStepLabel = normalizedStep
    ? lessonSteps.find((item) => item.slug === normalizedStep)?.label
    : undefined;

  const stepHeader = (
    <PageHeader
      eyebrow="Learn • TED-Ed"
      title={lessonCard?.label ?? content.metadata.description}
      subtitle={
        lessonCard
          ? [expandMonthName(lessonCard.date), "Published TED-Ed lesson"]
          : undefined
      }
      description={lessonCard?.description}
      trail={[{ label: "TED-Ed", to: "/authentic-content" }]}
      trailTitle={currentStepLabel}
    />
  );

  return (
    <LessonSteps
      basePath={basePath}
      steps={lessonSteps}
      currentStep={normalizedStep}
      header={stepHeader}
      renderStep={({ slug: stepSlug }) => stepBlocks[stepSlug]}
      skipOverview
    />
  );
}
