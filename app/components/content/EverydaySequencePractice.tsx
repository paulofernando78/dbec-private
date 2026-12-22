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
import { Check, Eye, GripVertical } from "lucide-react";

import {
  everydaySentence,
  type EverydaySentence,
} from "@/components/content/EverydayLanguageControls";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";

export type SequenceStep = {
  id: string;
  image?: string;
  alt?: string;
  sentence: EverydaySentence;
};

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

function SortableStep({ step }: { step: SequenceStep }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } =
    useSortable({ id: step.id });
  const sentence = everydaySentence(step.sentence);

  return (
    <li
      ref={setNodeRef}
      style={{ transform: CSS.Transform.toString(transform), transition }}
      className={`flex items-center gap-3 rounded-xl bg-(--white) p-2 ${isDragging ? "relative z-10 shadow-lg" : ""}`}
    >
      <button
        type="button"
        aria-label={`Move ${sentence}`}
        className="grid size-10 shrink-0 cursor-grab touch-none place-items-center rounded-lg focus-visible:outline-2 focus-visible:outline-blue-500 active:cursor-grabbing"
        {...attributes}
        {...listeners}
      >
        <GripVertical aria-hidden="true" className="size-5" />
      </button>
      {step.image && (
        <img src={step.image} alt="" className="size-16 shrink-0 rounded-lg object-cover" />
      )}
      <span className="text-sm font-semibold">{sentence}</span>
    </li>
  );
}

export function EverydaySequencePractice({
  steps,
  instruction = "Put in the right sequence.",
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
  const hasImages = steps.some((step) => Boolean(step.image));
  const stepsById = new Map(steps.map((step) => [step.id, step]));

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
      <header className="mb-4">
        <p>{instruction}</p>
      </header>
      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <SortableContext items={order} strategy={verticalListSortingStrategy}>
          <ol className="space-y-2">
            {order.map((id) => {
              const step = stepsById.get(id);
              return step ? <SortableStep key={id} step={step} /> : null;
            })}
          </ol>
        </SortableContext>
      </DndContext>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <Button
          variant="check"
          ariaLabel="Check order"
          icon={<Check />}
          onClick={() => {
            setChecked(true);
            onCompletionChange?.(isCorrect);
          }}
        />
        <Button
          ariaLabel="Mostrar respostas"
          icon={<Eye />}
          onClick={() => setShowAnswers(true)}
        />
        {checked && (
          <p role="status" className={isCorrect ? "font-semibold text-green-700" : "font-semibold text-red-700"}>
            {isCorrect
              ? "That’s the correct order!"
              : hasImages
                ? "Not yet. Try moving the pictures again."
                : "Not yet. Try moving the sentences again."}
          </p>
        )}
      </div>

      {showAnswers && (
        <Modal
          title="Correct order"
          onClose={() => setShowAnswers(false)}
          className="max-w-2xl"
        >
          <ol className={hasImages ? "grid grid-cols-2 gap-3 sm:grid-cols-4" : "space-y-2"}>
            {steps.map((step, index) => (
              <li
                key={step.id}
                className={
                  hasImages
                    ? "flex flex-col gap-2 rounded-xl bg-(--white) p-2"
                    : "flex items-center gap-3 rounded-xl bg-(--white) p-3"
                }
              >
                {hasImages ? (
                  <div className="relative">
                    <img
                      src={step.image}
                      alt={step.alt ?? ""}
                      className="aspect-4/3 w-full rounded-lg object-cover"
                    />
                    <span className="absolute top-1.5 left-1.5 grid size-7 place-items-center rounded-full bg-white/90 text-xs font-bold text-slate-700">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                ) : (
                  <span className="grid size-7 shrink-0 place-items-center rounded-full bg-slate-100 text-xs font-bold text-slate-700">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                )}
                <span className="text-sm font-semibold">
                  {everydaySentence(step.sentence)}
                </span>
              </li>
            ))}
          </ol>
        </Modal>
      )}
    </div>
  );
}
