import type { ReactNode } from "react";

import { Button } from "@/components/ui/Button";
import { PlayersPanel, type PlayersPanelPlayer } from "./PlayersPanel";

type GameRoomLayoutProps = {
  players: PlayersPanelPlayer[];
  onRemove?: (player: PlayersPanelPlayer) => void;
  /** Ação compartilhada para sair da sala, no topo da coluna lateral. */
  onLeave: () => void;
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
  /** Abaixo do breakpoint de coluna única, deixa os blocos da lateral em grade (ex.: jogadores à esquerda, resumos à direita). */
  sidebarMobileGrid?: boolean;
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
  onLeave,
  sidebarBefore,
  sidebarAfter,
  sidebarFooter,
  children,
  className = "",
  fill = false,
  sidebarMobileGrid = false,
  sidebarClassName = "",
  contentClassName = "",
}: GameRoomLayoutProps) => (
  <div
    className={`mx-auto grid w-full gap-4 grid-cols-[15rem_1fr] max-[804px]:grid-cols-1 ${
      fill
        ? "h-full min-h-0 items-stretch"
        : "items-start"
    } ${className}`}
  >
    <div
      className={`grid min-w-0 content-start gap-4 ${
        fill
          ? "min-h-0 overflow-y-auto overscroll-contain pr-1 max-[804px]:min-h-56"
          : ""
      } ${
        sidebarMobileGrid
          ? "max-[804px]:grid-cols-2 max-[804px]:items-start max-[529px]:grid-cols-1"
          : ""
      } ${sidebarClassName}`}
    >
      {sidebarMobileGrid ? (
        <>
          <Button
            className="w-full! max-[804px]:col-span-full"
            fullWidth
            variant="reset"
            onClick={onLeave}
          >
            Leave room
          </Button>
          <div className="max-[804px]:col-span-full">{sidebarBefore}</div>
          <PlayersPanel
            onRemove={onRemove}
            players={players}
            footer={sidebarFooter}
          />
          <div className="grid content-start gap-4">{sidebarAfter}</div>
        </>
      ) : (
        <>
          <Button
            className="w-full!"
            fullWidth
            variant="reset"
            onClick={onLeave}
          >
            Leave room
          </Button>
          {sidebarBefore}
          <PlayersPanel
            onRemove={onRemove}
            players={players}
            footer={sidebarFooter}
          />
          {sidebarAfter}
        </>
      )}
    </div>
    <div
      className={`min-w-0 ${fill ? "flex min-h-0 flex-col" : ""} ${contentClassName}`}
    >
      {children}
    </div>
  </div>
);
