import { useState, type ReactNode } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

import { Button } from "@/components/ui/Button";
import { LeaveGameDialog } from "./LeaveGameDialog";
import { PlayersPanel, type PlayersPanelPlayer } from "./PlayersPanel";

type GameRoomLayoutProps = {
  players: PlayersPanelPlayer[];
  onRemove?: (player: PlayersPanelPlayer) => void;
  /** Ação compartilhada para sair da sala, no topo da coluna lateral. */
  onLeave: () => void;
  /** Quem criou a sala recebe o aviso de que ela será fechada para todos. */
  isHost: boolean;
  /** Esconde a confirmação quando a sala já foi fechada (ex.: pelo host). */
  hideLeaveDialog?: boolean;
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
  /**
   * Abaixo do breakpoint de coluna única, esconde os blocos da lateral atrás de
   * um botão (fechado por padrão) para a mesa ficar visível na tela sem rolar.
   */
  collapsibleSidebar?: boolean;
  /** Classes extras do painel de jogadores (ex.: borda padrão dos cartões). */
  playersClassName?: string;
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
  isHost,
  hideLeaveDialog = false,
  sidebarBefore,
  sidebarAfter,
  sidebarFooter,
  children,
  className = "",
  fill = false,
  sidebarMobileGrid = false,
  collapsibleSidebar = false,
  playersClassName = "",
  sidebarClassName = "",
  contentClassName = "",
}: GameRoomLayoutProps) => {
  const [isLeaveConfirmOpen, setIsLeaveConfirmOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  // No mobile a lateral fica recolhida: o conteúdo só some no layout de coluna
  // única, então no desktop a coluna continua inteira.
  const isSidebarCollapsed = collapsibleSidebar && !isSidebarOpen;
  const collapsedClasses = isSidebarCollapsed ? "max-[804px]:hidden" : "";
  const sidebarToggle = collapsibleSidebar ? (
    <div className="hidden max-[804px]:block">
      <Button
        ariaLabel={isSidebarOpen ? "Hide game info" : "Show game info"}
        ariaExpanded={isSidebarOpen}
        icon={
          isSidebarOpen ? (
            <ChevronUp aria-hidden="true" />
          ) : (
            <ChevronDown aria-hidden="true" />
          )
        }
        onClick={() => setIsSidebarOpen((open) => !open)}
      >
        Game info
      </Button>
    </div>
  ) : null;
  const leaveRoomButton = (
    <div className="min-w-0 flex-1">
      <Button
        className="w-full!"
        fullWidth
        variant="reset"
        onClick={() => setIsLeaveConfirmOpen(true)}
      >
        Leave room
      </Button>
    </div>
  );

  return (
    <>
      <div
        className={`mx-auto grid w-full gap-4 grid-cols-[15rem_1fr] max-[804px]:grid-cols-1 ${
          fill
            ? "h-full min-h-0 items-stretch"
            : "items-start"
        } ${isSidebarCollapsed ? "max-[804px]:gap-2" : ""} ${
          collapsibleSidebar ? "max-[804px]:content-start" : ""
        } ${className}`}
      >
        <div
          className={`grid min-w-0 content-start gap-4 ${
            fill
              ? `min-h-0 overflow-y-auto overscroll-contain pr-1 ${
                  isSidebarCollapsed
                    ? "max-[804px]:min-h-0"
                    : "max-[804px]:min-h-56"
                }`
              : ""
          } ${
            sidebarMobileGrid
              ? "max-[804px]:grid-cols-2 max-[804px]:items-start max-[529px]:grid-cols-1"
              : ""
          } ${sidebarClassName}`}
        >
          {sidebarMobileGrid ? (
            <>
              <div className="flex items-center gap-2 max-[804px]:col-span-full">
                {leaveRoomButton}
                {sidebarToggle}
              </div>
              <div className={`max-[804px]:col-span-full ${collapsedClasses}`}>
                {sidebarBefore}
              </div>
              <PlayersPanel
                className={`${playersClassName} ${collapsedClasses}`}
                onRemove={onRemove}
                players={players}
                footer={sidebarFooter}
              />
              <div className={`grid content-start gap-4 ${collapsedClasses}`}>
                {sidebarAfter}
              </div>
            </>
          ) : (
            <>
              <div className="flex items-center gap-2">
                {leaveRoomButton}
                {sidebarToggle}
              </div>
              {sidebarBefore && (
                <div className={`contents ${collapsedClasses}`}>
                  {sidebarBefore}
                </div>
              )}
              <PlayersPanel
                className={`${playersClassName} ${collapsedClasses}`}
                onRemove={onRemove}
                players={players}
                footer={sidebarFooter}
              />
              {sidebarAfter && (
                <div className={`contents ${collapsedClasses}`}>
                  {sidebarAfter}
                </div>
              )}
            </>
          )}
        </div>
        <div
          className={`min-w-0 ${fill ? "flex min-h-0 flex-col" : ""} ${contentClassName}`}
        >
          {children}
        </div>
      </div>
      {isLeaveConfirmOpen && !hideLeaveDialog && (
        <LeaveGameDialog
          isHost={isHost}
          onCancel={() => setIsLeaveConfirmOpen(false)}
          onConfirm={() => {
            setIsLeaveConfirmOpen(false);
            onLeave();
          }}
        />
      )}
    </>
  );
};
