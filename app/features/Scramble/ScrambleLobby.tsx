import { useState } from "react";
import {
  Bot,
  Copy,
  LogIn,
  Play,
  Plus,
  Users,
} from "lucide-react";

import { AccountSummary } from "@/components/layout/AccountSummary";
import { GameRoomEntryCard } from "@/components/games/GameRoomEntryCard";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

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
  createRoom: (botCount: number, botLevel: string) => Promise<void>;
  connect: (code: string) => void;
  send: (message: object) => void;
  leave: () => void;
};

const levelOptions = [
  { value: "easy", label: "Easy" },
  { value: "medium", label: "Medium" },
  { value: "hard", label: "Hard" },
];

const selectClassName =
  "w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-900";

export function ScrambleLobby({
  session,
  room,
  roomCode,
  connection,
  error,
  isHost,
  createRoom,
  connect,
  send,
  leave,
}: ScrambleLobbyProps) {
  const [joinCode, setJoinCode] = useState("");
  const [botCount, setBotCount] = useState(1);
  const [botLevel, setBotLevel] = useState("medium");

  if (!room) {
    return (
      <div className="mx-auto grid w-full max-w-5xl gap-4 lg:grid-cols-2">
        <GameRoomEntryCard>
          <p className="mb-4 text-sm text-slate-500">
            Create a room, choose how many bots join and share the
            five-digit code with your class.
          </p>

          {session && (
            <AccountSummary
              name={session.displayName}
              role={session.role}
              online
              subtitle={session.role === "student" ? "Full access" : "Teacher"}
            />
          )}

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <label className="grid gap-1 text-sm font-bold text-slate-700">
              Bots
              <select
                className={selectClassName}
                value={botCount}
                onChange={(event) => setBotCount(Number(event.target.value))}
              >
                {[0, 1, 2, 3].map((count) => (
                  <option key={count} value={count}>
                    {count}
                  </option>
                ))}
              </select>
            </label>
            <label className="grid gap-1 text-sm font-bold text-slate-700">
              Bot level
              <select
                className={selectClassName}
                value={botLevel}
                onChange={(event) => setBotLevel(event.target.value)}
              >
                {levelOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <Button
            className="mt-4 w-full!"
            fullWidth
            icon={<Plus />}
            disabled={!session}
            onClick={() => void createRoom(botCount, botLevel)}
          >
            Create room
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

          {!session && (
            <p className="mt-3 text-sm font-semibold text-amber-700">
              Sign in to create or join a room.
            </p>
          )}
          {connection === "connecting" && (
            <p className="mt-3 text-sm text-slate-500">Connecting…</p>
          )}
          {error && (
            <p className="mt-3 font-semibold text-red-600">{error}</p>
          )}
        </GameRoomEntryCard>

        <Card className="bg-(--surface) shadow-sm">
          <div className="flex items-center gap-3">
            <Users className="size-8 text-slate-400" />
            <div>
              <h2 className="text-xl font-black">How it works</h2>
              <p className="text-sm text-slate-500">
                Every player opens this page on their own device.
              </p>
            </div>
          </div>
          <ul className="mt-4 space-y-2 text-sm text-slate-600">
            <li>1. The host creates the room and chooses the bots.</li>
            <li>2. Students join with the five-digit code.</li>
            <li>3. The host starts when at least two seats are filled.</li>
            <li>4. Words are validated against the competitive word list.</li>
          </ul>
        </Card>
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
  const canStart =
    isHost && room.players.length >= 2 && everyoneConnected;

  return (
    <div className="mx-auto grid w-full max-w-6xl gap-4 lg:grid-cols-[18rem_1fr]">
      <Card className="bg-(--surface) shadow-sm">
        <div className="flex items-baseline justify-between gap-2">
          <h2 className="text-lg font-bold">Players</h2>
          <p className="text-xs font-bold uppercase tracking-wide text-slate-400">
            {room.players.length}/{room.maxPlayers}
          </p>
        </div>

        <ul className="mt-3 space-y-2">
          {room.players.map((player) => (
            <li
              key={player.id}
              className={`rounded-lg p-2 ${
                player.isCurrent
                  ? "bg-amber-100 text-slate-900 ring-2 ring-amber-400"
                  : "bg-(--background)"
              }`}
            >
              <div className="flex items-center gap-2">
                {player.kind === "bot" ? (
                  <Bot className="size-4 text-slate-500" />
                ) : (
                  <Users className="size-4 text-slate-500" />
                )}
                <span className="min-w-0 flex-1 truncate font-bold">
                  {player.name}
                  {player.id === room.hostId ? " (host)" : ""}
                </span>
              </div>
              <p className="mt-1 text-xs text-slate-500">
                {player.kind === "bot"
                  ? `${player.botLevel ?? room.botLevel} bot`
                  : player.connected
                    ? "Online"
                    : "Offline"}
              </p>
            </li>
          ))}
        </ul>

        <Button
          className="mt-4 w-full!"
          fullWidth
          variant="reset"
          onClick={leave}
        >
          Leave room
        </Button>
      </Card>

      <Card className="bg-emerald-800 text-white shadow-sm">
        <div className="grid min-h-80 place-items-center text-center">
          <div className="w-full max-w-md">
            <Users className="mx-auto mb-4 size-12 text-emerald-200" />
            <p className="text-xs font-black uppercase tracking-widest text-emerald-200">
              Share this code
            </p>
            <p className="mt-2 text-6xl font-black tracking-[0.2em] tabular-nums">
              {roomCode}
            </p>

            <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
              <Button
                icon={<Copy />}
                onClick={() => void navigator.clipboard.writeText(roomCode)}
              >
                Copy code
              </Button>
              {isHost && (
                <Button
                  icon={<Play />}
                  disabled={!canStart}
                  onClick={() => send({ type: "game:start" })}
                >
                  Start game
                </Button>
              )}
            </div>

            {isHost && (
              <div className="mx-auto mt-6 grid w-full max-w-sm gap-3 text-left">
                <label className="grid gap-1 text-sm font-bold text-emerald-100">
                  Bots in this room
                  <select
                    className={selectClassName}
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
                <label className="grid gap-1 text-sm font-bold text-emerald-100">
                  Bot level
                  <select
                    className={selectClassName}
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
                </label>
              </div>
            )}

            {isHost ? (
              <p className="mt-4 text-emerald-100">
                {canStart
                  ? "You can start when everyone is online."
                  : "Add a player or a bot to start."}
              </p>
            ) : (
              <p className="mt-4 text-emerald-100">
                Waiting for the host to start…
              </p>
            )}
            {error && (
              <p className="mt-3 rounded-lg bg-red-950/60 p-3 font-semibold text-white">
                {error}
              </p>
            )}
          </div>
        </div>
      </Card>
    </div>
  );
}
