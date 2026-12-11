import type { ReactNode } from "react";

import { PlayersPanel, type PlayersPanelPlayer } from "./PlayersPanel";

type GameRoomLayoutProps = {
  players: PlayersPanelPlayer[];
  onRemove?: (player: PlayersPanelPlayer) => void;
  /** Blocos acima do painel de jogadores (HUD, relógio…). */
  sidebarBefore?: ReactNode;
  /** Blocos abaixo do painel de jogadores (resumo da jogada, resultado…). */
  sidebarAfter?: ReactNode;
  sidebarFooter?: ReactNode;
  children: ReactNode;
  className?: string;
  /**
   * Ocupa a altura disponível: a lateral rola sozinha e a mesa recebe uma
   * altura definida, o que permite encaixar tabuleiros quadrados na janela.
   */
  fill?: boolean;
  sidebarClassName?: string;
  contentClassName?: string;
};

/**
 * Grid único das salas online: coluna lateral (cabeçalho, jogadores e resumos)
 * à esquerda e a mesa/jogo à direita. Largura da lateral, gap e o breakpoint em
 * que o layout vira coluna única ficam num só lugar, valendo para todos os jogos.
 */
export const GameRoomLayout = ({
  players,
  onRemove,
  sidebarBefore,
  sidebarAfter,
  sidebarFooter,
  children,
  className = "",
  fill = false,
  sidebarClassName = "",
  contentClassName = "",
}: GameRoomLayoutProps) => (
  <div
    className={`mx-auto grid w-full gap-4 min-[805px]:grid-cols-[15rem_1fr] ${
      fill ? "h-full min-h-0 items-stretch" : "items-start"
    } ${className}`}
  >
    <div
      className={`grid min-w-0 content-start gap-4 ${
        fill ? "min-h-0 overflow-y-auto overscroll-contain pr-1" : ""
      } ${sidebarClassName}`}
    >
      {sidebarBefore}
      <PlayersPanel
        onRemove={onRemove}
        players={players}
        footer={sidebarFooter}
      />
      {sidebarAfter}
    </div>
    <div
      className={`min-w-0 ${fill ? "flex min-h-0 flex-col" : ""} ${contentClassName}`}
    >
      {children}
    </div>
  </div>
);
