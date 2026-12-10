import type { ReactNode } from "react";
import { Copy, Play, Users } from "lucide-react";

import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

/** Select padrão das configurações de sala (bots, dificuldade, nível). */
export const gameSelectClassName =
  "w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-900";

type GameLobbyCardProps = {
  roomCode: string;
  /** Texto abaixo da configuração: quem pode iniciar a partida. */
  hint: ReactNode;
  /** Ausente quando o jogador não é o host: o botão “Start game” some. */
  onStart?: () => void;
  canStart?: boolean;
  /** Selects de configuração da sala (bots, dificuldade…). */
  config?: ReactNode;
  /** Linha extra acima do hint, como tema/nível/tempo no Draw & Guess. */
  details?: ReactNode;
  error?: string;
  className?: string;
};

/**
 * Card do lobby compartilhado por todos os jogos online: código da sala,
 * copiar código, iniciar partida e configurações. Cada jogo só passa os textos
 * e os selects que lhe dizem respeito; o visual é o mesmo em todos.
 */
export const GameLobbyCard = ({
  roomCode,
  hint,
  onStart,
  canStart = false,
  config,
  details,
  error,
  className = "",
}: GameLobbyCardProps) => (
  <Card className={`flex min-h-112 flex-col bg-(--surface) shadow-sm ${className}`}>
    <div className="grid min-h-80 flex-1 place-items-center text-center">
      <div className="w-full max-w-md">
        <Users className="mx-auto mb-4 size-12 text-slate-400" aria-hidden="true" />
        <p className="text-xs font-black uppercase tracking-widest text-slate-400">
          Share this code
        </p>
        <p className="mt-2 text-6xl font-black tracking-[0.2em] tabular-nums">
          {roomCode}
        </p>
        <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
          <Button
            icon={<Copy />}
            onClick={() => void navigator.clipboard.writeText(roomCode)}
          >
            Copy code
          </Button>
          {onStart && (
            <Button icon={<Play />} disabled={!canStart} onClick={onStart}>
              Start game
            </Button>
          )}
        </div>
        {details && (
          <p className="mt-5 text-xs font-black uppercase tracking-widest text-slate-400">
            {details}
          </p>
        )}
        {config && (
          <div className="mx-auto mt-6 grid w-full max-w-sm gap-3 text-left">
            {config}
          </div>
        )}
        <p className="mt-4 text-slate-500">{hint}</p>
        {error && (
          <p className="mt-3 rounded-lg bg-red-50 p-3 font-semibold text-red-700">
            {error}
          </p>
        )}
      </div>
    </div>
  </Card>
);
