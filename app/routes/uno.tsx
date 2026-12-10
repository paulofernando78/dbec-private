import { useEffect, useRef, useState } from "react";
import { Bot, Copy, LogIn, Plus, RefreshCw, UserX, Users, X } from "lucide-react";
import { useNavigate } from "react-router";

import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { PageHeader } from "@/components/content/PageHeader";
import { AccountSummary } from "@/components/layout/AccountSummary";
import { GameRoomEntryCard } from "@/components/games/GameRoomEntryCard";
import { GameHowToPlay } from "@/components/games/GameHowToPlay";
import { notifySessionActivity, useSession } from "@/hooks/useSession";
import { leaveGame } from "@/utils/game-navigation";

type Color = "red" | "yellow" | "green" | "blue" | "wild";
type UnoCard = { id: string; color: Color; value: string };
type Player = {
  id: string;
  name: string;
  role: "teacher" | "student";
  kind: "human" | "bot";
  connected: boolean;
  cardCount: number;
  isCurrent: boolean;
};
type RoomState = {
  type: "room:state";
  status: "lobby" | "playing" | "finished";
  hostId: string;
  winnerId: string | null;
  botCount: number;
  maxBots: number;
  players: Player[];
  game: null | {
    hand: UnoCard[];
    topCard: UnoCard;
    currentColor: Exclude<Color, "wild">;
    currentPlayerId: string;
    direction: 1 | -1;
    drawCount: number;
  };
};
type Session = {
  username: string;
  displayName: string;
  role: "teacher" | "student";
  studentId?: string;
};

const colorStyles: Record<Color, string> = {
  red: "bg-[linear-gradient(145deg,#ef4444_0%,#dc2626_52%,#991b1b_100%)]",
  yellow: "bg-[linear-gradient(145deg,#fde047_0%,#facc15_52%,#ca8a04_100%)]",
  green: "bg-[linear-gradient(145deg,#22c55e_0%,#16a34a_52%,#166534_100%)]",
  blue: "bg-[linear-gradient(145deg,#3b82f6_0%,#2563eb_52%,#1e40af_100%)]",
  wild: "bg-[conic-gradient(from_35deg,#dc2626_0_25%,#eab308_0_50%,#16a34a_0_75%,#2563eb_0)]",
};

const cardLabel = (value: string) =>
  ({ skip: "⊘", reverse: "⇄", draw2: "+2", wild: "W", wild4: "+4" })[value] ?? value;

function CardFaceSymbol({ card }: { card: UnoCard }) {
  const ink = card.color === "yellow" ? "#eab308" : card.color === "green" ? "#16a34a" : card.color === "blue" ? "#0284c7" : "#dc2626";

  if (card.value === "skip") {
    return (
      <span className="relative block size-11 rounded-full border-[0.48rem]" style={{ borderColor: ink }}>
        <span className="absolute left-1/2 top-1/2 h-[0.48rem] w-12 -translate-x-1/2 -translate-y-1/2 -rotate-45 rounded-full" style={{ backgroundColor: ink }} />
      </span>
    );
  }

  if (card.value === "reverse") {
    return (
      <span className="relative block h-12 w-14" style={{ color: ink }}>
        <span className="absolute left-0 top-1 text-[2rem] font-black leading-none">➜</span>
        <span className="absolute bottom-1 right-0 rotate-180 text-[2rem] font-black leading-none">➜</span>
      </span>
    );
  }

  if (card.value === "draw2") {
    return (
      <span className="relative block h-14 w-14">
        <span className="absolute left-1 top-0 h-10 w-7 -rotate-12 rounded-md border-[3px] border-white shadow-[0_2px_3px_rgba(15,23,42,.35)]" style={{ backgroundColor: ink }} />
        <span className="absolute bottom-0 right-1 h-10 w-7 rotate-12 rounded-md border-[3px] border-white shadow-[0_2px_3px_rgba(15,23,42,.35)]" style={{ backgroundColor: ink }} />
      </span>
    );
  }

  if (card.value === "wild" || card.value === "wild4") {
    return (
      <span className="relative block h-14 w-14">
        {card.value === "wild4" && <span className="absolute -top-4 left-1/2 z-10 -translate-x-1/2 text-xl font-black not-italic text-slate-950">+4</span>}
        <span className="absolute inset-1 rotate-45 overflow-hidden rounded-md border-[3px] border-white shadow-[0_2px_4px_rgba(15,23,42,.35)]">
          <span className="absolute inset-0 bg-[conic-gradient(from_0deg,#eab308_0_25%,#16a34a_0_50%,#2563eb_0_75%,#dc2626_0)]" />
        </span>
      </span>
    );
  }

  return <span className="text-[3.4rem] font-black leading-none" style={{ color: ink }}>{card.value}</span>;
}

