import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

import { ScrambleGame } from "./ScrambleGame";
import { ScrambleLobby } from "./ScrambleLobby";
import { useScrambleLexicon } from "./useScrambleLexicon";
import { useScrambleRoom } from "./useScrambleRoom";
import type { ScrambleSession } from "./types";

type ScramblePageProps = {
  session: ScrambleSession | null | undefined;
};

export function ScramblePage({ session }: ScramblePageProps) {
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

  if (isRoomClosed || wasRemoved) {
    return (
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
    );
  }

  if (!room || room.status === "lobby") {
    return (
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
    );
  }

  return (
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
  );
}
