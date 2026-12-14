import { InlineRichContent } from "@/components/content/InlineRichContent";
import { PageHeader } from "@/components/content/PageHeader";
import { EverydayLessonTableOfContents } from "@/components/content/EverydayLessonTableOfContents";
import { EverydayLessonNavigation } from "@/components/content/EverydayLessonNavigation";
import { EverydayPractice } from "@/components/content/EverydayPractice";
import { PageContainer } from "@/components/layout/PageContainer";
import { portuguese } from "@/helpers/content";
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
} from "@/data/learn/specific-purposes/everyday-activities/making-the-bed";

const unitHref = "/everyday-activities/making-the-bed";
const unitSlug = "unit-2-making-the-bed";

export default function MakingTheBed() {
  const language = useEverydayLanguage();
  const { accent, showPortuguese } = language;

  return (
    <PageContainer>
      <PageHeader
        eyebrow="Learn • Specific Purposes"
        title="Making a Bed"
        subtitle="Section 1 • Starting the Day"
        description="Acompanhe Eric arrumando a cama, um gesto de cada vez."
      />

      <EverydayLessonTableOfContents />

      <section
        id="listen"
        className="scroll-mt-4 rounded-xl bg-(--surface) p-4 sm:p-6"
      >
        <div className="mb-5">
          <p className="text-sm font-bold uppercase tracking-wide text-slate-500">
            Unit 2
          </p>
          <h2 className="text-2xl font-black">Making a Bed</h2>
        </div>

        <h3 className="mb-3 text-lg font-bold">Listen</h3>
        <EverydayLanguageControls {...language} />
        <EverydayFullAudio
          unit={unitSlug}
          accent={accent}
          sentences={[...bedSteps].map((item) =>
            everydaySentence(item.sentence, accent),
          )}
        />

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
                  unit={unitSlug}
                  index={index}
                  accent={accent}
                  sentence={everydaySentence(step.sentence, accent)}
                />
                <p className="mt-2 font-semibold">
                  <InlineRichContent
                    value={everydaySentenceContent(step.sentence, accent)}
                  />
                </p>
                {showPortuguese && (
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                    <InlineRichContent
                      value={[portuguese(step.translation)]}
                    />
                  </p>
                )}
              </div>
            </li>
          ))}
        </ol>

        <section
          className="mt-6 rounded-xl bg-(--background) p-4"
          aria-labelledby="key-vocabulary-heading"
        >
          <h3 id="key-vocabulary-heading" className="mb-4 text-xl font-black">
            Key Vocabulary
          </h3>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {(
              [
                ["Verbs", bedVocabulary.verbs],
                ["Nouns", bedVocabulary.nouns],
                ["Adjectives", bedVocabulary.adjectives],
              ] as const
            ).map(([heading, words]) => (
              <div
                key={heading}
                className="min-w-0 rounded-xl bg-(--surface) p-4"
              >
                <h4 className="mb-3 font-black uppercase tracking-wide text-pink-700 dark:text-pink-300">
                  {heading}
                </h4>
                <ul className="columns-2 gap-4 text-sm leading-7 lg:columns-1 xl:columns-2">
                  {words.map((word) => (
                    <li key={word} className="break-inside-avoid">
                      {word}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section
          className="mt-5 rounded-xl bg-(--background) p-4"
          aria-labelledby="special-attention-heading"
        >
          <h3
            id="special-attention-heading"
            className="text-xl font-black"
          >
            For Special Attention
          </h3>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6">
            {bedSpecialAttention.map((note) => (
              <li key={note.english}>
                {note.english}
                {showPortuguese && (
                  <p className="mt-1 text-slate-600 dark:text-slate-300">
                    <InlineRichContent
                      value={[portuguese(note.portuguese)]}
                    />
                  </p>
                )}
              </li>
            ))}
          </ul>
        </section>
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