function PlayingCard({ card, disabled, dimmed, onClick }: { card: UnoCard; disabled?: boolean; dimmed?: boolean; onClick?: () => void }) {
  const label = cardLabel(card.value);
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      aria-label={`${card.color} ${card.value}`}
      className={`group relative h-36 w-24 shrink-0 overflow-hidden rounded-[1rem] border-[5px] border-white p-1 text-white outline outline-1 outline-slate-900/25 shadow-[0_8px_14px_rgba(15,23,42,0.32),inset_0_0_0_2px_rgba(15,23,42,0.2)] transition duration-200 enabled:hover:-translate-y-3 enabled:hover:rotate-1 enabled:hover:shadow-[0_14px_22px_rgba(15,23,42,0.4)] disabled:cursor-not-allowed ${dimmed ? "opacity-45 saturate-50" : ""} ${colorStyles[card.color]}`}
    >
      <span className="pointer-events-none absolute inset-[3px] rounded-[0.65rem] border border-white/45" />
      <span className="absolute left-2 top-1.5 z-10 text-base font-black italic leading-none drop-shadow-[0_1px_1px_rgba(0,0,0,0.65)]">
        {label}
      </span>
      <span className="absolute left-1/2 top-1/2 grid h-[78%] w-[74%] -translate-x-1/2 -translate-y-1/2 -rotate-[28deg] place-items-center rounded-[50%] bg-white shadow-[inset_0_0_0_1px_rgba(15,23,42,.08),0_2px_5px_rgba(15,23,42,.28)]">
        <span className="rotate-[28deg] drop-shadow-[0_2px_0_rgba(15,23,42,0.15)]">
          <CardFaceSymbol card={card} />
        </span>
      </span>
      <span className="absolute bottom-1.5 right-2 z-10 rotate-180 text-base font-black italic leading-none drop-shadow-[0_1px_1px_rgba(0,0,0,0.65)]">
        {label}
      </span>
      <span className="pointer-events-none absolute inset-x-3 top-1 h-5 rounded-full bg-white/20 blur-sm" />
    </button>
  );
}

