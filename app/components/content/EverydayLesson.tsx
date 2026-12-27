import {
  useEffect,
  useState,
  type ComponentProps,
  type ComponentType,
} from "react";

import {
  EverydayFullAudio,
  EverydayStepAudio,
} from "@/components/content/EverydayAudio";
import { InlineRichContent } from "@/components/content/InlineRichContent";
import {
  EverydayPractice,
  EverydayRetell,
} from "@/components/content/EverydayPractice";
import {
  practicePageHeading,
  type PracticeLevel,
} from "@/components/content/PracticeActivities";
import { PageHeader } from "@/components/content/PageHeader";
import {
  KeyVocabulary,
  type KeyVocabularyGroup,
} from "@/components/content/KeyVocabulary";
import {
  SpecialAttention,
  type SpecialAttentionNote,
} from "@/components/content/SpecialAttention";
import { LessonSteps } from "@/components/content/LessonSteps";
import { GetReadyStep } from "@/components/course/steps/GetReadyStep";
import type { GetReadyData } from "@/data/learn/course/lesson-step-types";
import {
  EverydayLessonSkeleton,
  EverydayImageSkeleton,
} from "@/components/content/EverydayLessonSkeleton";
import {
  everydayLessonSectionLabels,
  type EverydayLessonSectionKey,
} from "@/components/content/EverydayLessonTableOfContents";
import {
  EverydayLanguageControls,
  everydaySentence,
  everydaySentenceContent,
  useEverydayLanguageBySlug,
  type EverydayLanguage,
  type EverydaySentence,
} from "@/components/content/EverydayLanguageControls";
import { PageContainer } from "@/components/layout/PageContainer";
import { portuguese } from "@/helpers/content";
import { everydayLessonMeta } from "@/data/learn/specific-purposes/everyday-activities";
import {
  completeEverydayUnit,
  everydayUnitSlug,
} from "@/utils/everyday-progress";
import { Surface } from "@/components/ui/Surface";

export type EverydayLessonStep = {
  id: string;
  sentence: EverydaySentence;
  translation: string;
  image?: string;
  alt?: string;
};

type EverydayPracticeProps = ComponentProps<typeof EverydayPractice>;

export type EverydayLessonSlotProps = {
  language: EverydayLanguage;
  showPortuguese: boolean;
  sectionTitle: (key: EverydayLessonSectionKey) => string;
  /** Bloco de Practice quando a secção foi dividida em Practice One/Two. */
  practiceBlock?: PracticeLevel;
  /** Título completo do bloco de Practice atual. */
  practiceHeading?: string;
};

type EverydayLessonSectionMeta = {
  /** Sobrescreve o slug predefinido do tipo de secção. */
  slug?: string;
  /** Sobrescreve o rótulo predefinido do tipo de secção. */
  label?: string;
};

export type EverydayLessonSection =
  | (EverydayLessonSectionMeta & {
      type: "key-vocabulary";
      groups: readonly KeyVocabularyGroup[];
    })
  | (EverydayLessonSectionMeta & {
      type: "listen";
      folder: string;
      steps: readonly EverydayLessonStep[];
      title?: string;
      description?: string;
    })
  | (EverydayLessonSectionMeta & {
      type: "listen-steps";
      folder: string;
      steps: readonly EverydayLessonStep[];
      variant?: "default" | "weather";
      columns?: 3 | 4;
      after?: ComponentType<EverydayLessonSlotProps>;
    })
  | (EverydayLessonSectionMeta & {
      type: "special-attention";
      notes: readonly SpecialAttentionNote[];
    })
  | (EverydayLessonSectionMeta & {
      type: "practice";
      steps: EverydayPracticeProps["steps"];
      verbs: EverydayPracticeProps["verbs"];
      trueFalse?: EverydayPracticeProps["trueFalse"];
      practiceId?: string;
      audioFolder?: EverydayPracticeProps["audioFolder"];
    })
  | (EverydayLessonSectionMeta & {
      type: "retell";
      steps: EverydayPracticeProps["steps"];
      id?: string;
    })
  | (EverydayLessonSectionMeta & {
      type: "get-ready";
      /** Slides no mesmo formato do Get Ready do Course (imagem + Discuss). */
      slides: GetReadyData["slides"];
    })
  | (EverydayLessonSectionMeta & {
      type: "skeleton";
      id: EverydayLessonSectionKey;
    })
  | {
      type: "custom";
      component: ComponentType<EverydayLessonSlotProps>;
      slug: string;
      label: string;
    };

export type EverydayLessonConfig = {
  href: string;
  description: string;
  sections: readonly EverydayLessonSection[];
};

const defaultSectionSlug = (section: EverydayLessonSection) => {
  if (section.type === "skeleton") return section.id;
  if (section.type === "custom") return section.slug;
  return section.type === "retell" ? "retell-the-steps" : section.type;
};

const defaultSectionLabel = (section: EverydayLessonSection) => {
  if (section.type === "custom") return section.label;

  return everydayLessonSectionLabels[
    defaultSectionSlug(section) as EverydayLessonSectionKey
  ];
};

