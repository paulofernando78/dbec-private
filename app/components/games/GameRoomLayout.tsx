import type { ReactNode } from "react";

import { PlayersPanel, type PlayersPanelPlayer } from "./PlayersPanel";

type GameRoomLayoutProps = {
  players: PlayersPanelPlayer[];
  countLabel: string;
  onRemove?: (player: PlayersPanelPlayer) => void;
  sidebarFooter?: ReactNode;
  children: ReactNode;
  className?: string;
};

/**
 * Grid único das salas online: painel de jogadores à esquerda e mesa (ou card do lobby) à direita. Largura, breakpoint e espaçamento ficam num só lugar, e qualquer ajuste vale para todos os jogos de uma vez.
 */
export const GameRoomLayout = ({
  players,
  countLabel,
  onRemove,
  sidebarFooter,
  children,
  className = "",
}: GameRoomLayoutProps) => (
  <div
    className={`mx-auto grid w-full max-w-6xl gap-4 sm:grid-cols-[15rem_1fr] ${className}`}
  >
    <PlayersPanel
      countLabel={countLabel}
      onRemove={onRemove}
      players={players}
      footer={sidebarFooter}
    />
    {children}
  </div>
);
