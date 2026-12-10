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
import { gettingDressedSteps, gettingDressedVerbBlanks } from "@/data/learn/specific-purposes/everyday-activities/getting-dressed-a-man";
import { fasteners } from "@/data/learn/specific-purposes/everyday-activities/fasteners";
import { EverydayPractice } from "@/components/content/EverydayPractice";

export default function GettingDressedAMan() {
  const language = useEverydayLanguage();
  const { accent, showPortuguese } = language;

  return (
    <PageContainer>
      <PageHeader
        eyebrow="Learn • Specific Purposes"
        title="Getting Dressed—A Man"
        subtitle="Section 1 • Starting the Day"
        description="Acompanhe Eric se vestindo depois da rotina de higiene, uma peça de cada vez."
      />

      <section className="rounded-xl bg-(--surface) p-4 sm:p-6">
        <div className="mb-5">
          <p className="text-sm font-bold uppercase tracking-wide text-slate-500">
            Unit 4
          </p>
          <h2 className="text-2xl font-black">Getting Dressed—A Man</h2>
        </div>

        <EverydayLanguageControls {...language} />
        <EverydayFullAudio
          unit="unit-4-getting-dressed-a-man"
          accent={accent}
          sentences={[...gettingDressedSteps].map((item) =>
            everydaySentence(item.sentence, accent),
          )}
        />

        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {gettingDressedSteps.map((step, index) => (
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
                  unit="unit-4-getting-dressed-a-man"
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

        <section
          className="mt-6 rounded-xl bg-(--background) p-4"
          aria-labelledby="fasteners-heading"
        >
          <h3 id="fasteners-heading" className="text-xl font-black">
            Fasteners
          </h3>
          <p className="mb-4 text-sm text-slate-600 dark:text-slate-300">
            Fechos e formas de prender roupas e acessórios.
          </p>
          <ul className="grid gap-3 sm:grid-cols-2">
            {fasteners.map((item) => (
              <li
                key={item.name}
                className="flex items-start gap-3 rounded-xl bg-(--surface) p-3"
              >
                <img
                  src={item.image}
                  alt={item.alt}
                  width={512}
                  height={512}
                  loading="lazy"
                  className="size-20 shrink-0 rounded-lg object-cover"
                />
                <div className="min-w-0">
                  <h4 className="font-bold">{item.name}</h4>
                  {showPortuguese && (
                    <p className="text-sm text-slate-600 dark:text-slate-300">
                      {item.translation}
                    </p>
                  )}
                  <p className="mt-1 text-sm">{item.sentence}</p>
                  {showPortuguese && (
                    <p className="text-sm text-slate-600 dark:text-slate-300">
                      {item.sentenceTranslation}
                    </p>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </section>

        <div className="mt-5 rounded-xl bg-(--background) p-4">
          <h3 className="font-bold">Preste atenção</h3>
          <p className="mt-1 text-sm">
            <strong>Put on</strong> descreve a ação de vestir uma peça.
            <strong> Get dressed</strong> resume o processo de se vestir.
          </p>
        </div>
      </section>
      <EverydayPractice
        unitHref="/everyday-activities/getting-dressed-a-man"
        steps={gettingDressedSteps}
        verbs={gettingDressedVerbBlanks}
        sequenceTitle="Put the dressing routine in order"
      />
      <EverydayLessonNavigation currentHref="/everyday-activities/getting-dressed-a-man" />
    </PageContainer>
  );
}
