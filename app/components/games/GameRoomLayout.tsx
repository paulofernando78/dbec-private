import type { ReactNode } from "react";

import { PlayersPanel, type PlayersPanelPlayer } from "./PlayersPanel";

type GameRoomLayoutProps = {
  players: PlayersPanelPlayer[];
  countLabel: string;
  onRemove?: (player: PlayersPanelPlayer) => void;
  /** Blocos acima do painel de jogadores (HUD, relógio…). */
  sidebarBefore?: ReactNode;
  /** Blocos abaixo do painel de jogadores (resumo da jogada, resultado…). */
  sidebarAfter?: ReactNode;
  sidebarFooter?: ReactNode;
  children: ReactNode;
  className?: string;
};

/**
 * Grid único das salas online: coluna lateral (cabeçalho, jogadores e resumos)
 * à esquerda e a mesa/jogo à direita. Largura da lateral, gap e o breakpoint em
 * que o layout vira coluna única ficam num só lugar, valendo para todos os jogos.
 */
export const GameRoomLayout = ({
  players,
  countLabel,
  onRemove,
  sidebarBefore,
  sidebarAfter,
  sidebarFooter,
  children,
  className = "",
}: GameRoomLayoutProps) => (
  <div
    className={`mx-auto grid w-full items-start gap-4 min-[805px]:grid-cols-[15rem_1fr] ${className}`}
  >
    <div className="grid min-w-0 content-start gap-4">
      {sidebarBefore}
      <PlayersPanel
        countLabel={countLabel}
        onRemove={onRemove}
        players={players}
        footer={sidebarFooter}
      />
      {sidebarAfter}
    </div>
    {children}
  </div>
);
