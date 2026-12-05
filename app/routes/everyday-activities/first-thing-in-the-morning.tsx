import { InlineRichContent } from "@/components/content/InlineRichContent";
import { PageHeader } from "@/components/content/PageHeader";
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
import { morningSteps } from "@/data/learn/specific-purposes/everyday-activities/first-thing-in-the-morning";
import { EverydaySequencePractice } from "@/components/content/EverydaySequencePractice";
import { FlipCards } from "@/components/content/FlipCards";

export default function FirstThingInTheMorning() {
  const language = useEverydayLanguage();
  const { accent, showPortuguese } = language;

  return (
    <PageContainer>
      <PageHeader
        eyebrow="Learn • Specific Purposes"
        title="First Thing in the Morning"
        subtitle="Section 1 • Starting the Day"
        description="Acompanhe Eric desde o despertador até ele se preparar para o banho."
      />

      <section className="rounded-xl bg-(--surface) p-4 sm:p-6">
        <div className="mb-5">
          <p className="text-sm font-bold uppercase tracking-wide text-slate-500">
            Unit 1
          </p>
          <h2 className="text-2xl font-black">First Thing in the Morning</h2>
        </div>

        <EverydayLanguageControls {...language} />
        <EverydayFullAudio
          unit="unit-1-first-thing-in-the-morning"
          accent={accent}
          sentences={[...morningSteps].map((item) =>
            everydaySentence(item.sentence, accent),
          )}
        />

        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {morningSteps.map((step, index) => (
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
                  unit="unit-1-first-thing-in-the-morning"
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
                    {step.translation}
                  </p>
                )}
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-5 rounded-xl bg-(--background) p-4">
          <h3 className="font-bold">Preste atenção</h3>
          <p className="mt-1 text-sm">
            <strong>Wake up</strong> é acordar. <strong>Get out of bed</strong>{" "}
            é sair da cama: são duas ações diferentes na sequência.
          </p>
        </div>
      </section>
      <section className="mt-4 rounded-xl bg-(--surface) p-4 sm:p-6">
        <h2 className="mb-4 text-2xl font-black">Practice</h2>
        <h3 className="mb-3 text-lg font-bold">Put the morning routine in order</h3>
        <EverydaySequencePractice steps={morningSteps} />
        <h3 className="mb-3 mt-8 text-lg font-bold">Retell the routine</h3>
        <p className="mb-4">Look at each picture. Say what happens, then flip the card to check.</p>
        <FlipCards
          cards={morningSteps.map((step) => ({
            frontImg: step.image,
            frontAlt: step.alt,
            backContent: step.alt,
          }))}
        />
      </section>
      <EverydayLessonNavigation currentHref="/everyday-activities/first-thing-in-the-morning" />
    </PageContainer>
  );
}
