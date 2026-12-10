import { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";

import { Button } from "@/components/ui/Button";

type PlacementAttempt = {
  id: number;
  name: string;
  email: string;
  phone: string;
  wantsContact: number;
  level: string;
  startLevel: string;
  answered: number;
  correct: number;
  durationMs: number;
  createdAtMs: number;
};

const dateFormatter = new Intl.DateTimeFormat("pt-BR", {
  timeZone: "America/Sao_Paulo",
  day: "2-digit",
  month: "2-digit",
  year: "numeric",
});

const timeFormatter = new Intl.DateTimeFormat("pt-BR", {
  timeZone: "America/Sao_Paulo",
  hour: "2-digit",
  minute: "2-digit",
});

const formatDate = (value: number) =>
  Number.isFinite(value) ? dateFormatter.format(value) : "—";

const formatTime = (value: number) =>
  Number.isFinite(value) ? timeFormatter.format(value) : "—";

// Só os dígitos: o wa.me precisa do número completo, sem espaços nem símbolos.
const whatsappHref = (phone: string, name: string) => {
  const digits = phone.replace(/\D/g, "");
  if (digits.length < 10) return null;

  const withCountry = digits.startsWith("55") ? digits : `55${digits}`;
  const text = `Olá, ${name}! Vi que você fez o placement test no site. Podemos falar sobre o seu plano de estudo?`;

  return `https://wa.me/${withCountry}?text=${encodeURIComponent(text)}`;
};

export const PlacementAttempts = () => {
  const [attempts, setAttempts] = useState<PlacementAttempt[] | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    fetch("/api/placement-attempts", { headers: { Accept: "application/json" } })
      .then((response) => {
        if (!response.ok) throw new Error("Falha ao carregar os testes.");
        return response.json();
      })
      .then((data: { attempts: PlacementAttempt[] }) => {
        if (active) setAttempts(data.attempts);
      })
      .catch(() => {
        if (!active) return;
        setError("Não foi possível carregar os placement tests.");
        setAttempts([]);
      });

    return () => {
      active = false;
    };
  }, []);

  if (attempts === null) {
    return <p className="text-sm text-slate-500">Carregando…</p>;
  }

  if (attempts.length === 0) {
    return (
      <p className="text-sm text-slate-500">
        {error || "Ninguém fez o placement test ainda."}
      </p>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead>
          <tr className="border-b border-slate-200 text-xs uppercase tracking-wide text-slate-500 dark:border-slate-700">
            <th className="py-2 pr-4 font-bold">Nome</th>
            <th className="py-2 pr-4 font-bold">Nível</th>
            <th className="py-2 pr-4 font-bold">Data</th>
            <th className="py-2 pr-4 font-bold">Horário</th>
            <th className="py-2 pr-4 font-bold">Pontuação</th>
            <th className="py-2 font-bold">
              <span className="sr-only">Contato</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {attempts.map((attempt) => {
            const whatsapp = whatsappHref(attempt.phone, attempt.name);

            return (
              <tr
                key={attempt.id}
                className="border-b border-slate-100 last:border-0 dark:border-slate-800"
              >
                <td className="py-2 pr-4">
                  <span className="font-semibold text-slate-800 dark:text-slate-100">
                    {attempt.name}
                  </span>
                  {attempt.email && (
                    <span className="block text-xs text-slate-500">
                      {attempt.email}
                    </span>
                  )}
                </td>
                <td className="py-2 pr-4 font-bold text-slate-700 dark:text-slate-200">
                  {attempt.level}
                </td>
                <td className="py-2 pr-4 text-slate-600 dark:text-slate-300">
                  {formatDate(attempt.createdAtMs)}
                </td>
                <td className="py-2 pr-4 text-slate-600 dark:text-slate-300">
                  {formatTime(attempt.createdAtMs)}
                </td>
                <td className="py-2 pr-4 font-semibold text-slate-700 dark:text-slate-200">
                  {attempt.correct}/{attempt.answered}
                </td>
                <td className="py-2">
                  {whatsapp ? (
                    <Button
                      href={whatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      ariaLabel={`Falar com ${attempt.name} no WhatsApp`}
                      icon={<MessageCircle />}
                    />
                  ) : (
                    <span className="text-xs text-slate-400">—</span>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};