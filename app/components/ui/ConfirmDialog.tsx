import { useEffect, useId, useState, type ReactNode } from "react";

import { Button } from "@/components/ui/Button";

type ConfirmDialogProps = {
  title: string;
  description: ReactNode;
  /** Rótulo do botão da esquerda, que fecha sem fazer nada. */
  cancelLabel?: string;
  /** Rótulo do botão da direita, que executa a ação. */
  confirmLabel: string;
  /**
   * Quando informado, o botão de confirmar só habilita depois que o usuário
   * digitar exatamente este texto (padrão de exclusão de repositório do GitHub).
   */
  confirmationText?: string;
  isPending?: boolean;
  /** Vermelho para exclusão definitiva, âmbar para desvincular, azul para o resto. */
  tone?: "danger" | "warning" | "primary";
  /** Erro devolvido pela ação, mostrado dentro do próprio diálogo. */
  error?: string;
  onConfirm: () => void;
  onCancel: () => void;
};

const toneClasses = {
  danger:
    "[--button-border:#b91c1c] [--button-inner-end:#ef4444] [--button-inner-start:#dc2626] [--button-outer-end:#b91c1c] [--button-outer-start:#ef4444] [--button-text:#fff]",
  warning:
    "[--button-border:#b45309] [--button-inner-end:#fbbf24] [--button-inner-start:#f59e0b] [--button-outer-end:#b45309] [--button-outer-start:#f59e0b] [--button-text:#000]",
  primary:
    "[--button-border:#1d4ed8] [--button-inner-end:#3b82f6] [--button-inner-start:#2563eb] [--button-outer-end:#1d4ed8] [--button-outer-start:#3b82f6] [--button-text:#fff]",
};

// Confirmação única do app: título centralizado, frase em cinza e dois botões
// lado a lado — cancelar à esquerda, ação à direita (vermelha quando destrói).
// Fecha com Esc ou clicando fora, sempre pela ação de cancelar.
export const ConfirmDialog = ({
  title,
  description,
  cancelLabel = "Cancel",
  confirmLabel,
  confirmationText,
  isPending = false,
  tone = "danger",
  error,
  onConfirm,
  onCancel,
}: ConfirmDialogProps) => {
  const [typed, setTyped] = useState("");
  const titleId = useId();
  const descriptionId = useId();
  const isMatched = !confirmationText || typed.trim() === confirmationText;

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onCancel();
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [onCancel]);

  return (
    <div
      className="fixed inset-0 z-120 grid place-items-center bg-black/75 p-4 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onCancel();
      }}
    >
      <div
        role="alertdialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
        className="w-full max-w-sm rounded-3xl bg-(--surface) p-7 text-center text-(--text-color) shadow-[0_24px_80px_rgba(0,0,0,0.35)] ring-1 ring-black/5"
      >
        <h2 id={titleId} className="text-2xl font-black">
          {title}
        </h2>
        <p
          id={descriptionId}
          className="mx-auto mt-3 max-w-xs text-sm leading-6 text-slate-500"
        >
          {description}
        </p>

        {confirmationText && (
          <label className="mt-4 grid gap-1 text-left">
            <span className="text-sm font-semibold">
              Type “{confirmationText}” to confirm
            </span>
            <input
              type="text"
              value={typed}
              onChange={(event) => setTyped(event.target.value)}
              onKeyDown={(event) => {
                if (event.key !== "Enter") return;
                // O diálogo do aluno fica dentro do form do card: Enter não pode
                // submeter o formulário de aluno.
                event.preventDefault();
                if (isMatched && !isPending) onConfirm();
              }}
              autoComplete="off"
              spellCheck={false}
              className="w-full min-w-0 rounded-lg border border-gray-300 bg-white px-3 py-2 text-center text-slate-900"
            />
          </label>
        )}

        {error && (
          <p role="alert" className="mt-3 text-sm font-semibold text-red-600">
            {error}
          </p>
        )}

        <div className="mt-7 grid grid-cols-2 gap-3">
          <Button fullWidth disabled={isPending} onClick={onCancel}>
            {cancelLabel}
          </Button>
          <Button
            fullWidth
            disabled={isPending || !isMatched}
            onClick={onConfirm}
            className={toneClasses[tone]}
          >
            {isPending && (
              <span
                aria-hidden="true"
                className="size-4 animate-spin rounded-full border-2 border-white/45 border-t-white"
              />
            )}
            {confirmLabel}
          </Button>
        </div>
      </div>
    </div>
  );
};
