import { useRef, useState } from "react";
import { X } from "lucide-react";
import { useNavigate } from "react-router";

import { AccountSummary } from "@/components/layout/AccountSummary";
import { PageHeader } from "@/components/content/PageHeader";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Modal } from "@/components/ui/Modal";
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
  const [isExitConfirmOpen, setIsExitConfirmOpen] = useState(false);
  const {
    myId,
    room,
    roomCode,
    connection,
    error,
    isRoomClosed,
    closedBy,
    wasRemoved,
    isCreating,
    connect,
    createRoom,
    send,
    leave,
  } = useScrambleRoom(session);
  const { lexicon, error: lexiconError } = useScrambleLexicon(
    Boolean(room?.status === "playing" || room?.status === "finished"),
  );

  const isHost = room?.hostId === myId;
  const closesRoomOnLeave = isHost && room?.status === "lobby";

  const closePage = () => {
    leave();
    leaveGame(navigate, hasPreviousPage, session?.dashboardPath);
  };

  // Sem sala não há o que perder: o X fecha direto. Com sala, confirmar evita que um clique errado destrua a partida (ou a sala inteira, quando é o host).
  const requestClose = () => {
    if (!room) {
      closePage();
      return;
    }
    setIsExitConfirmOpen(true);
  };

  const isFullscreen = Boolean(room);

  return (
    <div
      className={isFullscreen ? "fixed inset-0 z-100 overflow-y-auto bg-(--background) text-(--text-color)" : ""}
      role={isFullscreen ? "dialog" : undefined}
      aria-modal={isFullscreen ? true : undefined}
      aria-label="Scramble online game"
      onPointerMove={notifySessionActivity}
    >
      <div className={isFullscreen ? "mx-auto min-h-full w-full max-w-7xl p-4 sm:p-6" : "mx-auto w-full max-w-7xl"}>
        <PageHeader
          eyebrow="Online classroom game"
          title="Scramble"
          showNavigationTrail={false}
          action={
            <Button
              ariaLabel="Close Scramble"
              icon={<X />}
              onClick={requestClose}
              className="size-11! p-1!"
            />
          }
        />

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

        {room && connection === "reconnecting" && (
          <Card className="mb-4 bg-amber-50 text-center shadow-sm">
            <p role="status" className="text-sm font-bold text-amber-900">
              Connection lost. Reconnecting…
            </p>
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
            isHost={isHost}
            isCreating={isCreating}
            myId={myId}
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
            isHost={isHost}
            send={send}
            onLeave={leave}
          />
        )}

        {isExitConfirmOpen && (
          <Modal
            title="Leave the room?"
            subtitle={
              closesRoomOnLeave
                ? "Leaving now closes the room for every player."
                : isHost
                  ? "You will leave the game. The room stays open for the other players."
                  : "You will leave the game. Your tiles stay in the room, so you can rejoin with the code."
            }
            onClose={() => setIsExitConfirmOpen(false)}
            className="max-w-sm"
          >
            <div className="grid grid-cols-2 gap-3">
              <Button fullWidth onClick={() => setIsExitConfirmOpen(false)}>
                Stay
              </Button>
              <Button fullWidth onClick={closePage}>
                {closesRoomOnLeave ? "Close room" : "Leave game"}
              </Button>
            </div>
          </Modal>
        )}
      </div>
    </div>
  );
}
