import { PageHeader } from "@/components/content/PageHeader";
import { EverydayLessonNavigation } from "@/components/content/EverydayLessonNavigation";
import { PageContainer } from "@/components/layout/PageContainer";
import { Audio } from "@/components/ui/Audio";
import { EverydayLanguageControls, everydaySentence, useEverydayLanguage } from "@/components/content/EverydayLanguageControls";
import { morningSteps } from "@/data/learn/specific-purposes/everyday-activities/first-thing-in-the-morning";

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
                <Audio
                  asButton
                  src={accent === "us" ? step.audio : everydaySentence(step.sentence, accent)}
                  fallbackText={everydaySentence(step.sentence, accent)}
                  speechLang={accent === "us" ? "en-US" : "en-GB"}
                  ariaLabel={`Play ${everydaySentence(step.sentence, accent)}`}
                  wrapperClassName="!w-full"
                />
                <p className="mt-2 font-semibold">{everydaySentence(step.sentence, accent)}</p>
                {showPortuguese && (
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{step.translation}</p>
                )}
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-5 rounded-xl bg-(--background) p-4">
          <h3 className="font-bold">Preste atenção</h3>
          <p className="mt-1 text-sm">
            <strong>Wake up</strong> é acordar. <strong>Get out of bed</strong> é sair
            da cama: são duas ações diferentes na sequência.
          </p>
        </div>
      </section>
      <EverydayLessonNavigation currentHref="/everyday-activities/first-thing-in-the-morning" />
    </PageContainer>
  );
}