export type EverydayLessonPage = {
  /** Slug da etapa na URL: `/everyday-activities/:lesson/:slug`. */
  slug: string;
  label: string;
  /** Título mostrado no cabeçalho da secção. */
  title: string;
  section: EverydayLessonSection;
  /** Presente quando a secção de Practice foi dividida em duas páginas. */
  practiceBlock?: PracticeLevel;
  /** Nome base da secção de Practice (ex.: "Practice", "Laura’s Practice"). */
  practiceLabel?: string;
};

const isPracticeSection = (section: EverydayLessonSection) => {
  if (section.type === "practice") return true;
  if (section.type === "skeleton") return section.id === "practice";
  return section.type === "custom" && section.slug === "practice";
};

/** Uma página por secção da lesson; Practice é dividido em Practice One/Two. */
export function everydayLessonPages(
  lesson: EverydayLessonConfig,
): EverydayLessonPage[] {
  return lesson.sections.flatMap((section) => {
    const slug = section.slug ?? defaultSectionSlug(section);
    const label = section.label ?? defaultSectionLabel(section);

    if (isPracticeSection(section)) {
      return (["lower", "higher"] as const).map((practiceBlock) => ({
        slug: `${slug}-${practiceBlock === "lower" ? "one" : "two"}`,
        label: `${label} ${practiceBlock === "lower" ? "One" : "Two"}`,
        title: `${label} ${practiceBlock === "lower" ? "One" : "Two"}`,
        section,
        practiceBlock,
        practiceLabel: label,
      }));
    }

    return [
      {
        slug,
        label,
        title: label,
        section,
      },
    ];
  });
}

type EverydayStepGridProps = {
  steps: readonly EverydayLessonStep[];
  folder: string;
  showPortuguese: boolean;
  offset?: number;
  variant?: "default" | "weather";
  columns?: 3 | 4;
};

