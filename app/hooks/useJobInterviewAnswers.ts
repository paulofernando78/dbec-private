import { useCallback, useEffect, useState } from "react";

import { useSession } from "@/hooks/useSession";

export type JobInterviewSaveStatus = "idle" | "saving" | "saved" | "error";

export function useJobInterviewAnswers() {
  const session = useSession();
  const canSave = session?.role === "student";
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Record<string, JobInterviewSaveStatus>>(
    {},
  );
  const [loadError, setLoadError] = useState("");

  useEffect(() => {
    if (!canSave) return;

    let cancelled = false;
    setLoadError("");
    setAnswers({});
    setStatus({});

    const load = async () => {
      try {
        const response = await fetch("/api/job-interview-answers", {
          cache: "no-store",
        });
        const result = await response.json().catch(() => null);

        if (!response.ok) {
          throw new Error(
            result?.error ?? "Não foi possível carregar suas respostas.",
          );
        }

        if (!cancelled) {
          setAnswers(result?.answers ?? {});
        }
      } catch (error) {
        if (!cancelled) {
          setLoadError(
            error instanceof Error
              ? error.message
              : "Não foi possível carregar suas respostas.",
          );
        }
      }
    };

    void load();

    return () => {
      cancelled = true;
    };
  }, [canSave, session?.studentId]);

  const update = useCallback((questionId: string, content: string) => {
    setAnswers((current) => ({ ...current, [questionId]: content }));
    setStatus((current) => ({ ...current, [questionId]: "idle" }));
  }, []);

  const save = useCallback(
    async (questionId: string, content: string) => {
      if (!canSave) return;

      setStatus((current) => ({ ...current, [questionId]: "saving" }));

      try {
        const response = await fetch("/api/job-interview-answers", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ questionId, content }),
        });

        if (!response.ok) {
          throw new Error("Não foi possível salvar sua resposta.");
        }

        setStatus((current) => ({ ...current, [questionId]: "saved" }));
      } catch {
        setStatus((current) => ({ ...current, [questionId]: "error" }));
      }
    },
    [canSave],
  );

  return { session, canSave, answers, status, loadError, update, save };
}
