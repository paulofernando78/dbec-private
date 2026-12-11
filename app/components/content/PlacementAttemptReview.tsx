import { useEffect, useState } from "react";
import { Check, X } from "lucide-react";

import { Modal } from "@/components/ui/Modal";

export type PlacementReviewItem = {
  id: string;
  prompt: string;
  options: string[];
  given: number | null;
  answer: number;
  isCorrect: boolean;
};

export type PlacementReviewPart = {
  index: number;
  code: string;
  name: string;
  correct: number;
  answered: number;
  total: number;
  passed: boolean;
  items: PlacementReviewItem[];
};

type PlacementReview = {
  attempt: {
    id: number;
    name: string;
    email: string;
    level: string;
    answered: number;
    correct: number;
    createdAtMs: number;
  };
  parts: PlacementReviewPart[];
};

const dateFormatter = new Intl.DateTimeFormat("pt-BR", {
  timeZone: "America/Sao_Paulo",
  day: "2-digit",
  month: "2-digit",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
});

const letter = (index: number) => String.fromCharCode(65 + index);

// Cada alternativa mostra o estado: verde é o gabarito, vermelho é o erro do
// aluno. A marca "A" preenchida indica o que a pessoa escolheu.
const optionClasses = (isCorrect: boolean, isGiven: boolean) => {
  if (isCorrect) {
    return "border-emerald-300 bg-emerald-50 text-slate-800 dark:border-emerald-700 dark:bg-emerald-950/40 dark:text-slate-100";
  }

  if (isGiven) {
    return "border-red-300 bg-red-50 text-slate-800 dark:border-red-800 dark:bg-red-950/40 dark:text-slate-100";
  }

  return "border-slate-200 text-slate-600 dark:border-slate-700 dark:text-slate-300";
};

const badgeClasses = (isCorrect: boolean, isGiven: boolean) => {
  if (isCorrect) return "border-transparent bg-emerald-600 text-white";
  if (isGiven) return "border-transparent bg-red-600 text-white";
  return "border-slate-300 text-slate-500 dark:border-slate-600";
};

// Revisão do teste: questões na ordem em que a pessoa respondeu, com a
// alternativa escolhida e o gabarito.
export const PlacementAttemptReview = ({
  attemptId,
  onClose,
}: {
  attemptId: number;
  onClose: () => void;
}) => {
  const [review, setReview] = useState<PlacementReview | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    fetch(`/api/placement-attempts?id=${attemptId}`, {
      headers: { Accept: "application/json" },
    })
      .then((response) => {
        if (!response.ok) throw new Error("Falha ao carregar o teste.");
        return response.json();
      })
      .then((data: PlacementReview) => {
        if (active) setReview(data);
      })
      .catch(() => {
        if (active) setError("Não foi possível carregar as respostas.");
      });

    return () => {
      active = false;
    };
  }, [attemptId]);

  const attempt = review?.attempt;

  return (
    <Modal
      className="max-w-2xl"
      title={attempt ? attempt.name : "Placement test"}
      subtitle={
        attempt
          ? `${attempt.level} · ${attempt.correct}/${attempt.answered} · ${dateFormatter.format(attempt.createdAtMs)}`
          : undefined
      }
      onClose={onClose}
    >
      {error ? (
        <p className="text-sm font-semibold text-red-600">{error}</p>
      ) : !review ? (
        <p className="text-sm text-slate-500">Carregando…</p>
      ) : review.parts.length === 0 ? (
        <p className="text-sm text-slate-500">
          Este teste foi feito antes de guardarmos as respostas, então só a
          pontuação ficou registrada.
        </p>
      ) : (
        <div className="grid gap-6">
          {review.parts.map((part) => (
            <section key={part.index} className="grid gap-3">
              <header className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-200 pb-2 dark:border-slate-700">
                <h4 className="text-sm font-bold uppercase tracking-wide text-slate-600 dark:text-slate-300">
                  Parte {part.index} · {part.code}
                </h4>
                <span
                  className={[
                    "rounded-full px-3 py-1 text-xs font-bold",
                    part.passed
                      ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-200"
                      : "bg-red-100 text-red-800 dark:bg-red-950/60 dark:text-red-200",
                  ].join(" ")}
                >
                  {part.correct}/{part.total} · {part.passed ? "aprovado" : "não aprovado"}
                </span>
              </header>

              {part.items.map((item) => (
                <article key={item.id} className="grid gap-2">
                  <p className="font-semibold text-slate-800 dark:text-slate-100">
                    {item.prompt}
                  </p>
                  <ul className="grid gap-1.5">
                    {item.options.map((option, optionIndex) => {
                      const isCorrect = optionIndex === item.answer;
                      const isGiven = optionIndex === item.given;

                      return (
                        <li
                          key={option}
                          className={[
                            "flex items-center gap-3 rounded-lg border px-3 py-2 text-sm",
                            optionClasses(isCorrect, isGiven),
                          ].join(" ")}
                        >
                          <span
                            className={[
                              "grid size-7 shrink-0 place-items-center rounded-full border text-xs font-black",
                              badgeClasses(isCorrect, isGiven),
                            ].join(" ")}
                          >
                            {letter(optionIndex)}
                          </span>
                          <span className="min-w-0 flex-1">{option}</span>
                          {isCorrect && (
                            <Check aria-label="Resposta correta" className="size-4 shrink-0 text-emerald-600" />
                          )}
                          {isGiven && !isCorrect && (
                            <X aria-label="Resposta do aluno" className="size-4 shrink-0 text-red-600" />
                          )}
                        </li>
                      );
                    })}
                  </ul>
                  {item.given === null && (
                    <p className="text-xs text-slate-500">Questão não respondida.</p>
                  )}
                </article>
              ))}
            </section>
          ))}
        </div>
      )}
    </Modal>
  );
};