/** Grelha numerada de passos com áudio, imagem e tradução opcional. */
export function EverydayStepGrid({
  steps,
  folder,
  showPortuguese,
  offset = 0,
  variant = "default",
  columns = 3,
}: EverydayStepGridProps) {
  const isWeather = variant === "weather";

  return (
    <ol
      className={`grid gap-4 sm:grid-cols-2 ${
        columns === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"
      }`}
    >
      {steps.map((step, index) => {
        const number = String(index + 1);

        return (
          <li
            key={step.id}
            className="relative min-w-0 overflow-hidden rounded-xl bg-(--white)"
          >
            <span className="absolute right-2 top-2 z-10 rounded-full bg-white/90 px-2 py-1 text-xs font-black text-slate-700 shadow-sm">
              {number}
            </span>
            {step.image ? (
              <img
                src={step.image}
                alt={step.alt ?? ""}
                width={768}
                height={768}
                loading={index < 3 ? "eager" : "lazy"}
                className="aspect-square w-full object-cover"
              />
            ) : (
              <EverydayImageSkeleton />
            )}
            <div className="p-3">
              <EverydayStepAudio
                folder={folder}
                index={index + offset}
                sentence={everydaySentence(step.sentence)}
              />
              <p
                className={
                  isWeather ? "font-bold leading-snug" : "mt-2 font-semibold"
                }
              >
                <span className="mr-2">{number}.</span>
                <InlineRichContent
                  value={everydaySentenceContent(step.sentence)}
                />
              </p>
              {showPortuguese && (
                <p
                  className={
                    isWeather
                      ? "mt-1 text-sm text-slate-500 dark:text-slate-400"
                      : "mt-1 text-sm text-slate-600 dark:text-slate-300"
                  }
                >
                  <InlineRichContent value={[portuguese(step.translation)]} />
                </p>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}

type EverydayStepImagesProps = {
  steps: readonly EverydayLessonStep[];
  columns?: 3 | 4;
};

/** Sequência só com as imagens dos passos, sem texto nem áudio. */
export function EverydayStepImages({
  steps,
  columns = 3,
}: EverydayStepImagesProps) {
  return (
    <ol
      className={`grid gap-4 sm:grid-cols-2 ${
        columns === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"
      }`}
    >
      {steps.map((step, index) => (
        <li
          key={step.id}
          className="relative min-w-0 overflow-hidden rounded-xl bg-(--white)"
        >
          {step.image ? (
            <img
              src={step.image}
              alt={step.alt ?? ""}
              width={768}
              height={768}
              loading={index < 3 ? "eager" : "lazy"}
              className="aspect-square w-full object-cover"
            />
          ) : (
            <EverydayImageSkeleton />
          )}
        </li>
      ))}
    </ol>
  );
}

/** Componente único que renderiza uma lesson de Everyday Activities. */
export function EverydayLesson({
  lesson,
  step,
}: {
  lesson: EverydayLessonConfig;
  /** Slug da etapa vindo da URL; ausente mostra o sumário. */
  step?: string;
}) {
  const meta = everydayLessonMeta(lesson.href);
  const languageForStep = useEverydayLanguageBySlug();
  const pages = everydayLessonPages(lesson);
  const normalizedStep =
    step === "practice" && pages.some((page) => page.slug === "practice-one")
      ? "practice-one"
      : step;
  const currentPage = normalizedStep
    ? pages.find((page) => page.slug === normalizedStep)
    : undefined;
  const sectionTitle = (key: EverydayLessonSectionKey) =>
    pages.find((page) => page.slug === key)?.title ?? "";

  // Contam para concluir a lesson os exercícios com "Check" e o Key Vocabulary.
  const checkableSteps = pages.filter(
    (page) =>
      page.section.type === "practice" ||
      page.section.type === "key-vocabulary",
  );
  const checkableSignature = checkableSteps.map((page) => page.slug).join("|");
  const [stepCompletion, setStepCompletion] = useState<Record<string, boolean>>(
    {},
  );

  const reportStepCompletion = (slug: string) => (complete: boolean) =>
    setStepCompletion((previous) =>
      previous[slug] === complete
        ? previous
        : { ...previous, [slug]: complete },
    );

  useEffect(() => {
    if (!checkableSteps.length) return;
    if (!checkableSteps.every((page) => stepCompletion[page.slug])) return;

    completeEverydayUnit(everydayUnitSlug(lesson.href));
    // `checkableSignature` resume os passos que contam para a conclusão.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [checkableSignature, stepCompletion, lesson.href]);

  const pageHeader = (
    <PageHeader
      eyebrow="Learn • Specific Purposes"
      title={meta.lessonTitle}
      subtitle={meta.subtitleLines}
      description={lesson.description}
      trail={[
        { label: "Everyday Activities", to: "/everyday-activities" },
        ...(currentPage ? [{ label: meta.lessonTitle, to: lesson.href }] : []),
      ]}
      trailTitle={currentPage?.label}
    />
  );

  const renderSection = (page: EverydayLessonPage) => {
    const { section, slug, title } = page;
    const language = languageForStep(slug);
    const { showPortuguese } = language;
    const slotProps: EverydayLessonSlotProps = {
      language,
      showPortuguese,
      sectionTitle,
      practiceBlock: page.practiceBlock,
      practiceHeading: page.practiceBlock
        ? practicePageHeading(
            page.practiceBlock,
            page.practiceLabel ?? "Practice",
          )
        : undefined,
    };

    switch (section.type) {
      case "key-vocabulary":
        return (
          <KeyVocabulary
            id={slug}
            groups={section.groups}
            onCompletionChange={reportStepCompletion(slug)}
          />
        );

      case "listen":
        return (
          <Surface as="section" id={slug} className="scroll-mt-4">
            {section.title && (
              <div className="mb-5">
                <h2 className="text-2xl font-black">{section.title}</h2>
                {section.description && (
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                    {section.description}
                  </p>
                )}
              </div>
            )}
            <EverydayFullAudio
              folder={section.folder}
              sentences={[...section.steps].map((item) =>
                everydaySentence(item.sentence),
              )}
            />
            <div className="mt-5">
              <EverydayStepImages steps={section.steps} />
            </div>
          </Surface>
        );

      case "listen-steps": {
        const After = section.after;

        return (
          <Surface as="section" id={slug} className="scroll-mt-4">
            <EverydayLanguageControls {...language} />
            <EverydayStepGrid
              steps={section.steps}
              folder={section.folder}
              showPortuguese={showPortuguese}
              variant={section.variant}
              columns={section.columns}
            />
            {After && <After {...slotProps} />}
          </Surface>
        );
      }

      case "special-attention":
        return (
          <SpecialAttention
            id={slug}
            notes={section.notes}
            showPortuguese={showPortuguese}
            onPortugueseChange={language.setShowPortuguese}
          />
        );

      case "practice":
        return (
          <EverydayPractice
            steps={section.steps}
            verbs={section.verbs}
            trueFalse={section.trueFalse}
            practiceId={section.practiceId}
            practiceBlock={page.practiceBlock ?? "lower"}
            practiceHeading={slotProps.practiceHeading}
            audioFolder={section.audioFolder}
            onCompletionChange={reportStepCompletion(slug)}
          />
        );

      case "retell":
        return <EverydayRetell id={section.id} steps={section.steps} />;

      case "get-ready":
        return (
          <section id={slug} className="scroll-mt-4">
            <GetReadyStep
              data={{
                type: "get-ready",
                slug,
                label: title,
                slides: section.slides,
              }}
            />
          </section>
        );

      case "skeleton":
        return <EverydayLessonSkeleton id={slug} title={title} />;

      case "custom": {
        const Custom = section.component;
        return <Custom {...slotProps} />;
      }
    }
  };

  return (
    <LessonSteps
      basePath={lesson.href}
      steps={pages}
      currentStep={normalizedStep}
      header={pageHeader}
      renderStep={(page) => renderSection(page)}
      skipOverview
    />
  );
}
