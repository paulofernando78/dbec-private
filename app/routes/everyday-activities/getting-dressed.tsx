import { InlineRichContent } from "@/components/content/InlineRichContent";
import { PageHeader } from "@/components/content/PageHeader";
import { EverydayLessonSkeleton } from "@/components/content/EverydayLessonSkeleton";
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
  gettingDressedSteps,
  gettingDressedVerbBlanks,
  gettingDressedVocabulary,
  lauraDressingVerbBlanks,
  lauraOtherOutfitSteps,
  lauraDressingSteps,
  lauraPartySteps,
} from "@/data/learn/specific-purposes/everyday-activities/section-1-starting-the-day/1-2-getting-ready/getting-dressed";
import { fasteners } from "@/data/learn/specific-purposes/everyday-activities/section-1-starting-the-day/1-2-getting-ready/fasteners";
import { EverydayPractice } from "@/components/content/EverydayPractice";

const unitHref = "/everyday-activities/getting-dressed";
const manAudio =
  "section-1-starting-the-day/1-2-getting-ready/unit-5-getting-dressed/man";
const womanAudio =
  "section-1-starting-the-day/1-2-getting-ready/unit-5-getting-dressed/woman";

type Step = {
  id: string;
  image: string;
  alt: string;
  sentence: string;
  translation: string;
};

export default function GettingDressed() {
  const language = useEverydayLanguage();
  const { showPortuguese } = language;

  const renderSteps = (steps: readonly Step[], unit: string, offset = 0) => (
    <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {steps.map((step, index) => (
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
              folder={unit}
              index={index + offset}
              sentence={everydaySentence(step.sentence)}
            />
            <p className="mt-2 font-semibold">
              <InlineRichContent
                value={everydaySentenceContent(step.sentence)}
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
  );

  return (
    <PageContainer>
      <PageHeader
        eyebrow="Learn • Specific Purposes"
        title="Getting Dressed"
        subtitle="Section 1 • Starting the Day"
        description="Acompanhe Eric e Laura se vestindo depois da rotina de higiene: a roupa de trabalho, a roupa de festa e um visual casual."
      />

      <EverydayLessonTableOfContents />

      <section
        id="listen"
        className="scroll-mt-4 rounded-xl bg-(--surface) p-4 sm:p-6"
        aria-labelledby="eric-heading"
      >
        <div className="mb-5">
          <p className="text-sm font-bold uppercase tracking-wide text-slate-500">
            Unit 5
          </p>
          <h2 id="eric-heading" className="text-2xl font-black">
            Eric’s Routine
          </h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
            Eric veste-se uma peça de cada vez, da roupa interior ao colarinho
            da camisa.
          </p>
        </div>

        <EverydayLanguageControls {...language} />
        <h3 className="mb-3 text-lg font-bold">Listen</h3>
        <EverydayFullAudio
          folder={manAudio}
          sentences={[...gettingDressedSteps].map((item) =>
            everydaySentence(item.sentence),
          )}
        />

        {renderSteps(gettingDressedSteps, manAudio)}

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
        unitHref={unitHref}
        steps={gettingDressedSteps}
        verbs={gettingDressedVerbBlanks}
        sequenceTitle="Put Eric’s dressing routine in order"
        retellTitle="Retell the steps"
        practiceId="practice"
        retellId="retell-the-steps"
      />

      <section
        className="mt-4 rounded-xl bg-(--surface) p-4 sm:p-6"
        aria-labelledby="laura-heading"
      >
        <div className="mb-5">
          <h2 id="laura-heading" className="text-2xl font-black">
            Laura’s Routine
          </h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
            Laura veste-se para o trabalho, para uma festa e para um passeio
            casual.
          </p>
        </div>

        <EverydayLanguageControls {...language} />
        <EverydayFullAudio
          folder={womanAudio}
          sentences={[
            ...lauraDressingSteps,
            ...lauraPartySteps,
            ...lauraOtherOutfitSteps,
          ].map((item) => everydaySentence(item.sentence))}
        />

        <h3 className="mb-3 text-xl font-black">Dressing for Work</h3>
        <p className="mb-4 text-sm text-slate-600 dark:text-slate-300">
          Laura veste uma saia e uma blusa, depois coloca a meia-calça e os
          sapatos para trabalhar.
        </p>
        {renderSteps(lauraDressingSteps, womanAudio)}

        <section className="mt-6" aria-labelledby="party-outfit-heading">
          <h3 id="party-outfit-heading" className="text-xl font-black">
            Getting Dressed for a Party
          </h3>
          <p className="mb-4 text-sm text-slate-600 dark:text-slate-300">
            Laura se maquia, veste o vestido verde e coloca os brincos antes da
            festa.
          </p>
          {renderSteps(lauraPartySteps, womanAudio, 7)}
        </section>

        <section className="mt-6" aria-labelledby="another-outfit-heading">
          <h3 id="another-outfit-heading" className="text-xl font-black">
            Another outfit
          </h3>
          <p className="mb-4 text-sm text-slate-600 dark:text-slate-300">
            Para um visual casual, Laura veste uma camiseta e uma calça jeans,
            depois calça as meias e os tênis.
          </p>
          {renderSteps(lauraOtherOutfitSteps, womanAudio, 10)}
        </section>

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
                ["Verbs", gettingDressedVocabulary.verbs],
                ["Nouns", gettingDressedVocabulary.nouns],
                ["Others", gettingDressedVocabulary.others],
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

        <div className="mt-5 rounded-xl bg-(--background) p-4">
          <h3 className="font-bold">Preste atenção</h3>
          <p className="mt-1 text-sm">
            <strong>Put on</strong> é a ação de vestir ou calçar uma peça.{" "}
            <strong>Wear</strong> descreve a roupa que a pessoa já está usando.
          </p>
        </div>
      </section>

      <EverydayPractice
        unitHref={unitHref}
        steps={lauraDressingSteps}
        verbs={lauraDressingVerbBlanks}
        sequenceTitle="Put Laura’s work outfit routine in order"
        retellTitle="Retell the steps"
      />

      <EverydayLessonSkeleton id="questions" title="Questions" />
      <EverydayLessonNavigation currentHref={unitHref} />
    </PageContainer>
  );
}
