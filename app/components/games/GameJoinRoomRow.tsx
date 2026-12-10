import { LogIn } from "lucide-react";

import { Button } from "@/components/ui/Button";

interface GameJoinRoomRowProps {
  roomCode: string;
  onRoomCodeChange: (roomCode: string) => void;
  onJoin: () => void;
  disabled?: boolean;
  className?: string;
}

/**
 * Linha do código da sala + Join, compartilhada pelos três jogos online.
 * O input já aceita apenas cinco dígitos e o Enter entra na sala.
 */
export function GameJoinRoomRow({
  roomCode,
  onRoomCodeChange,
  onJoin,
  disabled,
  className,
}: GameJoinRoomRowProps) {
  return (
    <div className={`flex gap-2${className ? ` ${className}` : ""}`}>
      <input
        value={roomCode}
        onChange={(event) =>
          onRoomCodeChange(event.target.value.replace(/\D/g, "").slice(0, 5))
        }
        onKeyDown={(event) => {
          if (event.key === "Enter") onJoin();
        }}
        placeholder="ROOM CODE"
        aria-label="Room code"
        inputMode="numeric"
        pattern="[0-9]*"
        autoComplete="one-time-code"
        className="min-w-0 flex-1 rounded-lg border border-slate-300 bg-white px-[clamp(0.5rem,2vw,1rem)] py-3 text-center text-[clamp(0.75rem,4vw,1.25rem)] font-black uppercase tracking-[clamp(0.08em,1.2vw,0.3em)] text-slate-900"
      />
      <Button icon={<LogIn />} disabled={disabled} onClick={onJoin}>
        Join
      </Button>
    </div>
  );
}
