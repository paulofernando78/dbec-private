import { InlineRichContent } from "@/components/content/InlineRichContent";
import { KeyVocabulary } from "@/components/content/KeyVocabulary";
import { SpecialAttention } from "@/components/content/SpecialAttention";
import { PageHeader } from "@/components/content/PageHeader";
import { EverydayLessonTableOfContents } from "@/components/content/EverydayLessonTableOfContents";
import { EverydayLessonNavigation } from "@/components/content/EverydayLessonNavigation";
import { EverydayPractice } from "@/components/content/EverydayPractice";
import { PageContainer } from "@/components/layout/PageContainer";
import { portuguese } from "@/helpers/content";
import { everydayLessonMeta } from "@/data/learn/specific-purposes/everyday-activities";
import {
  EverydayFullAudio,
  EverydayStepAudio,
} from "@/components/content/EverydayAudio";
import {
  EverydayLanguageControls,
  everydaySentence,
  everydaySentenceContent,
  useEverydayLanguage,
} from "@/components/content/EverydayLanguageControls";
import {
  bedSpecialAttention,
  bedQuestions,
  bedSteps,
  bedVerbBlanks,
  bedVocabulary,
} from "@/data/learn/specific-purposes/everyday-activities/section-1-starting-the-day/1-1-getting-up/making-the-bed";

const unitHref = "/everyday-activities/making-the-bed";
const unitSlug =
  "unit-1-starting-the-day/1-1-getting-up/lesson-1-1-2-making-a-bed";
const lesson = everydayLessonMeta(unitHref);

export default function MakingTheBed() {
  const language = useEverydayLanguage();
  const { showPortuguese } = language;

  return (
    <PageContainer>
      <PageHeader
        eyebrow="Learn • Specific Purposes"
        title={lesson.lessonTitle}
        subtitle={lesson.subtitle}
        description="Acompanhe Eric arrumando a cama, um gesto de cada vez."
      />

      <EverydayLessonTableOfContents hasKeyVocabulary hasSpecialAttention />

      <section
        id="listen"
        className="scroll-mt-4 rounded-xl bg-(--surface) p-4 sm:p-6"
      >
        <div className="mb-5">
          <p className="text-sm font-bold uppercase tracking-wide text-slate-500">
            Lesson {lesson.lessonNumber}
          </p>
          <h2 className="text-2xl font-black">{lesson.lessonTitle}</h2>
        </div>

        <h3
          id="listen-full-audio"
          className="mb-3 scroll-mt-4 text-lg font-bold"
        >
          1. Listen Full Audio
        </h3>
        <EverydayLanguageControls {...language} />
        <EverydayFullAudio
          folder={unitSlug}
          sentences={[...bedSteps].map((item) =>
            everydaySentence(item.sentence),
          )}
        />

        <h3
          id="listen-steps"
          className="mt-6 mb-3 scroll-mt-4 text-lg font-bold"
        >
          2. Listen Steps
        </h3>
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {bedSteps.map((step, index) => (
            <li
              key={step.id}
              className="relative min-w-0 overflow-hidden rounded-xl bg-(--background)"
            >
              <span className="absolute right-2 top-2 z-10 rounded-lg bg-white/90 px-2 py-1 text-xs font-black text-slate-700 shadow-sm">
                {String(index + 1).padStart(2, "0")}
              </span>
              <img
                src={step.image}
                alt={step.alt}
                width={768}
                height={768}
                loading={index < 3 ? "eager" : "lazy"}
                className="aspect-square w-full object-cover"
              />
              <div className="p-3">
                <EverydayStepAudio
                  folder={unitSlug}
                  index={index}
                  sentence={everydaySentence(step.sentence)}
                />
                <p className="mt-2 font-semibold">
                  <InlineRichContent
                    value={everydaySentenceContent(step.sentence)}
                  />
                </p>
                {showPortuguese && (
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                    <InlineRichContent value={[portuguese(step.translation)]} />
                  </p>
                )}
              </div>
            </li>
          ))}
        </ol>

        <KeyVocabulary
          id="key-vocabulary"
          groups={[
            { heading: "Verbs", words: bedVocabulary.verbs },
            { heading: "Nouns", words: bedVocabulary.nouns },
            { heading: "Adjectives", words: bedVocabulary.adjectives },
          ]}
        />

        <SpecialAttention
          id="special-attention"
          notes={bedSpecialAttention}
          showPortuguese={showPortuguese}
        />
      </section>
      <EverydayPractice
        unitHref={unitHref}
        steps={bedSteps}
        verbs={bedVerbBlanks}
        sequenceTitle="Put the bed-making steps in order"
        sequenceInstruction="Drag the pictures into the order of Eric’s bed-making routine."
        retellTitle="Retell the steps"
        practiceId="practice"
        retellId="retell-the-steps"
      />
      <section
        id="questions"
        aria-labelledby="questions-heading"
        className="mt-4 scroll-mt-4 rounded-xl bg-(--surface) p-4 sm:p-6"
      >
        <h2 id="questions-heading" className="mb-3 text-2xl font-black">
          Questions
        </h2>
        <ol className="list-decimal space-y-2 pl-5">
          {bedQuestions.map((question) => (
            <li key={question.english}>
              {question.english}
              {showPortuguese && (
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                  <InlineRichContent
                    value={[portuguese(question.portuguese)]}
                  />
                </p>
              )}
            </li>
          ))}
        </ol>
      </section>
      <EverydayLessonNavigation currentHref={unitHref} />
    </PageContainer>
  );
}
