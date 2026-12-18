import { useState } from "react";
import {
  DndContext,
  KeyboardSensor,
  PointerSensor,
  closestCenter,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import {
  SortableContext,
  arrayMove,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Eye, EyeClosed, GripVertical } from "lucide-react";

import { Button } from "@/components/ui/Button";

type SequenceStep = { id: string; image: string; alt: string };

/**
 * Ordem inicial embaralhada de forma determinística: intercala a segunda metade com a primeira e começa pela segunda metade, para nunca coincidir com a ordem correta.
 */
const buildInitialOrder = (length: number) => {
  const mid = Math.ceil(length / 2);
  const order: number[] = [];

  for (let index = 0; index < mid; index += 1) {
    if (mid + index < length) order.push(mid + index);
    order.push(index);
  }

  return order;
};

function SortableStep({
  step,
  disabled = false,
}: {
  step: SequenceStep;
  disabled?: boolean;
}) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } =
    useSortable({ id: step.id, disabled });

  return (
    <li
      ref={setNodeRef}
      style={{ transform: CSS.Transform.toString(transform), transition }}
      className={`flex items-center gap-3 rounded-xl bg-(--background) p-2 ${isDragging ? "relative z-10 shadow-lg" : ""}`}
    >
      <button
        type="button"
        aria-label={`Move ${step.alt}`}
        disabled={disabled}
        className="grid size-10 shrink-0 cursor-grab touch-none place-items-center rounded-lg focus-visible:outline-2 focus-visible:outline-blue-500 active:cursor-grabbing disabled:cursor-not-allowed disabled:opacity-55"
        {...attributes}
        {...listeners}
      >
        <GripVertical aria-hidden="true" className="size-5" />
      </button>
      <img src={step.image} alt="" className="size-16 shrink-0 rounded-lg object-cover" />
      <span className="text-sm font-semibold">{step.alt}</span>
    </li>
  );
}

export function EverydaySequencePractice({
  steps,
  instruction = "Drag the pictures into the order of Eric’s morning routine.",
  onCompletionChange,
}: {
  steps: readonly SequenceStep[];
  instruction?: string;
  onCompletionChange?: (complete: boolean) => void;
}) {
  const [order, setOrder] = useState(() =>
    buildInitialOrder(steps.length).map((index) => steps[index].id),
  );
  const [checked, setChecked] = useState(false);
  const [showAnswers, setShowAnswers] = useState(false);
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  );
  const isCorrect = order.every((id, index) => id === steps[index].id);
  const stepsById = new Map(steps.map((step) => [step.id, step]));
  // Ao mostrar as respostas, a lista exibe a ordem correta sem perder a ordem
  // que o aluno montou: desligar o olho devolve o exercício como estava.
  const displayedOrder = showAnswers
    ? steps.map((step) => step.id)
    : order;

  const handleDragEnd = ({ active, over }: DragEndEvent) => {
    if (!over || active.id === over.id) return;
    setOrder((current) => {
      const from = current.indexOf(String(active.id));
      const to = current.indexOf(String(over.id));
      return from < 0 || to < 0 ? current : arrayMove(current, from, to);
    });
    setChecked(false);
    onCompletionChange?.(false);
  };

  return (
    <div>
      <p className="mb-4">{instruction}</p>
      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <SortableContext items={displayedOrder} strategy={verticalListSortingStrategy}>
          <ol className="space-y-2">
            {displayedOrder.map((id) => {
              const step = stepsById.get(id);
              return step ? (
                <SortableStep key={id} step={step} disabled={showAnswers} />
              ) : null;
            })}
          </ol>
        </SortableContext>
      </DndContext>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <Button
          onClick={() => {
            setChecked(true);
            onCompletionChange?.(isCorrect);
          }}
          disabled={showAnswers}
        >
          Check order
        </Button>
        <Button
          ariaLabel={showAnswers ? "Ocultar respostas" : "Mostrar respostas"}
          icon={showAnswers ? <EyeClosed /> : <Eye />}
          onClick={() => setShowAnswers((current) => !current)}
        />
        {checked && !showAnswers && (
          <p role="status" className={isCorrect ? "font-semibold text-green-700" : "font-semibold text-red-700"}>
            {isCorrect ? "That’s the correct order!" : "Not yet. Try moving the pictures again."}
          </p>
        )}
      </div>
    </div>
  );
}
