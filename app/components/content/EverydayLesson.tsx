import type { ComponentProps, ComponentType } from "react";
import { useNavigate } from "react-router";

import { EverydayFullAudio, EverydayStepAudio } from "@/components/content/EverydayAudio";
import { InlineRichContent } from "@/components/content/InlineRichContent";
import { EverydayPractice, EverydayRetell } from "@/components/content/EverydayPractice";
import { PageHeader } from "@/components/content/PageHeader";
import { KeyVocabulary, type KeyVocabularyGroup } from "@/components/content/KeyVocabulary";
import { SpecialAttention, type SpecialAttentionNote } from "@/components/content/SpecialAttention";
import { SequenceNavigation } from "@/components/content/SequenceNavigation";
import {
  EverydayLessonSkeleton,
  EverydayImageSkeleton,
} from "@/components/content/EverydayLessonSkeleton";
import {
  EverydayLessonTableOfContents,
  everydayLessonSectionLabels,
  type EverydayLessonSectionKey,
} from "@/components/content/EverydayLessonTableOfContents";
import {
  EverydayLanguageControls,
  everydaySentence,
  everydaySentenceContent,
  useEverydayLanguage,
  type EverydaySentence,
} from "@/components/content/EverydayLanguageControls";
import { PageContainer } from "@/components/layout/PageContainer";
import { portuguese } from "@/helpers/content";
import { everydayLessonMeta } from "@/data/learn/specific-purposes/everyday-activities";

export type EverydayLessonStep = {
  id: string;
  sentence: EverydaySentence;
  translation: string;
  image?: string;
  alt?: string;
};

export type EverydayLessonQuestion = {
  english: string;
  portuguese: string;
};

type EverydayPracticeProps = ComponentProps<typeof EverydayPractice>;

export type EverydayLessonSlotProps = {
  language: ReturnType<typeof useEverydayLanguage>;
  showPortuguese: boolean;
  sectionTitle: (key: EverydayLessonSectionKey) => string;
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
      sequenceTitle: string;
      sequenceInstruction?: string;
      practiceId?: string;
    })
  | (EverydayLessonSectionMeta & {
      type: "retell";
      steps: EverydayPracticeProps["steps"];
      id?: string;
    })
  | (EverydayLessonSectionMeta & {
      type: "questions";
      questions: readonly EverydayLessonQuestion[];
    })
  | (EverydayLessonSectionMeta & { type: "skeleton"; id: EverydayLessonSectionKey })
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
  /** Título numerado mostrado no sumário e no cabeçalho da secção. */
  title: string;
  section: EverydayLessonSection;
};

