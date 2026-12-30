import { PageHeader } from "@/components/content/PageHeader";
import { Button } from "@/components/ui/Button";
import { Surface } from "@/components/ui/Surface";
import { notifySessionActivity } from "@/hooks/useSession";

import { ScrabbleGame } from "./ScrabbleGame";
import { ScrabbleLobby } from "./ScrabbleLobby";
import { useScrabbleLexicon } from "./useScrabbleLexicon";
import { useScrabbleRoom } from "./useScrabbleRoom";
import type { ScrabbleSession } from "./types";

type ScrabblePageProps = {
  session: ScrabbleSession | null | undefined;
};

export function ScrabblePage({ session }: ScrabblePageProps) {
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

  const isFullscreen = Boolean(room);
  // Dentro da partida o cabeçalho grande da página sai no mobile: a mesa (tabuleiro
  // + rack) precisa caber na tela sem rolar, e o HUD da sala já fica no menu.
  const isInGame = Boolean(room) && room?.status !== "lobby";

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
        <div className={isInGame ? "max-[804px]:hidden" : ""}>
          <PageHeader
            eyebrow="Online classroom game"
            title="Scrabble"
            showNavigationTrail={false}
          />
        </div>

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
              onLeave={leave}
            />
          </div>
        )}

      </div>
    </div>
  );
}
