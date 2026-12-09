import { useRef } from "react";
import { X } from "lucide-react";
import { useNavigate } from "react-router";

import { AccountSummary } from "@/components/layout/AccountSummary";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { notifySessionActivity } from "@/hooks/useSession";
import { leaveGame } from "@/utils/game-navigation";

import { ScrambleGame } from "./ScrambleGame";
import { ScrambleLobby } from "./ScrambleLobby";
import { useScrambleLexicon } from "./useScrambleLexicon";
import { useScrambleRoom } from "./useScrambleRoom";
import type { ScrambleSession } from "./types";

type ScramblePageProps = {
  session: ScrambleSession | null | undefined;
};

export function ScramblePage({ session }: ScramblePageProps) {
  const navigate = useNavigate();
  // Lido antes de qualquer replaceState do jogo apagar o state do histórico.
  const hasPreviousPage = useRef(
    typeof window !== "undefined" &&
      Number((window.history.state as { idx?: number } | null)?.idx ?? 0) > 0,
  ).current;
  const {
    myId,
    room,
    roomCode,
    connection,
    error,
    isRoomClosed,
    closedBy,
    wasRemoved,
    connect,
    createRoom,
    send,
    leave,
  } = useScrambleRoom(session);
  const { lexicon, error: lexiconError } = useScrambleLexicon(
    Boolean(room?.status === "playing" || room?.status === "finished"),
  );

  const closePage = () => {
    leave();
    leaveGame(navigate, hasPreviousPage, session?.dashboardPath);
  };

  return (
    <div
      className="fixed inset-0 z-100 overflow-y-auto bg-(--background) text-(--text-color)"
      role="dialog"
      aria-modal="true"
      aria-label="Scramble online game"
      onPointerMove={notifySessionActivity}
    >
      <div className="mx-auto min-h-full w-full max-w-7xl p-4 sm:p-6">
        <Card className="mb-4 shadow-sm">
          <header className="flex items-center justify-between">
            <div>
              <p className="text-xs font-black uppercase tracking-widest text-slate-400">
                Online classroom game
              </p>
              <h1 className="text-4xl font-black">Scramble</h1>
            </div>
            <Button
              ariaLabel="Close Scramble"
              icon={<X />}
              onClick={closePage}
              className="size-11! p-1!"
            />
          </header>
        </Card>

        {session && (
          <Card className="mb-4 shadow-sm">
            <AccountSummary
              name={session.displayName}
              role={session.role}
              online
              subtitle={session.role === "student" ? "Full access" : "Teacher"}
            />
          </Card>
        )}

        {isRoomClosed || wasRemoved ? (
          <Card className="mx-auto max-w-md bg-(--surface) text-center shadow-sm">
            <h2 className="text-2xl font-black">
              {isRoomClosed ? "Room closed" : "Removed from the room"}
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              {isRoomClosed
                ? `${closedBy || "The host"} closed the room.`
                : "The host removed you from the room."}
            </p>
            <Button className="mt-4" onClick={leave}>
              Back to lobby
            </Button>
          </Card>
        ) : !room || room.status === "lobby" ? (
          <ScrambleLobby
            session={session}
            room={room}
            roomCode={roomCode}
            connection={connection}
            error={error}
            isHost={room?.hostId === myId}
            createRoom={createRoom}
            connect={connect}
            send={send}
            leave={leave}
          />
        ) : (
          <ScrambleGame
            room={room}
            myId={myId}
            roomCode={roomCode}
            lexicon={lexicon}
            lexiconError={lexiconError}
            error={error}
            isHost={room.hostId === myId}
            send={send}
            onLeave={leave}
          />
        )}
      </div>
    </div>
  );
}
