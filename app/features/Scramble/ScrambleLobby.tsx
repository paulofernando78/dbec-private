import { useState } from "react";
import { LogIn, Plus } from "lucide-react";

import { GameHowToPlay } from "@/components/games/GameHowToPlay";
import { GameLobbyCard, gameSelectClassName } from "@/components/games/GameLobbyCard";
import { GameRoomEntryCard } from "@/components/games/GameRoomEntryCard";
import { GameRoomLayout } from "@/components/games/GameRoomLayout";
import { type PlayersPanelPlayer } from "@/components/games/PlayersPanel";
import { RemovePlayerDialog } from "@/components/games/RemovePlayerDialog";
import { Button } from "@/components/ui/Button";

import type {
  ScrambleConnection,
  ScrambleRoomView,
  ScrambleSession,
} from "./types";

type ScrambleLobbyProps = {
  session: ScrambleSession | null | undefined;
  room: ScrambleRoomView | null;
  roomCode: string;
  connection: ScrambleConnection;
  error: string;
  isHost: boolean;
  isCreating: boolean;
  myId: string;
  createRoom: () => Promise<void>;
  connect: (code: string) => void;
  send: (message: object) => void;
  leave: () => void;
};

const levelOptions = [
  { value: "easy", label: "Easy" },
  { value: "medium", label: "Medium" },
  { value: "hard", label: "Hard" },
];

export function ScrambleLobby({
  session,
  room,
  roomCode,
  connection,
  error,
  isHost,
  isCreating,
  myId,
  createRoom,
  connect,
  send,
  leave,
}: ScrambleLobbyProps) {
  const [joinCode, setJoinCode] = useState("");
  const [playerToRemove, setPlayerToRemove] =
    useState<PlayersPanelPlayer | null>(null);
  const isDevPreview = import.meta.env.DEV;

  if (!room) {
    return (
      <div className="mx-auto grid gap-4 justify-center lg:grid-cols-2">
        <GameHowToPlay
          className="justify-self-end"
          intro="Every player opens this page on their own device."
          steps={[
            "The host creates the room and shares the code.",
            "Students join with the five-digit code.",
            "The host adds bots to fill the empty seats.",
            "Words are validated against the course dictionary.",
          ]}
        />
        <GameRoomEntryCard className="w-fit justify-self-center lg:justify-self-start">
          <p className="mb-4 text-sm text-slate-500">
            Create a room and share the five-digit code with your class. Add
            bots to the room after the students arrive.
          </p>

          <Button
            className="mt-4 w-full!"
            fullWidth
            icon={<Plus />}
            disabled={(!session && !isDevPreview) || isCreating}
            onClick={() => void createRoom()}
          >
            {isCreating ? "Creating…" : "Create room"}
          </Button>

          <div className="mt-4 flex gap-2">
            <input
              value={joinCode}
              onChange={(event) =>
                setJoinCode(event.target.value.replace(/\D/g, "").slice(0, 5))
              }
              onKeyDown={(event) => {
                if (event.key === "Enter") connect(joinCode);
              }}
              placeholder="ROOM CODE"
              aria-label="Room code"
              inputMode="numeric"
              pattern="[0-9]*"
              autoComplete="one-time-code"
              className="min-w-0 flex-1 rounded-lg border border-slate-300 bg-white px-3 py-3 text-center text-lg font-black tracking-[0.25em] text-slate-900"
            />
            <Button
              icon={<LogIn />}
              disabled={!session}
              onClick={() => connect(joinCode)}
            >
              Join
            </Button>
          </div>

          {!session && !isDevPreview && (
            <p className="mt-3 text-sm font-semibold text-amber-700">
              Sign in to create or join a room.
            </p>
          )}
          {connection === "connecting" && (
            <p className="mt-3 text-sm text-slate-500">Connecting…</p>
          )}
          {error && <p className="mt-3 font-semibold text-red-600">{error}</p>}
        </GameRoomEntryCard>
      </div>
    );
  }

  const humanCount = room.players.filter(
    (player) => player.kind === "human",
  ).length;
  const maxBots = Math.max(0, room.maxPlayers - humanCount);
  const everyoneConnected = room.players
    .filter((player) => player.kind === "human")
    .every((player) => player.connected);
  const canStart = isHost && room.players.length >= 2 && everyoneConnected;

  return (
    <>
      <GameRoomLayout
        countLabel={`${room.players.length} players`}
        onRemove={isHost ? (player) => setPlayerToRemove(player) : undefined}
        players={room.players.map((player) => ({
          id: player.id,
          name: player.name,
          isYou: player.id === myId,
          isCurrent: player.isCurrent,
          isBot: player.kind === "bot",
          connected: player.connected,
          detail:
            player.kind === "bot"
              ? `${player.botLevel ?? room.botLevel} bot`
              : player.connected
                ? "Online"
                : "Offline",
        }))}
        sidebarFooter={
          <Button
            className="mt-4 w-full!"
            fullWidth
            variant="reset"
            onClick={leave}
          >
            Leave room
          </Button>
        }
      >
        <GameLobbyCard
          roomCode={roomCode}
          canStart={canStart}
          onStart={isHost ? () => send({ type: "game:start" }) : undefined}
          config={
            isHost ? (
              <>
                <label className="grid gap-1 text-sm font-bold text-slate-900">
                  Bots in this room
                  <select
                    className={gameSelectClassName}
                    value={Math.min(room.botCount, maxBots)}
                    onChange={(event) =>
                      send({
                        type: "room:configure",
                        botCount: Number(event.target.value),
                        botLevel: room.botLevel,
                      })
                    }
                  >
                    {Array.from({ length: maxBots + 1 }, (_, count) => (
                      <option key={count} value={count}>
                        {count}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="grid gap-1 text-sm font-bold text-slate-900">
                  Difficulty
                  <select
                    className={gameSelectClassName}
                    value={room.botLevel}
                    onChange={(event) =>
                      send({
                        type: "room:configure",
                        botCount: room.botCount,
                        botLevel: event.target.value,
                      })
                    }
                  >
                    {levelOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                  <span className="text-xs font-semibold text-slate-500">
                    {room.turnSeconds} seconds per turn
                  </span>
                </label>
              </>
            ) : undefined
          }
          hint={
            isHost
              ? canStart
                ? "You can start when everyone is online."
                : "Add a player or a bot to start."
              : `Waiting for the host to start… (${room.turnSeconds}s per turn)`
          }
          error={error || undefined}
        />
      </GameRoomLayout>
      {playerToRemove && (
        <RemovePlayerDialog
          playerName={playerToRemove.name}
          onCancel={() => setPlayerToRemove(null)}
          onConfirm={() => {
            send({ type: "player:remove", playerId: playerToRemove.id });
            setPlayerToRemove(null);
          }}
        />
      )}
    </>
  );
}
