import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";

import { Button } from "@/components/ui/Button";

import type { Route } from "./+types/placement-test";

export function meta({}: Route.MetaArgs) {
  const title = "Placement Test | Daily Basis English Course";
  const description =
    "Descubra o seu nível de inglês em poucos minutos e veja onde começar no curso.";
  const url = "https://dbec.com.br/placement-test";
  const image = "https://dbec.com.br/media/images/og.avif";

  return [
    { title },
    { name: "description", content: description },
    { name: "robots", content: "index, follow" },
    { tagName: "link", rel: "canonical", href: url },
    { property: "og:type", content: "website" },
    { property: "og:site_name", content: "Daily Basis English Course" },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:url", content: url },
    { property: "og:image", content: image },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: image },
  ];
}

type PlacementItem = {
  id: string;
  prompt: string;
  options: string[];
};

type PlacementPart = {
  id: string;
  items: PlacementItem[];
};

type PlacementTest = {
  passMark: number;
  parts: PlacementPart[];
};

type PlacementResult = {
  level: string;
  levelName: string;
  isBeginnerStart: boolean;
  startLevel: string;
  start: { level: string; unit: number; href: string; label: string };
  copy: { can: string; next: string };
  parts: Array<{ index: number; correct: number; total: number; passed: boolean }>;
  answered: number;
  correct: number;
};

type Phase = "loading" | "intro" | "quiz" | "contact" | "sending" | "result" | "error";

const WHATSAPP_NUMBER = "55944776901";

const placementDone = (result: PlacementResult, name: string) => {
  const who = name.trim() ? `Meu nome é ${name.trim()} e ` : "";

  return `Olá! Fiz o placement test no site. ${who}deu ${result.level} (${result.correct} de ${result.answered}). Quero saber sobre o plano de estudo.`;
};

