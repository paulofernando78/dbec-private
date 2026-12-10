import type { ReactNode } from "react";
import { ChevronDown } from "lucide-react";

/** Select padrão dos campos de jogo (tema, nível, tempo, bots, dificuldade). */
const gameSelectClassName =
  "w-full appearance-none rounded-lg border border-slate-300 bg-white px-3 py-2 pr-9 text-sm font-semibold text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500";

type GameFieldProps = {
  label: string;
  /** Quando o campo tem um único controle, aponta o `id` dele. */
  htmlFor?: string;
  /** Linha auxiliar abaixo do controle, como “30 seconds per turn”. */
  hint?: ReactNode;
  children: ReactNode;
  className?: string;
};

/**
 * Rótulo + controle dos formulários de jogo. Tema, nível, tempo, bots e
 * dificuldade passam todos por aqui, então a fonte é a mesma em qualquer jogo
 * e em qualquer tela, sem cada página escolher o seu tamanho.
 */
export function GameField({
  label,
  htmlFor,
  hint,
  children,
  className,
}: GameFieldProps) {
  const labelClassName = "text-sm font-bold text-slate-900";

  return (
    <div className={`grid gap-1.5${className ? ` ${className}` : ""}`}>
      {htmlFor ? (
        <label htmlFor={htmlFor} className={labelClassName}>
          {label}
        </label>
      ) : (
        <p className={labelClassName}>{label}</p>
      )}
      {children}
      {hint && (
        <p className="text-xs font-semibold text-slate-500">{hint}</p>
      )}
    </div>
  );
}

type GameSelectProps = {
  id?: string;
  value: string | number;
  onChange: (value: string) => void;
  children: ReactNode;
  ariaLabel?: string;
};

/** Select dos campos de jogo: mesma altura, fonte e seta em todos os cards. */
export function GameSelect({
  id,
  value,
  onChange,
  children,
  ariaLabel,
}: GameSelectProps) {
  return (
    <div className="relative">
      <select
        id={id}
        aria-label={ariaLabel}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className={gameSelectClassName}
      >
        {children}
      </select>
      <ChevronDown
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-slate-700"
      />
    </div>
  );
}