/** Uma página por secção da lesson, na ordem em que aparecem. */
export function everydayLessonPages(
  lesson: EverydayLessonConfig,
): EverydayLessonPage[] {
  return lesson.sections.map((section, index) => {
    const slug = section.slug ?? defaultSectionSlug(section);
    const label = section.label ?? defaultSectionLabel(section);

    return {
      slug,
      label,
      title: `${index + 1}. ${label}`,
      section,
    };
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
        const number = String(index + 1).padStart(2, "0");

        return (
          <li
            key={step.id}
            className="relative min-w-0 overflow-hidden rounded-xl bg-(--background)"
          >
            <span className="absolute right-2 top-2 z-10 rounded-lg bg-white/90 px-2 py-1 text-xs font-black text-slate-700 shadow-sm">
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
              <p className={isWeather ? "font-bold leading-snug" : "mt-2 font-semibold"}>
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

/** Componente único que renderiza uma lesson de Everyday Activities. */
export function EverydayLesson({
  lesson,
  step,
}: {
  lesson: EverydayLessonConfig;
  /** Slug da etapa vindo da URL; ausente mostra o sumário. */
  step?: string;
}) {
  const navigate = useNavigate();
  const meta = everydayLessonMeta(lesson.href);
  const language = useEverydayLanguage();
  const { showPortuguese } = language;
  const pages = everydayLessonPages(lesson);
  const stepIndex = step ? pages.findIndex((page) => page.slug === step) : -1;
  const currentPage = stepIndex >= 0 ? pages[stepIndex] : undefined;
  const sectionTitle = (key: EverydayLessonSectionKey) =>
    pages.find((page) => page.slug === key)?.title ?? "";
  const slotProps: EverydayLessonSlotProps = {
    language,
    showPortuguese,
    sectionTitle,
  };

  const pageHeader = (
    <PageHeader
      eyebrow="Learn • Specific Purposes"
      title={meta.lessonTitle}
      subtitle={meta.subtitleLines}
      description={lesson.description}
      trail={[
        { label: "Everyday Activities", to: "/everyday-activities" },
        ...(currentPage
          ? [{ label: meta.lessonTitle, to: lesson.href }]
          : []),
      ]}
      trailTitle={currentPage?.label}
    />
  );

  if (!currentPage) {
    return (
      <PageContainer>
        {pageHeader}
        <EverydayLessonTableOfContents basePath={lesson.href} pages={pages} />
      </PageContainer>
    );
  }

  const previous = pages[stepIndex - 1];
  const next = pages[stepIndex + 1];
  const go = (slug: string) => navigate(`${lesson.href}/${slug}`);

  const renderSection = () => {
    const { section, slug, title } = currentPage;

    switch (section.type) {
      case "key-vocabulary":
        return (
          <KeyVocabulary
            id={slug}
            title={title}
            groups={section.groups}
          />
        );

      case "listen":
        return (
          <section
            id={slug}
            className="mt-4 scroll-mt-4 rounded-xl bg-(--surface) p-4 sm:p-6"
          >
            <h3
              id={`${slug}-full-audio`}
              className="mb-3 scroll-mt-4 text-2xl font-black"
            >
              {title}
            </h3>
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
          </section>
        );

      case "listen-steps": {
        const After = section.after;

        return (
          <section
            id={slug}
            className="mt-4 scroll-mt-4 rounded-xl bg-(--surface) p-4 sm:p-6"
          >
            <h3 className="mb-3 text-2xl font-black">{title}</h3>
            <EverydayLanguageControls {...language} />
            <EverydayStepGrid
              steps={section.steps}
              folder={section.folder}
              showPortuguese={showPortuguese}
              variant={section.variant}
              columns={section.columns}
            />
            {After && <After {...slotProps} />}
          </section>
        );
      }

      case "special-attention":
        return (
          <SpecialAttention
            id={slug}
            title={title}
            notes={section.notes}
            showPortuguese={showPortuguese}
          />
        );

      case "practice":
        return (
          <EverydayPractice
            unitHref={lesson.href}
            steps={section.steps}
            verbs={section.verbs}
            sequenceTitle={section.sequenceTitle}
            sequenceInstruction={section.sequenceInstruction}
            practiceTitle={title}
            practiceId={section.practiceId}
          />
        );

      case "retell":
        return (
          <EverydayRetell
            id={section.id}
            title={title}
            steps={section.steps}
          />
        );

      case "questions":
        return (
          <section
            id={slug}
            aria-labelledby={`${slug}-heading`}
            className="mt-4 scroll-mt-4 rounded-xl bg-(--surface) p-4 sm:p-6"
          >
            <h2 id={`${slug}-heading`} className="mb-3 text-2xl font-black">
              {title}
            </h2>
            <ol className="list-decimal space-y-2 pl-5">
              {section.questions.map((question) => (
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
    <PageContainer>
      {pageHeader}
      <p className="mt-4 inline-block rounded-full border border-gray-300 px-3 py-1 text-sm font-bold">
        {currentPage.label} — Step {stepIndex + 1} of {pages.length}
      </p>
      {renderSection()}
      <SequenceNavigation
        previousLabel={previous?.label ?? "Table of Contents"}
        nextLabel={next?.label ?? "Everyday Activities"}
        onPrevious={() => (previous ? go(previous.slug) : navigate(lesson.href))}
        onNext={() => {
          if (next) go(next.slug);
          else navigate("/everyday-activities");
        }}
        ariaLabel="Lesson steps"
        dockScrollToTop
      />
    </PageContainer>
  );
}
