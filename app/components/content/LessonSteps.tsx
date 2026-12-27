import type { ReactNode } from "react";
import { Navigate, useNavigate } from "react-router";

import { StepPills } from "@/components/content/StepPills";
import { TableOfContents } from "@/components/content/TableOfContents";
import { PageContainer } from "@/components/layout/PageContainer";
import {
  levelActiveStepClasses,
  type LevelTheme,
} from "@/utils/level-theme";

export type LessonStepItem = {
  /** Segmento da URL do passo: `${basePath}/${slug}`. */
  slug: string;
  /** Nome usado no sumário, na navegação e na lista de passos. */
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
  /** Avisos depois do conteúdo. */
  afterContent?: ReactNode;
  /** Cor do nível para o passo ativo (cursos). */
  levelTheme?: LevelTheme;
  /** Sem passo na URL, abre direto o primeiro passo em vez do sumário. */
  skipOverview?: boolean;
};

/**
 * Página de uma lesson com passos: sumário, lista de passos, conteúdo e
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
  levelTheme,
  skipOverview = false,
}: LessonStepsProps<T>) {
  const navigate = useNavigate();
  const stepIndex = currentStep
    ? steps.findIndex((step) => step.slug === currentStep)
    : -1;
  const current = stepIndex >= 0 ? steps[stepIndex] : undefined;

  if (!current) {
    if (skipOverview && steps[0]) {
      return <Navigate to={`${basePath}/${steps[0].slug}`} replace />;
    }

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

  const go = (slug: string) => navigate(`${basePath}/${slug}`);

  return (
    <PageContainer>
      {header}

      <StepPills
        items={steps.map((step) => ({ id: step.slug, label: step.label }))}
        currentIndex={stepIndex}
        onSelect={go}
        activeClassName={
          levelTheme ? levelActiveStepClasses[levelTheme] : undefined
        }
        className="mb-12 mt-4"
      />

      {renderStep(current, stepIndex)}

      {afterContent}
    </PageContainer>
  );
}
