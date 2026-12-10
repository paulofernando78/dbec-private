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
import {
  gettingDressedVocabulary,
  lauraDressingVerbBlanks,
  lauraOtherOutfitSteps,
  lauraDressingSteps,
  lauraPartySteps,
} from "@/data/learn/specific-purposes/everyday-activities/getting-dressed-a-woman";
import { EverydayPractice } from "@/components/content/EverydayPractice";

export default function GettingDressedAWoman() {
  const language = useEverydayLanguage();
  const { accent, showPortuguese } = language;

  return (
    <PageContainer>
      <PageHeader
        eyebrow="Learn • Specific Purposes"
        title="Getting Dressed—A Woman"
        subtitle="Section 1 • Starting the Day"
        description="Veja como Laura se veste para o trabalho, para uma festa e para um passeio casual."
      />

      <section className="rounded-xl bg-(--surface) p-4 sm:p-6">
        <div className="mb-5">
          <p className="text-sm font-bold uppercase tracking-wide text-slate-500">
            Unit 5
          </p>
          <h2 className="text-2xl font-black">Dressing for Work</h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
            Laura veste uma saia e uma blusa, depois coloca a meia-calça e os
            sapatos para trabalhar.
          </p>
        </div>

        <EverydayLanguageControls {...language} />
        <EverydayFullAudio
          unit="unit-5-getting-dressed-a-woman"
          accent={accent}
          sentences={[
            ...lauraDressingSteps,
            ...lauraPartySteps,
            ...lauraOtherOutfitSteps,
          ].map((item) => everydaySentence(item.sentence, accent))}
        />

        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {lauraDressingSteps.map((item, index) => (
            <li
              key={item.id}
              className="relative min-w-0 overflow-hidden rounded-xl bg-(--background)"
            >
              <span className="absolute right-2 top-2 z-10 rounded-lg bg-white/90 px-2 py-1 text-xs font-black text-slate-700 shadow-sm">
                {String(index + 1).padStart(2, "0")}
              </span>
              <img
                src={item.image}
                alt={item.alt}
                width={768}
                height={768}
                loading={index < 3 ? "eager" : "lazy"}
                className="aspect-square w-full object-cover"
              />
              <div className="p-3">
                <EverydayStepAudio
                  unit="unit-5-getting-dressed-a-woman"
                  index={index}
                  accent={accent}
                  sentence={everydaySentence(item.sentence, accent)}
                />
                <p className="mt-2 font-semibold">
                  <InlineRichContent
                    value={everydaySentenceContent(item.sentence, accent)}
                  />
                </p>
                {showPortuguese && (
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                    {item.translation}
                  </p>
                )}
              </div>
            </li>
          ))}
        </ol>

        <section className="mt-6" aria-labelledby="party-outfit-heading">
          <h3 id="party-outfit-heading" className="text-xl font-black">
            Getting Dressed for a Party
          </h3>
          <p className="mb-4 text-sm text-slate-600 dark:text-slate-300">
            Laura se maquia, veste o vestido verde e coloca os brincos antes da
            festa.
          </p>
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {lauraPartySteps.map((item, index) => (
              <li
                key={item.id}
                className="relative min-w-0 overflow-hidden rounded-xl bg-(--background)"
              >
                <span className="absolute right-2 top-2 z-10 rounded-lg bg-white/90 px-2 py-1 text-xs font-black text-slate-700 shadow-sm">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <img
                  src={item.image}
                  alt={item.alt}
                  width={768}
                  height={768}
                  loading="lazy"
                  className="aspect-square w-full object-cover"
                />
                <div className="p-3">
                  <EverydayStepAudio
                    unit="unit-5-getting-dressed-a-woman"
                    index={index + 7}
                    accent={accent}
                    sentence={everydaySentence(item.sentence, accent)}
                  />
                  <p className="mt-2 font-semibold">
                    <InlineRichContent
                      value={everydaySentenceContent(item.sentence, accent)}
                    />
                  </p>
                  {showPortuguese && (
                    <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                      {item.translation}
                    </p>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-6" aria-labelledby="another-outfit-heading">
          <h3 id="another-outfit-heading" className="text-xl font-black">
            Another outfit
          </h3>
          <p className="mb-4 text-sm text-slate-600 dark:text-slate-300">
            Para um visual casual, Laura veste uma camiseta e uma calça jeans,
            depois calça as meias e os tênis.
          </p>
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {lauraOtherOutfitSteps.map((item, index) => (
              <li
                key={item.id}
                className="relative min-w-0 overflow-hidden rounded-xl bg-(--background)"
              >
                <span className="absolute right-2 top-2 z-10 rounded-lg bg-white/90 px-2 py-1 text-xs font-black text-slate-700 shadow-sm">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <img
                  src={item.image}
                  alt={item.alt}
                  width={768}
                  height={768}
                  loading="lazy"
                  className="aspect-square w-full object-cover"
                />
                <div className="p-3">
                  <EverydayStepAudio
                    unit="unit-5-getting-dressed-a-woman"
                    index={index + 10}
                    accent={accent}
                    sentence={everydaySentence(item.sentence, accent)}
                  />
                  <p className="mt-2 font-semibold">
                    <InlineRichContent
                      value={everydaySentenceContent(item.sentence, accent)}
                    />
                  </p>
                  {showPortuguese && (
                    <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                      {item.translation}
                    </p>
                  )}
                </div>
              </li>
            ))}
          </ol>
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
        unitHref="/everyday-activities/getting-dressed-a-woman"
        steps={lauraDressingSteps}
        verbs={lauraDressingVerbBlanks}
        sequenceTitle="Put the work outfit routine in order"
      />
      <EverydayLessonNavigation currentHref="/everyday-activities/getting-dressed-a-woman" />
    </PageContainer>
  );
}
