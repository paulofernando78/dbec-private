import { useRef, useState } from "react";
import { X } from "lucide-react";
import { useNavigate } from "react-router";

import { PageHeader } from "@/components/content/PageHeader";
import { Button } from "@/components/ui/Button";
import { Surface } from "@/components/ui/Surface";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";
import { notifySessionActivity } from "@/hooks/useSession";
import { leaveGame } from "@/utils/game-navigation";

import { ScrabbleGame } from "./ScrabbleGame";
import { ScrabbleLobby } from "./ScrabbleLobby";
import { useScrabbleLexicon } from "./useScrabbleLexicon";
import { useScrabbleRoom } from "./useScrabbleRoom";
import type { ScrabbleSession } from "./types";

type ScrabblePageProps = {
  session: ScrabbleSession | null | undefined;
};

export function ScrabblePage({ session }: ScrabblePageProps) {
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
  } = useScrabbleRoom(session);
  const { lexicon, error: lexiconError } = useScrabbleLexicon(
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
      className={
        isFullscreen
          ? "fixed inset-0 z-100 overflow-y-auto overscroll-contain bg-(--white) text-(--text-color) mb-"
          : ""
      }
      role={isFullscreen ? "dialog" : undefined}
      aria-modal={isFullscreen ? true : undefined}
      aria-label="Scrabble online game"
      onPointerMove={notifySessionActivity}
    >
      <div
        className={
          isFullscreen
            ? "mx-auto flex h-dvh w-full max-w-7xl flex-col p-3 sm:p-4"
            : "mx-auto w-full max-w-7xl"
        }
      >
        {/* Dentro da partida o cabeçalho é uma faixa curta: cada pixel que ele devolve vai para o tabuleiro, que precisa caber junto com o rack. */}
        {isFullscreen ? (
          <div className="mb-3 flex shrink-0 items-center justify-between gap-3 rounded-xl border border-gray-300 bg-white py-1.5 pl-4 pr-1.5 shadow-sm">
            <div className="min-w-0">
              <p className="truncate text-[0.65rem] font-black uppercase tracking-wider text-slate-500">
                Online classroom game
              </p>
              <h1 className="truncate text-xl font-black leading-tight">
                Scrabble
              </h1>
            </div>
            <Button
              ariaLabel="Close Scrabble"
              icon={<X />}
              onClick={requestClose}
              className="size-10! shrink-0 p-1!"
            />
          </div>
        ) : (
          <PageHeader
            eyebrow="Online classroom game"
            title="Scrabble"
            showNavigationTrail={false}
            action={
              <Button
                ariaLabel="Close Scrabble"
                icon={<X />}
                onClick={requestClose}
                className="size-11! p-1!"
              />
            }
          />
        )}

        {room && connection === "reconnecting" && (
          <Surface className="mb-3 shrink-0 bg-amber-50! text-center shadow-sm">
            <p role="status" className="text-sm font-bold text-amber-900">
              Connection lost. Reconnecting…
            </p>
          </Surface>
        )}

        {isRoomClosed || wasRemoved ? (
          <Surface className="mx-auto max-w-md bg-(--surface) text-center shadow-sm">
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
          </Surface>
        ) : !room || room.status === "lobby" ? (
          <ScrabbleLobby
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
          <div className="flex min-h-0 flex-1 flex-col">
            <ScrabbleGame
              room={room}
              myId={myId}
              roomCode={roomCode}
              lexicon={lexicon}
              lexiconError={lexiconError}
              error={error}
              isHost={isHost}
              send={send}
              onLeave={requestClose}
            />
          </div>
        )}

        {isExitConfirmOpen && (
          <ConfirmDialog
            title="Leave the room?"
            description={
              closesRoomOnLeave
                ? "Leaving now closes the room for every player."
                : isHost
                  ? "You will leave the game. The room stays open for the other players."
                  : "You will leave the game. Your tiles stay in the room, so you can rejoin with the code."
            }
            cancelLabel="Stay"
            confirmLabel={closesRoomOnLeave ? "Close room" : "Leave game"}
            onCancel={() => setIsExitConfirmOpen(false)}
            onConfirm={closePage}
          />
        )}
      </div>
    </div>
  );
}
