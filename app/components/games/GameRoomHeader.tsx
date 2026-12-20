import type { ReactNode } from "react";
import { Copy } from "lucide-react";

import { Button } from "@/components/ui/Button";
import { Surface } from "@/components/ui/Surface";

type GameRoomHeaderProps = {
  roomCode: string;
  onCopyCode: () => void;
  /** Botões à direita: sair, jogar de novo, pular palavra… */
  actions?: ReactNode;
  /** Linha discreta abaixo do código, como tema/nível/tempo. */
  details?: ReactNode;
  /** Conteúdo extra abaixo do código, como turno e relógio do Scrabble. */
  children?: ReactNode;
  className?: string;
};

/**
 * Cabeçalho da sala compartilhado pelos jogos online: código, copiar e ações.
 * Cada jogo acrescenta apenas o que é seu (detalhes da partida ou o relógio).
 */
export const GameRoomHeader = ({
  roomCode,
  onCopyCode,
  actions,
  details,
  children,
  className = "",
}: GameRoomHeaderProps) => (
  <Surface className={`bg-(--surface) shadow-sm ${className}`}>
    <div className="flex items-start justify-between gap-2">
      <div className="min-w-0">
        <p className="text-xs font-black uppercase tracking-widest text-slate-400">
          Room
        </p>
        <div className="flex items-center gap-2">
          <span className="text-2xl font-black tracking-[0.2em] tabular-nums">
            {roomCode}
          </span>
          <Button
            ariaLabel="Copy room code"
            icon={<Copy />}
            onClick={onCopyCode}
            className="size-9! p-1!"
          />
        </div>
        {details && (
          <p className="mt-1 text-xs font-black uppercase tracking-widest text-slate-400">
            {details}
          </p>
        )}
      </div>
      {actions && (
        <div className="flex shrink-0 items-center gap-2">{actions}</div>
      )}
    </div>
    {children}
  </Surface>
);
