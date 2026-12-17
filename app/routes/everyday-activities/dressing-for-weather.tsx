import { InlineRichContent } from "@/components/content/InlineRichContent";
import { PageHeader } from "@/components/content/PageHeader";
import {
  EverydayImageSkeleton,
  EverydayLessonSkeleton,
} from "@/components/content/EverydayLessonSkeleton";
import { EverydayLessonTableOfContents } from "@/components/content/EverydayLessonTableOfContents";
import { EverydayLessonNavigation } from "@/components/content/EverydayLessonNavigation";
import { PageContainer } from "@/components/layout/PageContainer";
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
  coldWeatherSteps,
  hotWeatherSteps,
} from "@/data/learn/specific-purposes/everyday-activities/section-1-starting-the-day/1-2-getting-ready/dressing-for-weather";
import { everydayLessonMeta } from "@/data/learn/specific-purposes/everyday-activities";

const unitHref = "/everyday-activities/dressing-for-weather";
const lesson = everydayLessonMeta(unitHref);
const hotUnitSlug =
  "unit-1-starting-the-day/1-2-getting-ready/lesson-1-2-4-dressing-for-weather/hot";
const coldUnitSlug =
  "unit-1-starting-the-day/1-2-getting-ready/lesson-1-2-4-dressing-for-weather/cold";

export default function DressingForWeather() {
  const language = useEverydayLanguage();
  const { showPortuguese } = language;

  return (
    <PageContainer>
      <PageHeader
        eyebrow="Learn • Specific Purposes"
        title={lesson.lessonTitle}
        subtitle={lesson.subtitle}
        description="Aprenda como descrever roupas leves para o calor e roupas pesadas para o frio."
      />

      <EverydayLessonTableOfContents />

      {/* Dressing for Hot Weather */}
      <section
        id="listen"
        className="scroll-mt-4 rounded-xl bg-(--surface) p-4 sm:p-6"
      >
        <div className="mb-4">
          <p className="text-sm font-bold uppercase tracking-wide text-slate-500">
            Lesson {lesson.lessonNumber} • Part 1
          </p>
          <h2 className="text-2xl font-black">Dressing for Hot Weather</h2>
          <p className="mt-1 text-base text-slate-600 dark:text-slate-300">
            If it’s hot, Pam wears light clothes:
          </p>
        </div>

        <h3
          id="listen-full-audio"
          className="mb-3 scroll-mt-4 text-lg font-bold"
        >
          1. Listen Full Audio
        </h3>
        <EverydayLanguageControls {...language} />
        <EverydayFullAudio
          folder={hotUnitSlug}
          sentences={[...hotWeatherSteps].map((item) =>
            everydaySentence(item.sentence),
          )}
        />

        <h3
          id="listen-steps"
          className="mt-6 mb-3 scroll-mt-4 text-lg font-bold"
        >
          2. Listen Steps
        </h3>
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {hotWeatherSteps.map((step, index) => (
            <li
              key={step.id}
              className="relative min-w-0 overflow-hidden rounded-xl bg-(--background)"
            >
              <span className="absolute right-2 top-2 z-10 rounded-lg bg-white/90 px-2 py-1 text-xs font-black text-slate-700 shadow-sm">
                {String(index + 1).padStart(2, "0")}
              </span>
              <EverydayImageSkeleton />
              <div className="p-3">
                <EverydayStepAudio
                  folder={hotUnitSlug}
                  index={index}
                  sentence={everydaySentence(step.sentence)}
                />
                <p className="font-bold leading-snug">
                  <InlineRichContent
                    value={everydaySentenceContent(step.sentence)}
                  />
                </p>
                {showPortuguese && (
                  <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                    {step.translation}
                  </p>
                )}
              </div>
            </li>
          ))}
        </ol>

        <p className="mt-4 text-sm font-semibold text-slate-600 dark:text-slate-300">
          Dressing this way keeps her cool.
        </p>

        <div className="mt-4 grid gap-3 rounded-xl bg-(--background) p-4 sm:grid-cols-3">
          <div>
            <p className="text-sm font-black">Cotton</p>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              A fabric that comes from the cotton plant.
            </p>
          </div>
          <div>
            <p className="text-sm font-black">Thin vs. Thick clothes</p>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Light, thin fabrics for hot days; heavy, thick fabrics for cold
              days.
            </p>
          </div>
          <div>
            <p className="text-sm font-black">Indoors vs. Outdoors</p>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              If something is inside a building, it is indoors.
            </p>
          </div>
        </div>
      </section>

      {/* Dressing for Cold Weather */}
      <section className="rounded-xl bg-(--surface) p-4 sm:p-6">
        <div className="mb-4">
          <p className="text-sm font-bold uppercase tracking-wide text-slate-500">
            Lesson {lesson.lessonNumber} • Part 2
          </p>
          <h2 className="text-2xl font-black">Dressing for Cold Weather</h2>
          <p className="mt-1 text-base text-slate-600 dark:text-slate-300">
            If it’s cold, Pam wears heavy clothes:
          </p>
        </div>

        <EverydayFullAudio
          folder={coldUnitSlug}
          sentences={[...coldWeatherSteps].map((item) =>
            everydaySentence(item.sentence),
          )}
        />

        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {coldWeatherSteps.map((step, index) => (
            <li
              key={step.id}
              className="relative min-w-0 overflow-hidden rounded-xl bg-(--background)"
            >
              <span className="absolute right-2 top-2 z-10 rounded-lg bg-white/90 px-2 py-1 text-xs font-black text-slate-700 shadow-sm">
                {String(index + 1).padStart(2, "0")}
              </span>
              <EverydayImageSkeleton />
              <div className="p-3">
                <EverydayStepAudio
                  folder={coldUnitSlug}
                  index={index}
                  sentence={everydaySentence(step.sentence)}
                />
                <p className="font-bold leading-snug">
                  <InlineRichContent
                    value={everydaySentenceContent(step.sentence)}
                  />
                </p>
                {showPortuguese && (
                  <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                    {step.translation}
                  </p>
                )}
              </div>
            </li>
          ))}
        </ol>

        <p className="mt-4 text-sm font-semibold text-slate-600 dark:text-slate-300">
          Dressing this way keeps her warm.
        </p>

        <div className="mt-4 rounded-xl bg-(--background) p-4">
          <p className="text-sm font-black">Wool</p>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            A fabric that comes from a sheep.
          </p>
        </div>
      </section>

      <EverydayLessonSkeleton id="practice" title="Practice" />
      <EverydayLessonSkeleton id="retell-the-steps" title="Retell the steps" />
      <EverydayLessonSkeleton id="questions" title="Questions" />
      <EverydayLessonNavigation currentHref={unitHref} />
    </PageContainer>
  );
}