export default function PlacementTestPage() {
  const [test, setTest] = useState<PlacementTest | null>(null);
  const [phase, setPhase] = useState<Phase>("loading");
  const [error, setError] = useState("");
  const [partIndex, setPartIndex] = useState(0);
  const [itemIndex, setItemIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [result, setResult] = useState<PlacementResult | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [wantsContact, setWantsContact] = useState(true);

  const startedAt = useRef(0);

  useEffect(() => {
    let active = true;

    fetch("/api/placement")
      .then((response) => {
        if (!response.ok) throw new Error("Falha ao carregar o teste.");
        return response.json();
      })
      .then((data: PlacementTest) => {
        if (!active) return;
        setTest(data);
        setPhase("intro");
      })
      .catch(() => {
        if (!active) return;
        setError("Não conseguimos carregar o teste agora. Recarregue a página.");
        setPhase("error");
      });

    return () => {
      active = false;
    };
  }, []);

  const part = test?.parts[partIndex];
  const item = part?.items[itemIndex];
  const selected = item ? answers[item.id] : undefined;
  const totalParts = test?.parts.length ?? 0;
  const lastItem = part ? itemIndex === part.items.length - 1 : false;

  const answeredCount = useMemo(() => Object.keys(answers).length, [answers]);

  const start = () => {
    startedAt.current = Date.now();
    setAnswers({});
    setPartIndex(0);
    setItemIndex(0);
    setResult(null);
    setError("");
    setPhase("quiz");
  };

  const choose = (optionIndex: number) => {
    if (!item) return;
    setAnswers((previous) => ({ ...previous, [item.id]: optionIndex }));
  };

  const submitPart = async () => {
    if (!part) return;

    const partAnswers = Object.fromEntries(
      part.items.map((entry) => [entry.id, answers[entry.id]]),
    );

    try {
      const response = await fetch("/api/placement", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ stage: "check", answers: partAnswers }),
      });
      const data = await response.json();

      if (!response.ok || !data.check) {
        throw new Error(data.error ?? "Falha ao corrigir esta parte.");
      }

      if (data.check.passed && !data.check.isLast) {
        setPartIndex(partIndex + 1);
        setItemIndex(0);
        return;
      }

      setPhase("contact");
    } catch (submissionError) {
      setError(
        submissionError instanceof Error
          ? submissionError.message
          : "Não foi possível continuar. Tente novamente.",
      );
      // Mantém as respostas e a posição: o aluno só repete o envio da parte.
      setPhase("quiz");
    }
  };

  const next = () => {
    if (!item || selected === undefined) return;

    setError("");

    if (!lastItem) {
      setItemIndex(itemIndex + 1);
      return;
    }

    void submitPart();
  };

  const submitTest = async (event: FormEvent) => {
    event.preventDefault();
    setError("");

    if (name.trim().length < 2) {
      setError("Informe o seu nome.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Informe um email válido.");
      return;
    }

    setPhase("sending");

    try {
      const response = await fetch("/api/placement", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          stage: "submit",
          answers,
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          wantsContact,
          durationMs: startedAt.current ? Date.now() - startedAt.current : 0,
        }),
      });
      const data = await response.json();

      if (!response.ok || !data.result) {
        throw new Error(data.error ?? "Falha ao enviar o teste.");
      }

      setResult(data.result as PlacementResult);
      setPhase("result");
    } catch (submissionError) {
      setError(
        submissionError instanceof Error
          ? submissionError.message
          : "Não foi possível enviar o teste. Tente novamente.",
      );
      setPhase("contact");
    }
  };

  return (
    <div className="flex min-h-full flex-col">
      <div className="mx-auto mt-6 flex w-[min(100%-2rem,42rem)] flex-col gap-8 pb-8">
        {phase === "loading" && (
          <p className="text-center text-slate-600">Carregando o teste…</p>
        )}

        {phase === "intro" && (
          <section className="rounded-2xl border border-amber-200 bg-amber-50/70 p-6 shadow-[0_8px_24px_rgba(15,23,42,0.08)] dark:border-amber-800 dark:bg-amber-950/40">
            <h1 className="text-2xl font-black uppercase tracking-tight text-slate-700 dark:text-amber-100">
              Placement Test
            </h1>
            <p className="mt-3 text-slate-700 dark:text-slate-100">
              Descubra o seu nível de inglês e veja por onde começar o curso.
            </p>
            <ul className="mt-4 grid gap-2 text-sm text-slate-700 dark:text-slate-100">
              <li>Cerca de 5 a 15 minutos.</li>
              <li>De 5 a 25 questões, uma de cada vez.</li>
              <li>O teste para quando você encontra o seu nível.</li>
              <li>No fim você recebe o nível e o ponto de entrada no curso.</li>
            </ul>
            <div className="mt-6 flex justify-center">
              <Button onClick={start} className="uppercase">
                começar
              </Button>
            </div>
          </section>
        )}

        {phase === "quiz" && part && item && (
          <section
            className="rounded-2xl border border-slate-200 bg-white/80 p-6 text-left shadow-[0_8px_24px_rgba(15,23,42,0.08)] dark:border-slate-700 dark:bg-slate-900/70"
            aria-label="Questão do placement test"
          >
            <div className="mb-4 flex items-center justify-between text-xs font-bold uppercase tracking-wide text-slate-500">
              <span>
                Parte {partIndex + 1} de {totalParts}
              </span>
              <span>
                Questão {itemIndex + 1} de {part.items.length}
              </span>
            </div>
            <div
              role="progressbar"
              aria-label="Progresso do teste"
              aria-valuemin={0}
              aria-valuemax={totalParts * (part.items.length || 1)}
              aria-valuenow={answeredCount}
              className="mb-6 h-2 overflow-hidden rounded-full bg-(--surface)"
            >
              <div
                className="h-full rounded-full bg-(--green-7) transition-[width] duration-500 ease-out"
                style={{ width: `${(answeredCount / (totalParts * part.items.length)) * 100}%` }}
              />
            </div>

            <p className="mb-4 text-lg font-semibold leading-snug text-slate-800 dark:text-slate-100">
              {item.prompt}
            </p>

            <div className="grid gap-2">
              {item.options.map((option, optionIndex) => {
                const isSelected = selected === optionIndex;

                return (
                  <button
                    key={option}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => choose(optionIndex)}
                    className={[
                      "flex w-full items-center gap-3 rounded-xl border p-3 text-left transition-colors",
                      isSelected
                        ? "border-amber-500 bg-amber-100 text-slate-900 dark:border-amber-400 dark:bg-amber-900/50 dark:text-amber-50"
                        : "border-slate-300 bg-(--background) text-slate-800 hover:border-slate-400 hover:shadow-sm dark:border-slate-700 dark:text-slate-100",
                    ].join(" ")}
                  >
                    <span
                      className={[
                        "grid size-9 shrink-0 place-items-center rounded-full border text-sm font-black",
                        isSelected
                          ? "border-transparent bg-amber-600 text-white"
                          : "border-slate-300 bg-(--surface) text-slate-500 dark:border-slate-600",
                      ].join(" ")}
                    >
                      {String.fromCharCode(65 + optionIndex)}
                    </span>
                    <span className="min-w-0 flex-1">{option}</span>
                  </button>
                );
              })}
            </div>

            <div className="mt-6 flex justify-end">
              <Button
                onClick={next}
                disabled={selected === undefined}
                className="uppercase"
              >
                {lastItem ? "continuar" : "próxima"}
              </Button>
            </div>

            {error && (
              <p className="mt-4 text-sm font-semibold text-red-700" role="alert">
                {error}
              </p>
            )}
          </section>
        )}

        {phase === "contact" && (
          <form
            onSubmit={submitTest}
            className="rounded-2xl border border-slate-200 bg-white/80 p-6 shadow-[0_8px_24px_rgba(15,23,42,0.08)] dark:border-slate-700 dark:bg-slate-900/70"
          >
            <h2 className="text-xl font-black uppercase tracking-tight text-slate-700 dark:text-slate-100">
              Quase pronto
            </h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              Preencha seus dados para ver o resultado e o seu ponto de entrada no
              curso. É gratuito.
            </p>

            <label className="mt-5 grid gap-1 text-sm font-semibold text-slate-700 dark:text-slate-200">
              Nome
              <input
                value={name}
                onChange={(event) => setName(event.target.value)}
                autoComplete="name"
                required
                minLength={2}
                className="rounded-xl border border-slate-300 bg-white px-3 py-2 font-normal text-slate-900 outline-none focus-visible:border-amber-500 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              />
            </label>

            <label className="mt-4 grid gap-1 text-sm font-semibold text-slate-700 dark:text-slate-200">
              Email
              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                autoComplete="email"
                required
                className="rounded-xl border border-slate-300 bg-white px-3 py-2 font-normal text-slate-900 outline-none focus-visible:border-amber-500 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              />
            </label>

            <label className="mt-4 grid gap-1 text-sm font-semibold text-slate-700 dark:text-slate-200">
              WhatsApp (opcional)
              <input
                type="tel"
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
                autoComplete="tel"
                inputMode="tel"
                className="rounded-xl border border-slate-300 bg-white px-3 py-2 font-normal text-slate-900 outline-none focus-visible:border-amber-500 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              />
            </label>

            <label className="mt-4 flex items-start gap-2 text-sm text-slate-700 dark:text-slate-200">
              <input
                type="checkbox"
                checked={wantsContact}
                onChange={(event) => setWantsContact(event.target.checked)}
                className="mt-0.5 size-4 rounded border-slate-300"
              />
              Quero que entrem em contato para falar sobre o plano de estudo.
            </label>

            {error && (
              <p className="mt-4 text-sm font-semibold text-red-700" role="alert">
                {error}
              </p>
            )}

            <div className="mt-6 flex justify-center">
              <Button type="submit" className="uppercase">
                ver meu resultado
              </Button>
            </div>
          </form>
        )}

        {phase === "sending" && (
          <p className="text-center text-slate-600">Corrigindo o seu teste…</p>
        )}

        {phase === "result" && result && (
          <section className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-6 shadow-[0_8px_24px_rgba(15,23,42,0.08)] dark:border-emerald-800 dark:bg-emerald-950/40">
            <p className="text-xs font-bold uppercase tracking-wide text-emerald-700 dark:text-emerald-300">
              Seu nível
            </p>
            <p className="mt-1 text-4xl font-black text-emerald-900 dark:text-emerald-100">
              {result.level}
            </p>
            <p className="text-sm font-semibold text-emerald-800 dark:text-emerald-200">
              {result.levelName}
            </p>

            <p className="mt-4 text-slate-700 dark:text-slate-100">
              {result.copy.can}
            </p>
            <p className="mt-2 text-slate-700 dark:text-slate-100">
              {result.copy.next}
            </p>

            <div className="mt-5 rounded-xl border border-emerald-200 bg-white/70 p-4 dark:border-emerald-800 dark:bg-slate-900/60">
              <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
                Comece por aqui
              </p>
              <p className="mt-1 font-semibold text-slate-800 dark:text-slate-100">
                {result.start.label}
              </p>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                {result.isBeginnerStart
                  ? "Você começa do início, nos fundamentos."
                  : "As partes anteriores do curso já estão consolidadas para você."}
              </p>
            </div>

            <div className="mt-5 rounded-xl border border-emerald-200 bg-white/70 p-4 dark:border-emerald-800 dark:bg-slate-900/60">
              <p className="text-sm font-bold text-slate-800 dark:text-slate-100">
                Quer falar com o professor?
              </p>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                Abra o WhatsApp com a sua mensagem já escrita, com o seu nome e o
                resultado.
              </p>
              <div className="mt-3">
                <Button
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(placementDone(result, name))}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  entrar em contato
                </Button>
              </div>
            </div>

            <div className="mt-4 flex justify-center">
              <Button onClick={start} variant="reset">
                refazer o teste
              </Button>
            </div>

            <p className="mt-4 text-xs text-slate-500 dark:text-slate-400">
              Acertos: {result.correct} de {result.answered}. Um teste curto indica
              onde começar; a conversa com o professor confirma o nível.
            </p>
          </section>
        )}

        {phase === "error" && (
          <section className="rounded-2xl border border-red-200 bg-red-50/70 p-6 text-center">
            <p className="font-semibold text-red-800" role="alert">
              {error}
            </p>
            <div className="mt-4">
              <Button onClick={() => window.location.reload()} variant="reset">
                tentar de novo
              </Button>
            </div>
          </section>
        )}
      </div>
    </div>
  );
}