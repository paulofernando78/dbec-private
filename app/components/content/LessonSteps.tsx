import type { ReactNode } from "react";
import { useNavigate } from "react-router";

import { SequenceNavigation } from "@/components/content/SequenceNavigation";
import { TableOfContents } from "@/components/content/TableOfContents";
import { PageContainer } from "@/components/layout/PageContainer";

export type LessonStepItem = {
  /** Segmento da URL do passo: `${basePath}/${slug}`. */
  slug: string;
  /** Nome usado no sumário, na navegação e na pílula "— Step X of Y". */
  label: string;
};

type LessonStepsProps<T extends LessonStepItem> = {
  /** Rota da lesson, sem o passo. */
  basePath: string;
  steps: readonly T[];
  /** Passo atual vindo da URL; ausente (ou inválido) mostra o sumário. */
  currentStep?: string;
  /** Cabeçalho da página: PageHeader e, quando existir, o cabeçalho da lesson. */
  header: ReactNode;
  /** Conteúdo do passo atual. Recebe o passo, então só é executado com um passo válido. */
  renderStep: (step: T, index: number) => ReactNode;
  /** Avisos entre o conteúdo e a navegação. */
  afterContent?: ReactNode;
  /** Rótulo do botão "next" no último passo. */
  finishLabel: string;
  /** Último passo bloqueado até concluir os exercícios. */
  nextDisabled?: boolean;
  dockScrollToTop?: boolean;
  /** Chamado no último passo, no lugar de avançar. */
  onFinish: () => void;
};

/**
 * Página de uma lesson com passos: sumário, pílula "— Step X of Y", conteúdo e
 * navegação no mesmo layout para todos os sistemas (Course, Everyday
 * Activities, TED-Ed). Cada sistema declara os seus passos.
 */
export function LessonSteps<T extends LessonStepItem>({
  basePath,
  steps,
  currentStep,
  header,
  renderStep,
  afterContent,
  finishLabel,
  nextDisabled = false,
  dockScrollToTop = false,
  onFinish,
}: LessonStepsProps<T>) {
  const navigate = useNavigate();
  const stepIndex = currentStep
    ? steps.findIndex((step) => step.slug === currentStep)
    : -1;
  const current = stepIndex >= 0 ? steps[stepIndex] : undefined;

  if (!current) {
    return (
      <PageContainer>
        {header}
        <div className="mt-4">
          <TableOfContents
            items={steps.map((step) => ({
              to: `${basePath}/${step.slug}`,
              label: step.label,
            }))}
          />
        </div>
      </PageContainer>
    );
  }

  const previous = steps[stepIndex - 1];
  const next = steps[stepIndex + 1];
  const go = (slug: string) => navigate(`${basePath}/${slug}`);

  return (
    <PageContainer>
      {header}

      <p className="mb-12 mt-4 inline-block rounded-full border border-gray-300 px-3 py-1 text-sm font-bold">
        {current.label} — Step {stepIndex + 1} of {steps.length}
      </p>

      {renderStep(current, stepIndex)}

      {afterContent}

      <SequenceNavigation
        previousLabel={previous?.label ?? "Table of Contents"}
        nextLabel={next?.label ?? finishLabel}
        onPrevious={() => (previous ? go(previous.slug) : navigate(basePath))}
        nextDisabled={nextDisabled}
        onNext={() => {
          if (nextDisabled) return;
          if (next) go(next.slug);
          else onFinish();
        }}
        ariaLabel="Lesson steps"
        dockScrollToTop={dockScrollToTop}
      />
    </PageContainer>
  );
}
