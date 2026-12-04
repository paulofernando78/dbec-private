import { useEffect, useState, type ComponentProps } from "react";
import { Play, X } from "lucide-react";

import { Button } from "@/components/ui/Button";
import { ImageQuiz } from "@/features/exercises/ImageQuiz";

export function VocabularyModal(quizProps: ComponentProps<typeof ImageQuiz>) {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  if (!isOpen) {
    return (
      <div>
        <p className="mb-4 font-bold">Look at the pictures. Describe what you see.</p>
        <Button icon={<Play />} onClick={() => setIsOpen(true)}>
          Play
        </Button>
      </div>
    );
  }

  return (
    <div
      className="fixed inset-0 z-100 flex items-center justify-center p-4 text-(--text-color)"
      role="dialog"
      aria-modal="true"
      aria-label="Vocabulary activity"
    >
      <button
        type="button"
        aria-label="Close vocabulary"
        className="absolute inset-0 cursor-default bg-black/40"
        onClick={() => setIsOpen(false)}
      />
      <div className="relative z-10 flex max-h-[90dvh] w-full max-w-6xl flex-col gap-4 overflow-y-auto overscroll-contain rounded-xl bg-(--background) p-4 shadow-xl">
        <div className="flex justify-end">
          <Button
            icon={<X />}
            ariaLabel="Close vocabulary"
            onClick={() => setIsOpen(false)}
            className="size-11! p-1!"
          />
        </div>
        <div className="rounded-xl bg-(--surface) p-4">
          <ImageQuiz {...quizProps} hideInstruction />
        </div>
      </div>
    </div>
  );
}
