import type { ReactNode } from "react";
import { Bot, UserX } from "lucide-react";

import { Button } from "@/components/ui/Button";
import { Surface } from "@/components/ui/Surface";

export type PlayersPanelPlayer = {
  id: string;
  name: string;
  isYou?: boolean;
  isCurrent?: boolean;
  isBot?: boolean;
  connected?: boolean;
  detail: ReactNode;
  /** O host não pode remover jogadores que o servidor mantém na sala. */
  removable?: boolean;
};

type PlayersListProps = {
  players: PlayersPanelPlayer[];
  onRemove?: (player: PlayersPanelPlayer) => void;
};

type PlayersPanelProps = PlayersListProps & {
  footer?: ReactNode;
  className?: string;
};

export const PlayersList = ({ players, onRemove }: PlayersListProps) => (
  <ul className="space-y-2">
    {players.map((player) => {
      const canRemove =
        Boolean(onRemove) && !player.isYou && player.removable !== false;

      return (
        <li
          key={player.id}
          className={`rounded-lg p-2 ${
            player.isCurrent
              ? "bg-amber-100 text-slate-900 ring-2 ring-amber-400"
              : "bg-(--white)"
          }`}
        >
          <div className="flex items-cente gap-2">
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                {player.isBot ? (
                  <Bot className="size-4 shrink-0 text-slate-500" aria-hidden="true" />
                ) : (
                  <span
                    className={`size-2 shrink-0 rounded-full ${
                      player.connected ? "bg-green-500" : "bg-slate-300"
                    }`}
                    aria-hidden="true"
                  />
                )}
                <span className="truncate font-bold">
                  {player.name}
                  {player.isYou ? " (you)" : ""}
                </span>
              </div>
              <span className="text-xs text-slate-500">{player.detail}</span>
            </div>
            {canRemove && (
              <Button
                onClick={() => onRemove?.(player)}
                ariaLabel={`Remove ${player.name} from the room`}
                icon={<UserX aria-hidden="true" />}
                className="[--button-icon:#dc2626]"
              />
            )}
          </div>
        </li>
      );
    })}
  </ul>
);

export const PlayersPanel = ({
  players,
  onRemove,
  footer,
  className = "",
}: PlayersPanelProps) => (
  <Surface className={`bg-(--surface) shadow-sm ${className}`}>
    <div className="mb-4 flex items-baseline justify-between gap-2">
      <h2 className="text-lg font-bold">Players</h2>
      <p className="text-xs font-bold uppercase tracking-wide text-slate-400">
        {players.filter((player) => !player.isBot && player.connected).length}{" "}
        online
      </p>
    </div>
    <PlayersList players={players} onRemove={onRemove} />
    {footer}
  </Surface>
);