function CardBack({ disabled, onClick }: { disabled?: boolean; onClick?: () => void }) {
  return (
    <div className="relative h-[9.5rem] w-24 shrink-0">
      <span className="pointer-events-none absolute inset-x-1 bottom-0 top-3 rounded-[1rem] border-[4px] border-slate-200 bg-slate-300 shadow-sm" />
      <span className="pointer-events-none absolute inset-x-0.5 bottom-1 top-2 rounded-[1rem] border-[4px] border-slate-100 bg-slate-200 shadow-sm" />
      <button
        type="button"
        disabled={disabled}
        onClick={onClick}
        aria-label="Draw a card"
        className="group relative z-10 h-36 w-24 overflow-hidden rounded-[1rem] border-[5px] border-white bg-[linear-gradient(145deg,#151515,#020617)] outline outline-1 outline-slate-900/25 shadow-[0_8px_14px_rgba(15,23,42,0.36),inset_0_0_0_1px_rgba(255,255,255,0.12)] transition duration-200 enabled:hover:-translate-y-2 enabled:hover:shadow-[0_14px_22px_rgba(15,23,42,0.44)] disabled:cursor-not-allowed disabled:opacity-60"
      >
        <span className="absolute inset-1 rounded-[0.65rem] border border-white/25 bg-[repeating-linear-gradient(45deg,transparent_0_6px,rgba(255,255,255,0.035)_6px_8px)]" />
        <span className="absolute left-1/2 top-1/2 grid h-[76%] w-[72%] -translate-x-1/2 -translate-y-1/2 -rotate-[28deg] place-items-center rounded-[50%] bg-[linear-gradient(145deg,#ef4444,#b91c1c)] shadow-[0_0_0_2px_#facc15,0_4px_8px_rgba(0,0,0,0.45)]">
          <span className="rotate-[28deg] text-xl font-black italic tracking-[-0.08em] text-yellow-300 drop-shadow-[0_2px_0_#7f1d1d,1px_0_0_#fff,-1px_0_0_#fff]">UNO</span>
        </span>
        <span className="pointer-events-none absolute inset-x-3 top-1 h-5 rounded-full bg-white/10 blur-sm" />
      </button>
    </div>
  );
}

