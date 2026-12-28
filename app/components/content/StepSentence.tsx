import { StepPills, type StepPillItem } from "@/components/content/StepPills";

type StepSentenceProps = {
  items: readonly StepPillItem[];
  currentIndex: number;
  onSelect: (id: string) => void;
  /** Cor do item ativo; por defeito azul, como no StepPills. */
  activeClassName?: string;
  className?: string;
};

/**
 * Navegação entre frases no mesmo estilo do StepPills, porém sem ficar fixa
 * no topo durante a rolagem da página.
 */
export function StepSentence({
  items,
  currentIndex,
  onSelect,
  activeClassName,
  className = "mt-4 mb-4",
}: StepSentenceProps) {
  return (
    <StepPills
      items={items.map((item) => ({
        ...item,
        meta: item.meta ?? `of ${items.length}`,
      }))}
      currentIndex={currentIndex}
      onSelect={onSelect}
      showCount={false}
      sticky={false}
      activeClassName={activeClassName}
      className={className}
    />
  );
}