export default function Uno() {
  const navigate = useNavigate();
  const appSession = useSession();
  // Lido antes de qualquer replaceState do jogo apagar o state do histórico.
  const hasPreviousPage = useRef(
    typeof window !== "undefined" &&
      Number((window.history.state as { idx?: number } | null)?.idx ?? 0) > 0,
  ).current;
  const socketRef = useRef<WebSocket | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [roomCode, setRoomCode] = useState("");
  const [room, setRoom] = useState<RoomState | null>(null);
  const [connection, setConnection] = useState<"idle" | "connecting" | "connected">("idle");
  const [error, setError] = useState("");
  const [wildCard, setWildCard] = useState<UnoCard | null>(null);
  const [isRoomClosed, setIsRoomClosed] = useState(false);
  const [roomClosedBy, setRoomClosedBy] = useState("");
  const [disconnectedPlayerName, setDisconnectedPlayerName] = useState("");
  const [isExitConfirmOpen, setIsExitConfirmOpen] = useState(false);
  const [playerToRemove, setPlayerToRemove] = useState<Player | null>(null);
  const [wasRemoved, setWasRemoved] = useState(false);

  useEffect(() => {
    if (location.search) history.replaceState(null, "", "/games/uno");
    fetch("/api/session")
      .then((response) => response.ok ? response.json() : null)
      .then(setSession)
      .catch(() => setError("Sign in to play UNO."));
    return () => socketRef.current?.close();
  }, []);

  useEffect(() => {
    if (connection !== "connected") return;
    const heartbeat = window.setInterval(() => {
      if (document.visibilityState === "visible") notifySessionActivity();
    }, 180_000);
    return () => window.clearInterval(heartbeat);
  }, [connection]);

  const myId = session?.role === "teacher" ? `teacher:${session.username}` : `student:${session?.studentId}`;
  const isHost = room?.hostId === myId;
  const hostName = room?.players.find((player) => player.id === room.hostId)?.name ?? "The room creator";
  const isMyTurn = room?.game?.currentPlayerId === myId;
  const connectedPlayerCount = room?.players.filter((player) => player.connected).length ?? 0;
  // Compatibilidade durante a implantação: um Worker antigo ainda não envia maxBots.
  const maxBots = room?.maxBots ?? 3;
  const botCount = Math.min(room?.botCount ?? 0, maxBots);

  const connect = (code: string) => {
    const normalizedCode = code.trim().toUpperCase();
    if (!/^\d{5}$/.test(normalizedCode)) {
      setError("Enter a valid five-digit room code.");
      return;
    }
    socketRef.current?.close();
    setError("");
    setRoom(null);
    setIsRoomClosed(false);
    setRoomClosedBy("");
    setRoomCode(normalizedCode);
    setConnection("connecting");
    history.replaceState(null, "", `/games/uno?room=${normalizedCode}`);
    const protocol = location.protocol === "https:" ? "wss:" : "ws:";
    const socket = new WebSocket(`${protocol}//${location.host}/api/uno-live?room=${normalizedCode}`);
    socketRef.current = socket;
    socket.addEventListener("open", () => setConnection("connected"));
    socket.addEventListener("message", (event) => {
      notifySessionActivity();
      const message = JSON.parse(event.data);
      if (message.type === "room:state") setRoom(message);
      if (message.type === "error") setError(message.error);
      if (message.type === "room:closed") {
        setRoomClosedBy(
          typeof message.hostName === "string" ? message.hostName : hostName,
        );
        setIsRoomClosed(true);
        setConnection("idle");
      }
      if (
        message.type === "player:left" &&
        typeof message.playerName === "string"
      ) {
        setDisconnectedPlayerName(message.playerName);
      }
      if (message.type === "player:removed") {
        setWasRemoved(true);
        setRoom(null);
        setConnection("idle");
      }
    });
    socket.addEventListener("close", (event) => {
      if (socketRef.current !== socket) return;
      setConnection("idle");
      setRoomCode("");
      history.replaceState(null, "", "/games/uno");
      if (!event.wasClean) setError("Unable to join the room. Check the code and try again.");
    });
    socket.addEventListener("error", () => socket.close());
  };

  const createRoom = async () => {
    setError("");
    const response = await fetch("/api/uno", { method: "POST" });
    const result = await response.json();
    if (!response.ok) {
      setError(result.error ?? "The room could not be created.");
      return;
    }
    connect(result.code);
  };

  const send = (message: object) => {
    if (socketRef.current?.readyState === WebSocket.OPEN) socketRef.current.send(JSON.stringify(message));
  };

  const playCard = (card: UnoCard) => {
    if (card.color === "wild") setWildCard(card);
    else send({ type: "card:play", cardId: card.id });
  };

  const canPlay = (card: UnoCard) => {
    if (!room?.game || !isMyTurn) return false;
    if (card.value === "wild") return true;
    if (card.value === "wild4") return !room.game.hand.some((candidate) => candidate.id !== card.id && candidate.color === room.game?.currentColor);
    return card.color === room.game.currentColor || card.value === room.game.topCard.value;
  };

  const closeGame = () => {
    socketRef.current?.close(1000, "Game closed");
    socketRef.current = null;
    setRoom(null);
    setRoomCode("");
    setConnection("idle");
    setError("");
    setIsRoomClosed(false);
    setRoomClosedBy("");
    setDisconnectedPlayerName("");
    setIsExitConfirmOpen(false);
    setPlayerToRemove(null);
    setWasRemoved(false);
    leaveGame(navigate, hasPreviousPage, appSession?.dashboardPath);
  };

  const returnToUnoLobby = () => {
    socketRef.current?.close(1000, "Return to UNO lobby");
    socketRef.current = null;
    setRoom(null);
    setRoomCode("");
    setConnection("idle");
    setError("");
    setWildCard(null);
    setIsRoomClosed(false);
    setRoomClosedBy("");
    setDisconnectedPlayerName("");
    setIsExitConfirmOpen(false);
    setPlayerToRemove(null);
    setWasRemoved(false);
    history.replaceState(null, "", "/games/uno");
  };

  const isFullscreen = Boolean(room);

  return (
    <div
      className={isFullscreen ? "fixed inset-0 z-100 overflow-y-auto bg-(--background) text-(--text-color)" : ""}
      role={isFullscreen ? "dialog" : undefined}
      aria-modal={isFullscreen ? true : undefined}
      aria-label="UNO online game"
      onPointerMove={notifySessionActivity}
    >
      <div className={isFullscreen ? "mx-auto min-h-full w-full max-w-7xl p-4 sm:p-6" : "mx-auto w-full max-w-7xl"}>
        <PageHeader
          eyebrow="Online classroom game"
          title="UNO"
          showNavigationTrail={false}
          action={
            <Button
              ariaLabel="Close UNO"
              icon={<X />}
              onClick={() => setIsExitConfirmOpen(true)}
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
      {!room ? (
        <div className="mx-auto grid max-w-4xl gap-4 lg:grid-cols-2 lg:items-start">
        <GameHowToPlay
          className="justify-self-center lg:justify-self-end"
          intro="Every player opens this page on their own device."
          steps={[
            "The host creates the room and shares the five-digit code.",
            "Students join with the code and start with seven cards.",
            "The host can add bots to fill the empty seats.",
            "Match the top card by color, number, or symbol.",
            "Skip, Reverse, and +2 change the turn order; Wild lets you pick a color.",
            "Draw a card when you cannot play one.",
            "The first player with no cards left wins.",
          ]}
        />
        <GameRoomEntryCard className="justify-self-center lg:justify-self-start">
          <p className="mb-5 text-slate-500">Create a room and share its code. Each player should open this page on their own device.</p>
          {session && (
            <Button onClick={() => void createRoom()} icon={<Plus />} className="mb-5 w-full!">Create room</Button>
          )}
          <div className="flex gap-2">
            <input
              value={roomCode}
              onChange={(event) => setRoomCode(event.target.value.replace(/\D/g, "").slice(0, 5))}
              onKeyDown={(event) => event.key === "Enter" && connect(roomCode)}
              placeholder="ROOM CODE"
              aria-label="Room code"
              inputMode="numeric"
              pattern="[0-9]*"
              autoComplete="one-time-code"
              className="min-w-0 flex-1 rounded-lg border border-slate-300 bg-white px-[clamp(0.5rem,2vw,1rem)] py-3 text-center text-[clamp(0.75rem,4vw,1.25rem)] font-black uppercase tracking-[clamp(0.08em,1.2vw,0.3em)] text-slate-900"
            />
            <Button onClick={() => connect(roomCode)} icon={<LogIn />}>Join</Button>
          </div>
          {connection === "connecting" && <p className="mt-3 text-sm text-slate-500">Connecting…</p>}
          {error && <p className="mt-3 font-semibold text-red-600">{error}</p>}
        </GameRoomEntryCard>
        </div>
      ) : (
        <div className="space-y-4">
          {room.status !== "lobby" && (
            <Card className="bg-(--surface) shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-black uppercase text-slate-400">Room</p>
                  <div className="flex items-center gap-2">
                    <span className="text-3xl font-black tracking-[0.2em]">{roomCode}</span>
                    <Button ariaLabel="Copy room code" icon={<Copy />} onClick={() => void navigator.clipboard.writeText(roomCode)} className="size-9! p-1!" />
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  {isHost && room.status === "finished" && <Button icon={<RefreshCw />} onClick={() => send({ type: "game:restart" })}>Play again</Button>}
                </div>
              </div>
            </Card>
          )}

          <div className="grid gap-4 lg:grid-cols-[15rem_1fr]">
            <Card className="bg-(--surface) shadow-sm">
              <div className="mb-4 flex items-baseline justify-between gap-2">
                <h2 className="text-lg font-bold">Players</h2>
                <p className="text-xs font-bold uppercase tracking-wide text-slate-400">{room.players.length} players</p>
              </div>
              <ul className="space-y-2">
                {room.players.map((player) => (
                  <li key={player.id} className={`rounded-lg p-2 ${player.isCurrent ? "bg-amber-100 text-slate-900 ring-2 ring-amber-400" : "bg-(--background)"}`}>
                    <div className="flex items-center gap-2">
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          {player.kind === "bot" ? (
                            <Bot className="size-4 shrink-0 text-slate-500" aria-hidden="true" />
                          ) : (
                            <span className={`size-2 shrink-0 rounded-full ${player.connected ? "bg-green-500" : "bg-slate-300"}`} />
                          )}
                          <span className="truncate font-bold">{player.name}{player.id === myId ? " (you)" : ""}</span>
                        </div>
                        <span className="text-xs text-slate-500">
                          {player.kind === "bot" && room.status === "lobby"
                            ? "Bot"
                            : `${player.cardCount} cards${player.cardCount === 1 ? " · UNO!" : ""}`}
                        </span>
                      </div>
                      {isHost && player.id !== myId && (
                        <Button
                          onClick={() => setPlayerToRemove(player)}
                          ariaLabel={`Remove ${player.name} from the room`}
                          icon={<UserX aria-hidden="true" />}
                          className="size-8! p-1! [--button-icon:#dc2626]"
                        />
                      )}
                    </div>
                  </li>
                ))}
              </ul>
              {room.status === "lobby" && (
                <p className="mt-3 text-sm text-slate-500">Waiting for players…</p>
              )}
            </Card>

            <Card
              title={
                room.status === "lobby" ? undefined :
                room.status === "finished" ? "Game over" :
                isMyTurn ? <span className="uno-turn-attention">Your turn</span> :
                `${room.players.find((player) => player.isCurrent)?.name ?? "Player"}'s turn`
              }
              className="flex min-h-[28rem] flex-col bg-emerald-800 text-white shadow-sm"
            >
              {room.status === "lobby" && (
                <div className="grid min-h-80 place-items-center text-center">
                  <div>
                    <Users className="mx-auto mb-4 size-12" />
                    <p className="text-xs font-black uppercase tracking-widest text-emerald-200">Share this code</p>
                    <p className="mt-2 text-6xl font-black tracking-[0.2em] tabular-nums">{roomCode}</p>
                    <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                      <Button icon={<Copy />} onClick={() => void navigator.clipboard.writeText(roomCode)}>Copy code</Button>
                      {isHost && <Button disabled={connectedPlayerCount < 2} onClick={() => send({ type: "game:start" })}>Start game</Button>}
                    </div>
                    {isHost && (
                      <div className="mx-auto mt-6 w-full max-w-xs text-left">
                        <label className="grid gap-1 text-sm font-bold text-emerald-100">
                          Bots in this room
                          <select
                            value={botCount}
                            onChange={(event) => send({ type: "room:configure", botCount: Number(event.target.value) })}
                            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-900"
                          >
                            {Array.from({ length: maxBots + 1 }, (_, count) => (
                              <option key={count} value={count}>{count}</option>
                            ))}
                          </select>
                        </label>
                        <p className="mt-1 text-xs font-semibold text-emerald-200">Bots take the empty seats and play automatically.</p>
                      </div>
                    )}
                    <p className="mt-4 text-emerald-100">{hostName} can start with two or more players.</p>
                  </div>
                </div>
              )}
              {room.game && (
                <>
                  <div className="flex min-h-52 items-center justify-center gap-8">
                    <CardBack disabled={!isMyTurn || room.status !== "playing"} onClick={() => send({ type: "card:draw" })} />
                    <div className="relative">
                      <PlayingCard card={room.game.topCard} disabled />
                      {room.game.topCard.color === "wild" && <span className={`absolute -bottom-3 left-1/2 h-5 w-12 -translate-x-1/2 rounded-full border-2 border-white ${colorStyles[room.game.currentColor]}`} />}
                    </div>
                  </div>
                  <div className="mt-5 flex gap-2 overflow-x-auto px-2 pb-4 pt-4">
                    {room.game.hand.map((card) => {
                      const isDisabled = room.status !== "playing" || !canPlay(card);
                      return <PlayingCard key={card.id} card={card} disabled={isDisabled} dimmed={isDisabled} onClick={() => playCard(card)} />;
                    })}
                  </div>
                </>
              )}
              {room.status === "finished" && <div className="mt-auto rounded-xl bg-white/15 p-5 text-center text-2xl font-black">{room.players.find((player) => player.id === room.winnerId)?.name} wins! 🎉</div>}
              {error && <p className="mt-3 rounded-lg bg-red-950/60 p-3 font-semibold text-white">{error}</p>}
            </Card>
          </div>
        </div>
      )}

      {wildCard && (
        <div className="fixed inset-0 z-110 grid place-items-center bg-black/70 p-4" role="dialog" aria-modal="true" aria-label="Choose a color">
          <div className="w-full max-w-sm rounded-2xl bg-white p-6 text-center text-slate-900 shadow-2xl">
            <h2 className="text-2xl font-black">Choose a color</h2>
            <div className="mt-5 grid grid-cols-2 gap-3">
              {(["red", "yellow", "green", "blue"] as const).map((color) => <button key={color} type="button" onClick={() => { send({ type: "card:play", cardId: wildCard.id, color }); setWildCard(null); }} className={`h-24 rounded-xl border-4 border-white font-black uppercase text-white shadow-lg ${colorStyles[color]}`}>{color}</button>)}
            </div>
            <Button onClick={() => setWildCard(null)} className="mt-4">Cancel</Button>
          </div>
        </div>
      )}
      {isRoomClosed && (
        <div
          className="fixed inset-0 z-120 grid place-items-center bg-black/75 p-4 backdrop-blur-sm"
          role="alertdialog"
          aria-modal="true"
          aria-labelledby="uno-room-closed-title"
        >
          <div className="w-full max-w-md rounded-2xl bg-white p-6 text-center text-slate-900 shadow-2xl">
            <div className="mx-auto grid size-14 place-items-center rounded-full bg-red-100 text-red-600">
              <X className="size-8" />
            </div>
            <h2 id="uno-room-closed-title" className="mt-4 text-2xl font-black">
              Game disconnected
            </h2>
            <p className="mt-2 text-slate-500">
              <strong className="font-bold text-slate-900">{roomClosedBy || "The host"}</strong> disconnected and the UNO room was closed.
            </p>
            <Button onClick={returnToUnoLobby} className="mt-6 w-full!">
              Back to UNO
            </Button>
          </div>
        </div>
      )}
      {disconnectedPlayerName && !isRoomClosed && (
        <div
          className="fixed inset-0 z-120 grid place-items-center bg-black/75 p-4 backdrop-blur-sm"
          role="alertdialog"
          aria-modal="true"
          aria-labelledby="uno-player-disconnected-title"
          aria-describedby="uno-player-disconnected-description"
        >
          <div className="w-full max-w-sm rounded-3xl bg-white p-7 text-center text-slate-900 shadow-[0_24px_80px_rgba(0,0,0,0.35)] ring-1 ring-black/5">
            <div className="mx-auto grid size-14 place-items-center rounded-2xl bg-amber-50 text-amber-600">
              <UserX className="size-7" aria-hidden="true" />
            </div>
            <h2 id="uno-player-disconnected-title" className="mt-5 text-2xl font-black">
              Player disconnected
            </h2>
            <p id="uno-player-disconnected-description" className="mx-auto mt-3 max-w-xs text-sm leading-6 text-slate-500">
              <strong className="font-bold text-slate-900">{disconnectedPlayerName}</strong> was disconnected from the room.
            </p>
            <Button
              onClick={() => setDisconnectedPlayerName("")}
              className="mt-7 w-full!"
            >
              Continue
            </Button>
          </div>
        </div>
      )}
      {playerToRemove && !isRoomClosed && (
        <div
          className="fixed inset-0 z-120 grid place-items-center bg-black/75 p-4 backdrop-blur-sm"
          role="alertdialog"
          aria-modal="true"
          aria-labelledby="uno-remove-player-title"
          aria-describedby="uno-remove-player-description"
        >
          <div className="w-full max-w-sm rounded-3xl bg-white p-7 text-center text-slate-900 shadow-[0_24px_80px_rgba(0,0,0,0.35)] ring-1 ring-black/5">
            <div className="mx-auto grid size-14 place-items-center rounded-2xl bg-red-50 text-red-600">
              <UserX className="size-7" aria-hidden="true" />
            </div>
            <h2 id="uno-remove-player-title" className="mt-5 text-2xl font-black">
              Remove player?
            </h2>
            <p id="uno-remove-player-description" className="mx-auto mt-3 max-w-xs text-sm leading-6 text-slate-500">
              <strong className="font-bold text-slate-900">{playerToRemove.name}</strong> will leave the room and their cards will return to the draw pile.
            </p>
            <div className="mt-7 grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setPlayerToRemove(null)}
                className="h-12 cursor-pointer rounded-xl border border-slate-300 bg-white px-4 font-bold text-slate-700 shadow-sm transition hover:bg-slate-50 active:scale-[0.98]"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  send({ type: "player:remove", playerId: playerToRemove.id });
                  setPlayerToRemove(null);
                }}
                className="h-12 cursor-pointer rounded-xl bg-red-600 px-4 font-bold text-white shadow-lg shadow-red-600/25 transition hover:bg-red-700 active:scale-[0.98]"
              >
                Remove
              </button>
            </div>
          </div>
        </div>
      )}
      {wasRemoved && (
        <div
          className="fixed inset-0 z-130 grid place-items-center bg-black/75 p-4 backdrop-blur-sm"
          role="alertdialog"
          aria-modal="true"
          aria-labelledby="uno-removed-title"
        >
          <div className="w-full max-w-sm rounded-3xl bg-white p-7 text-center text-slate-900 shadow-[0_24px_80px_rgba(0,0,0,0.35)] ring-1 ring-black/5">
            <div className="mx-auto grid size-14 place-items-center rounded-2xl bg-red-50 text-red-600">
              <UserX className="size-7" aria-hidden="true" />
            </div>
            <h2 id="uno-removed-title" className="mt-5 text-2xl font-black">
              Removed from room
            </h2>
            <p className="mx-auto mt-3 max-w-xs text-sm leading-6 text-slate-500">
              The teacher removed you from this UNO room.
            </p>
            <Button onClick={closeGame} className="mt-7 w-full!">
              Return to dashboard
            </Button>
          </div>
        </div>
      )}
      {isExitConfirmOpen && !isRoomClosed && (
        <div
          className="fixed inset-0 z-120 grid place-items-center bg-black/75 p-4 backdrop-blur-sm"
          role="alertdialog"
          aria-modal="true"
          aria-labelledby="uno-exit-confirm-title"
          aria-describedby="uno-exit-confirm-description"
        >
          <div className="w-full max-w-sm rounded-3xl bg-white p-7 text-center text-slate-900 shadow-[0_24px_80px_rgba(0,0,0,0.35)] ring-1 ring-black/5">
            <h2 id="uno-exit-confirm-title" className="text-2xl font-black">
              Leave the room?
            </h2>
            <p id="uno-exit-confirm-description" className="mx-auto mt-3 max-w-xs text-sm leading-6 text-slate-500">
              {isHost
                ? "Leaving will close the room for every player."
                : "You will leave the game and your cards will be removed."}
            </p>
            <div className="mt-7 grid grid-cols-2 gap-3">
              <Button
                onClick={() => setIsExitConfirmOpen(false)}
                className="w-full!"
              >
                Stay
              </Button>
              <Button
                onClick={closeGame}
                className="w-full! [--button-border:#b91c1c] [--button-inner-end:#ef4444] [--button-inner-start:#dc2626] [--button-outer-end:#b91c1c] [--button-outer-start:#ef4444] [--button-text:#fff]"
              >
                {isHost ? "Close room" : "Leave room"}
              </Button>
            </div>
          </div>
        </div>
      )}
      </div>
    </div>
  );
}
