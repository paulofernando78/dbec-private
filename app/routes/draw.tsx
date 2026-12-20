import { useEffect, useRef, useState } from "react";
import {
  BookOpenText,
  Brush,
  Eraser,
  PaintBucket,
  Minus,
  Square,
  Circle,
  Paintbrush,
  Plus,
  Redo2,
  Send,
  SkipForward,
  Undo2,
  X,
} from "lucide-react";
import { useNavigate } from "react-router";

import { PageHeader } from "@/components/content/PageHeader";
import { GameHowToPlay } from "@/components/games/GameHowToPlay";
import { GameField, GameSelect } from "@/components/games/GameField";
import { GameJoinRoomRow } from "@/components/games/GameJoinRoomRow";
import { GameLobbyCard } from "@/components/games/GameLobbyCard";
import { GameRoomEntryCard } from "@/components/games/GameRoomEntryCard";
import { GameRoomHeader } from "@/components/games/GameRoomHeader";
import { GameRoomLayout } from "@/components/games/GameRoomLayout";
import { type PlayersPanelPlayer } from "@/components/games/PlayersPanel";
import { RemovePlayerDialog } from "@/components/games/RemovePlayerDialog";
import {
  CANVAS_HEIGHT,
  CANVAS_WIDTH,
  compactStrokePoints,
  renderDrawing,
  type DrawOperation,
  type Point,
  type DrawTool,
  type ShapeTool,
} from "@/components/games/drawing-operations";
import { Button } from "@/components/ui/Button";
import { Surface } from "@/components/ui/Surface";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";
import { Modal } from "@/components/ui/Modal";
import { DictionaryWordCard } from "@/features/Dictionary/DictionaryWordCard";
import themes from "@/data/content/games/draw-and-guess/themes.json";
import { notifySessionActivity, useSession } from "@/hooks/useSession";
import {
  loadDictionaryWord,
  type DictionaryDefinition,
} from "@/utils/loadDictionaryWord";
import { leaveGame } from "@/utils/game-navigation";
import { DateTimeCard } from "@/components/content/DateTimeCard";

type Stroke = Extract<DrawOperation, { tool: "brush" | "eraser" | ShapeTool }>;
const isShapeTool = (tool: string): tool is ShapeTool => ["line", "rectangle", "ellipse"].includes(tool);
type Difficulty = "a1" | "a2" | "b1" | "b2" | "c1";
const difficulties: {
  id: Difficulty;
  label: string;
}[] = [
  { id: "a1", label: "A1 - Beginner" },
  { id: "a2", label: "A2 - Elementary" },
  { id: "b1", label: "B1 - Intermediate" },
  { id: "b2", label: "B2 - Upper Intermediate" },
  { id: "c1", label: "C1 - Advanced" },
];
// 60 segundos é o padrão do Gartic.
const timerOptions = [30, 45, 60, 90, 120];
const defaultTimerSeconds = 60;
type Player = { id: string; name: string; connected: boolean; score: number };
type Room = {
  type: "room:state";
  status: "lobby" | "playing" | "round-end" | "finished";
  themeId: string;
  difficulty: Difficulty;
  hostId: string;
  players: Player[];
  round: number;
  drawerId: string | null;
  word: string | null;
  wordLength: number;
  hint: string | null;
  strokes: DrawOperation[];
  guesses: {
    playerId: string;
    name: string;
    guess: string;
    correct: boolean;
  }[];
  draft: DrawOperation | null;
  canUndo: boolean;
  canRedo: boolean;
  revealedWord: string | null;
  timerSeconds: number;
  roundEndsAt: number | null;
  nextRoundAt: number | null;
  now: number;
};
type Session = {
  username: string;
  displayName: string;
  role: "teacher" | "student";
  studentId?: string;
};

const colors = [
  "#1e293b",
  "#6b7280",
  "#ef4444",
  "#f97316",
  "#eab308",
  "#84cc16",
  "#22c55e",
  "#14b8a6",
  "#3b82f6",
  "#a855f7",
  "#ec4899",
  "#92400e",
];

const toolCursor = (tool: DrawTool) => {
  if (isShapeTool(tool)) return "crosshair";
  const icon =
    tool === "brush"
      ? '<path d="M21 3 9 15m-2 2-3 3-1-1 3-4 2 2Z"/>'
      : tool === "eraser"
        ? '<path d="m20 12-8 8H6l-3-3a2 2 0 0 1 0-3l9-9a2 2 0 0 1 3 0l5 5a2 2 0 0 1 0 2Z"/>'
        : '<path d="m4 14 9-9 6 6-9 9-6-6Zm13-2h4m-2-2v4"/>';
  return `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="white" stroke="#1e293b" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${icon}</svg>`)}") 2 22, crosshair`;
};

export default function DrawAndGuess() {
  const navigate = useNavigate();
  const appSession = useSession();
  // Lido antes de qualquer replaceState do jogo apagar o state do histórico.
  const hasPreviousPage = useRef(
    typeof window !== "undefined" &&
      Number((window.history.state as { idx?: number } | null)?.idx ?? 0) > 0,
  ).current;
  const socketRef = useRef<WebSocket | null>(null);
  const drawingRef = useRef<Stroke | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [roomCode, setRoomCode] = useState("");
  const [themeId, setThemeId] = useState(themes[0].id);
  const [difficulty, setDifficulty] = useState<Difficulty>("a1");
  // 0 significa sem cronómetro; o servidor recebe sempre este número.
  const [timerSeconds, setTimerSeconds] = useState(defaultTimerSeconds);
  const [room, setRoom] = useState<Room | null>(null);
  const [clock, setClock] = useState(() => Date.now());
  const serverOffsetRef = useRef(0);
  const [connection, setConnection] = useState("idle");
  const [error, setError] = useState("");
  const [guess, setGuess] = useState("");
  const [color, setColor] = useState(colors[0]);
  const [width, setWidth] = useState(5);
  const [tool, setTool] = useState<DrawTool>("brush");
  const [filled, setFilled] = useState(false);
  const [draft, setDraft] = useState<Stroke | null>(null);
  const [playerToRemove, setPlayerToRemove] = useState<PlayersPanelPlayer | null>(null);
  const [isExitConfirmOpen, setIsExitConfirmOpen] = useState(false);
  const [wasRemoved, setWasRemoved] = useState(false);
  // Dicionário aberto pelo desenhista: a palavra em foco, o estado da busca e a
  // entrada encontrada (ou null quando a palavra não está no banco).
  const [dictionaryLookup, setDictionaryLookup] = useState<{
    word: string;
    status: "loading" | "ready" | "missing";
    entry: DictionaryDefinition | null;
  } | null>(null);
  // Quantos pontos do traço atual já foram enviados e quando foi o último envio
  // do preview ao vivo.
  const sentPointsRef = useRef(0);
  const lastDraftSendRef = useRef(0);

  const isDevPreview = import.meta.env.DEV;
  const previewSession =
    isDevPreview && !session
      ? { username: "local", displayName: "me", role: "teacher" as const }
      : null;
  const activeSession = session ?? previewSession;
  const myId = activeSession
    ? activeSession.role === "teacher"
      ? `teacher:${activeSession.username}`
      : `student:${activeSession.studentId}`
    : "";
  const isHost = room?.hostId === myId;
  const isDrawer = room?.drawerId === myId;
  const drawerName =
    room?.players.find((player) => player.id === room.drawerId)?.name ??
    "Player";
  const selectedTheme = themes.find(
    (theme) => theme.id === (room?.themeId ?? themeId),
  );
  const selectedDifficulty = difficulties.find(
    (level) => level.id === (room?.difficulty ?? difficulty),
  );
  // Tema, nível e tempo aparecem no card de espera durante o lobby e no
  // cabeçalho da sala quando a partida começa.
  const roomDetails = `${selectedTheme?.label} · ${selectedDifficulty?.label} · ${
    (room?.timerSeconds ?? 0) > 0 ? `${room?.timerSeconds}s` : "No time"
  }`;
  // Quem desenha usa o traço local (mais recente); os demais usam o preview transmitido pelo servidor enquanto o dedo/mouse ainda está na tela.
  const liveDraft = isDrawer ? draft : (room?.draft ?? null);
  const onlineCount =
    room?.players.filter((player) => player.connected).length ?? 0;

  useEffect(() => {
    if (canvasRef.current)
      renderDrawing(canvasRef.current, [
        ...(room?.strokes ?? []),
        ...(liveDraft ? [liveDraft] : []),
      ]);
  }, [room?.strokes, liveDraft, room?.status]);

  useEffect(() => {
    fetch("/api/session")
      .then((response) => (response.ok ? response.json() : null))
      .then(setSession)
      .catch(() => setError("Sign in to play."));
    return () => socketRef.current?.close();
  }, []);

  // O servidor manda o próprio relógio em cada estado; assim a barra continua
  // certa mesmo com o relógio do navegador alguns segundos adiantado/atrasado.
  useEffect(() => {
    if (room?.now) serverOffsetRef.current = room.now - Date.now();
  }, [room?.now]);

  useEffect(() => {
    if (!room?.roundEndsAt && !room?.nextRoundAt) return;
    setClock(Date.now());
    const interval = window.setInterval(() => setClock(Date.now()), 250);
    return () => window.clearInterval(interval);
  }, [room?.roundEndsAt, room?.nextRoundAt]);

  const roundRemainingMs = room?.roundEndsAt
    ? Math.max(0, room.roundEndsAt - (clock + serverOffsetRef.current))
    : 0;
  const roundSecondsLeft = Math.ceil(roundRemainingMs / 1000);
  const roundProgress = room?.timerSeconds
    ? Math.max(
        0,
        Math.min(100, (roundRemainingMs / (room.timerSeconds * 1000)) * 100),
      )
    : 0;
  const timerColor =
    roundProgress > 50
      ? "bg-green-500"
      : roundProgress > 20
        ? "bg-amber-400"
        : "bg-red-500";
  const nextRoundInMs = room?.nextRoundAt
    ? Math.max(0, room.nextRoundAt - (clock + serverOffsetRef.current))
    : 0;
  const nextRoundInSeconds = Math.ceil(nextRoundInMs / 1000);

  function send(message: object) {
    if (socketRef.current?.readyState === WebSocket.OPEN)
      socketRef.current.send(JSON.stringify(message));
  }

  function leave() {
    socketRef.current?.close(1000, "Left room");
    socketRef.current = null;
    setRoom(null);
    setRoomCode("");
    setConnection("idle");
    setPlayerToRemove(null);
    setIsExitConfirmOpen(false);
    setWasRemoved(false);
    history.replaceState(null, "", "/games/draw");
  }

  // Sem sala não há o que perder: o X fecha direto. Com sala, confirmar evita
  // que um clique errado destrua a partida (ou a sala inteira, quando é o host).
  function requestClose() {
    if (!room) {
      closePage();
      return;
    }
    setIsExitConfirmOpen(true);
  }

  function closePage() {
    leave();
    leaveGame(navigate, hasPreviousPage, appSession?.dashboardPath);
  }

  function connect(code: string, options?: { socket?: WebSocket }) {
    if (!/^\d{5}$/.test(code)) {
      setError("Enter a valid five-digit room code.");
      return;
    }
    socketRef.current?.close();
    setError("");
    setConnection("connecting");
    setWasRemoved(false);
    setRoomCode(code);
    history.replaceState(null, "", `/games/draw?room=${code}`);
    const socket = options?.socket ?? new WebSocket(
      `${location.protocol === "https:" ? "wss:" : "ws:"}//${location.host}/api/draw-live?room=${code}`,
    );
    socketRef.current = socket;
    socket.addEventListener("open", () => setConnection("connected"));
    socket.addEventListener("message", (event) => {
      notifySessionActivity();
      const message = JSON.parse(event.data);
      if (message.type === "room:state") setRoom(message);
      if (message.type === "error") setError(message.error);
      if (message.type === "room:closed") {
        setError("The host closed the room.");
        setRoom(null);
      }
      if (message.type === "player:removed") {
        setWasRemoved(true);
        setRoom(null);
        setRoomCode("");
        setConnection("idle");
        socketRef.current = null;
        history.replaceState(null, "", "/games/draw");
        socket.close();
      }
    });
    socket.addEventListener("close", (event) => {
      if (socketRef.current !== socket) return;
      setConnection("idle");
      if (!event.wasClean) setError("Could not connect. Check the room code.");
    });
  }

  async function createRoom() {
    setError("");
    if (isDevPreview) {
      const { createDrawPreviewSocket } = await import("@/utils/dev-room-preview");
      connect("12345", {
        socket: createDrawPreviewSocket({
          id: myId,
          name: activeSession?.displayName ?? "me",
          themeId,
          difficulty,
          timerSeconds,
        }),
      });
      return;
    }
    try {
      const response = await fetch("/api/draw", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          themeId,
          difficulty,
          timerSeconds,
        }),
      });
      const result = await response.json();
      if (!response.ok)
        throw new Error(result.error ?? "The room could not be created.");
      connect(result.code);
    } catch (cause) {
      setError(
        cause instanceof Error
          ? cause.message
          : "The room could not be created.",
      );
    }
  }

  function pointFromEvent(event: React.PointerEvent<HTMLCanvasElement>): Point {
    const rect = canvasRef.current!.getBoundingClientRect();
    return [
      Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width)),
      Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height)),
    ];
  }

  function startStroke(event: React.PointerEvent<HTMLCanvasElement>) {
    if (!isDrawer || room?.status !== "playing") return;
    if (tool === "bucket") {
      send({
        type: "draw:stroke",
        stroke: { tool, point: pointFromEvent(event), color },
      });
      return;
    }
    event.currentTarget.setPointerCapture(event.pointerId);
    const point = pointFromEvent(event);
    drawingRef.current = {
      tool,
      points: [point, point],
      color,
      width: tool === "eraser" ? 24 : width,
      ...(isShapeTool(tool) ? { filled: tool !== "line" && filled } : {}),
    };
    setDraft({ ...drawingRef.current });
    sentPointsRef.current = drawingRef.current.points.length;
    lastDraftSendRef.current = performance.now();
    send({ type: "draw:draft-start", stroke: drawingRef.current });
  }

  function moveStroke(event: React.PointerEvent<HTMLCanvasElement>) {
    const stroke = drawingRef.current;
    if (!stroke) return;
    const point = pointFromEvent(event);
    if (isShapeTool(stroke.tool)) stroke.points[1] = point;
    else stroke.points.push(point);
    setDraft({ ...stroke, points: [...stroke.points] });

    // Envia o preview em lotes: o outro lado vê o traço crescer enquanto o dedo/mouse ainda está na tela, sem uma mensagem por pixel.
    const now = performance.now();
    if (now - lastDraftSendRef.current < 60) return;
    lastDraftSendRef.current = now;
    if (isShapeTool(stroke.tool)) {
      send({ type: "draw:draft-shape", end: point });
      return;
    }
    const unsent = stroke.points.slice(sentPointsRef.current);
    if (!unsent.length) return;
    sentPointsRef.current = stroke.points.length;
    send({ type: "draw:draft-points", points: unsent });
  }

  function openDictionary(word: string | null) {
    if (!word) return;
    setDictionaryLookup({ word, status: "loading", entry: null });
    loadDictionaryWord(word)
      .then((entry) => {
        setDictionaryLookup((current) =>
          current?.word === word
            ? { word, status: entry ? "ready" : "missing", entry }
            : current,
        );
      })
      .catch(() => {
        setDictionaryLookup((current) =>
          current?.word === word
            ? { word, status: "missing", entry: null }
            : current,
        );
      });
  }

  function finishStroke(event?: React.PointerEvent<HTMLCanvasElement>) {
    const stroke = drawingRef.current;
    if (!stroke) return;
    if (isShapeTool(stroke.tool) && event?.type === "pointerup") {
      stroke.points[1] = pointFromEvent(event);
    }
    const unsent = isShapeTool(stroke.tool) ? [] : stroke.points.slice(sentPointsRef.current);
    if (unsent.length) send({ type: "draw:draft-points", points: unsent });
    send({
      type: "draw:stroke",
      stroke: {
        ...stroke,
        points: compactStrokePoints(stroke.points),
      },
    });
    drawingRef.current = null;
    sentPointsRef.current = 0;
    lastDraftSendRef.current = 0;
    setDraft(null);
  }

  const isFullscreen = Boolean(room);

  return (
    <div
      className={isFullscreen ? "fixed inset-0 z-100 overflow-y-auto bg-(--white) text-(--text-color)" : ""}
      role={isFullscreen ? "dialog" : undefined}
      aria-modal={isFullscreen ? true : undefined}
      aria-label="Draw and guess online game"
      onPointerMove={notifySessionActivity}
    >
      <div className={isFullscreen ? "mx-auto min-h-full w-full max-w-7xl p-4" : "mx-auto w-full max-w-7xl"}>
        <PageHeader
          eyebrow="Online classroom game"
          title="Draw & Guess"
          showNavigationTrail={false}
          action={
            <Button
              ariaLabel="Close game"
              icon={<X />}
              onClick={requestClose}
            />
          }
        />
        {session && (
          <Surface className="flex justify-end mb-4 shadow-sm">
            <DateTimeCard />
          </Surface>
        )}
        {wasRemoved ? (
          <Surface className="mx-auto max-w-md bg-(--surface) text-center shadow-sm">
            <h2 className="text-2xl font-black">Removed from the room</h2>
            <p className="mt-2 text-sm text-slate-500">
              The host removed you from the room.
            </p>
            <Button className="mt-4" onClick={leave}>
              Back to lobby
            </Button>
          </Surface>
        ) : !room ? (
          <div className="mx-auto grid max-w-4xl gap-4 lg:grid-cols-2 lg:items-start">
          <GameHowToPlay
            className="justify-self-center lg:justify-self-end"
            intro="Every player opens this page on their own device."
            steps={[
              "The host creates the room with a theme, level, and timer.",
              "Students join with the five-digit code.",
              "One player draws the English word while the others guess.",
              "A correct guess earns 10 points, and the drawer earns 5.",
              "The round ends when the timer runs out or someone guesses.",
            ]}
          />
          <GameRoomEntryCard
            className="mx-auto lg:mx-0"
            description="Choose a theme and level, create a room, and share its code. Players draw and guess English words on their own devices."
            error={error || undefined}
          >
            <div className="space-y-4">
              <GameField label="Theme" htmlFor="draw-theme">
                <GameSelect
                  id="draw-theme"
                  value={themeId}
                  onChange={setThemeId}
                >
                  {themes.map((theme) => (
                    <option key={theme.id} value={theme.id}>
                      {theme.label}
                    </option>
                  ))}
                </GameSelect>
              </GameField>
              <GameField label="Level" htmlFor="draw-level">
                <GameSelect
                  id="draw-level"
                  value={difficulty}
                  onChange={(value) => setDifficulty(value as Difficulty)}
                >
                  {difficulties.map((level) => (
                    <option key={level.id} value={level.id}>
                      {level.label}
                    </option>
                  ))}
                </GameSelect>
              </GameField>
              <GameField label="Time" htmlFor="draw-time">
                <GameSelect
                  id="draw-time"
                  value={timerSeconds}
                  onChange={(value) => setTimerSeconds(Number(value))}
                >
                  <option value={0}>No time</option>
                  {timerOptions.map((seconds) => (
                    <option key={seconds} value={seconds}>
                      {seconds} seconds
                    </option>
                  ))}
                </GameSelect>
              </GameField>
              {(session || isDevPreview) && (
                <Button
                  onClick={() => void createRoom()}
                  icon={<Plus />}
                  fullWidth
                >
                  Create room
                </Button>
              )}
              <GameJoinRoomRow
                roomCode={roomCode}
                onRoomCodeChange={setRoomCode}
                onJoin={() => connect(roomCode)}
              />
              {connection === "connecting" && (
                <p className="text-sm text-slate-500">Connecting…</p>
              )}
            </div>
          </GameRoomEntryCard>
          </div>
        ) : (
          <div className="space-y-4">
            {room.status !== "lobby" && (
              <GameRoomHeader
                roomCode={roomCode}
                details={roomDetails}
                onCopyCode={() => void navigator.clipboard.writeText(roomCode)}
                actions={
                  isHost && room.status === "round-end" ? (
                    <Button onClick={() => send({ type: "game:next" })}>
                      Next word
                    </Button>
                  ) : undefined
                }
              />
            )}
            <GameRoomLayout
              onRemove={
                isHost ? (player) => setPlayerToRemove(player) : undefined
              }
              players={room.players.map((player) => ({
                id: player.id,
                name: player.name,
                isYou: player.id === myId,
                isCurrent: player.id === room.drawerId,
                connected: player.connected,
                detail: `${player.score} points${
                  player.id === room.drawerId ? " · drawing" : ""
                }${player.connected ? "" : " · offline"}`,
              }))}
              sidebarFooter={
                room.status === "lobby" ? (
                  <p className="mt-3 text-sm text-slate-500">
                    Waiting for players…
                  </p>
                ) : undefined
              }
            >
              {room.status === "lobby" ? (
                <GameLobbyCard
                  roomCode={roomCode}
                  canStart={onlineCount >= 2}
                  onStart={
                    isHost ? () => send({ type: "game:start" }) : undefined
                  }
                  details={roomDetails}
                  hint="Start with two or more players."
                  error={error || undefined}
                />
              ) : (
                <Surface
                  title={
                    room.status === "playing"
                      ? `Round ${room.round} · ${drawerName} is drawing`
                      : room.status === "finished"
                        ? "Game over"
                        : "Round complete"
                  }
                  className="min-h-112 bg-(--surface) shadow-sm"
                >
                  <div className="space-y-3">
                    {room.status === "playing" && (
                      <div
                        className={`rounded-xl border p-4 ${isDrawer ? "border-blue-300 bg-blue-50 text-blue-950" : "border-slate-200 bg-slate-50 text-slate-900"}`}
                      >
                        <div className="flex flex-wrap items-center justify-center gap-3">
                          <div className="min-w-0 flex-1 text-center">
                            <p className="text-sm font-bold uppercase tracking-widest">
                              {isDrawer
                                ? "Your word — draw this"
                                : `Guess the word · ${room.wordLength} letters`}
                            </p>
                            <div className="mt-2 flex items-center justify-center gap-3">
                              {isDrawer && room.word && (
                                <Button
                                  icon={<BookOpenText />}
                                  ariaLabel="Open the dictionary for this word"
                                  onClick={() => openDictionary(room.word)}
                                />
                              )}
                              <p
                                className="text-3xl font-black tracking-wider"
                                aria-live="polite"
                              >
                                {isDrawer ? room.word : (room.hint ?? "_")}
                              </p>
                            </div>
                          </div>
                          {isHost && (
                            <Button
                              ariaLabel="Skip this word"
                              icon={<SkipForward />}
                              onClick={() => send({ type: "game:skip" })}
                            />
                          )}
                        </div>
                        {!isDrawer && (
                          <p className="mt-2 text-center text-sm text-slate-500">
                            Watch the drawing and type your answer in English
                            below.
                          </p>
                        )}
                      </div>
                    )}
                    {room.status === "finished" && (
                      <div className="rounded-xl border border-amber-300 bg-amber-50 p-4 text-center text-amber-950">
                        <p className="text-sm font-bold uppercase tracking-widest">
                          Game over
                        </p>
                        <p className="mt-2 text-2xl font-black">
                          All the words have been used!
                        </p>
                        <p className="mt-2 text-sm text-slate-600">
                          {isHost
                            ? "Play again to reuse this theme from the first word."
                            : "The host can start a new game."}
                        </p>
                        {isHost && (
                          <Button
                            className="mt-4"
                            onClick={() => send({ type: "game:restart" })}
                          >
                            Play again
                          </Button>
                        )}
                      </div>
                    )}
                    {room.status === "round-end" && (
                      <div className="rounded-xl bg-green-50 p-4 text-center text-green-950">
                        <p className="text-sm font-bold uppercase tracking-widest">
                          The word was
                        </p>
                        <p className="mt-2 text-3xl font-black">
                          {room.revealedWord}
                        </p>
                      </div>
                    )}
                    {isDrawer && room.status === "playing" && (
                      <div className="flex flex-wrap items-center gap-2">
                        <Button
                          ariaLabel="Brush"
                          icon={<Brush />}
                          pressed={tool === "brush"}
                          onClick={() => setTool("brush")}
                        />
                        <Button
                          ariaLabel="Erase where you drag"
                          icon={<Eraser />}
                          pressed={tool === "eraser"}
                          onClick={() => setTool("eraser")}
                        />
                        <Button
                          ariaLabel="Fill an area with color"
                          icon={<PaintBucket />}
                          pressed={tool === "bucket"}
                          onClick={() => setTool("bucket")}
                        />
                        <Button ariaLabel="Line" icon={<Minus />} pressed={tool === "line"} onClick={() => setTool("line")} />
                        <Button ariaLabel="Rectangle" icon={<Square />} pressed={tool === "rectangle"} onClick={() => setTool("rectangle")} />
                        <Button ariaLabel="Ellipse" icon={<Circle />} pressed={tool === "ellipse"} onClick={() => setTool("ellipse")} />
                        <Button
                          ariaLabel="Fill shapes"
                          icon={<Paintbrush />}
                          pressed={filled}
                          disabled={tool !== "rectangle" && tool !== "ellipse"}
                          onClick={() => setFilled((current) => !current)}
                        />
                        <Button
                          ariaLabel="Undo last stroke"
                          icon={<Undo2 />}
                          disabled={!room.canUndo}
                          onClick={() => send({ type: "draw:undo" })}
                        />
                        <Button
                          ariaLabel="Redo last stroke"
                          icon={<Redo2 />}
                          disabled={!room.canRedo}
                          onClick={() => send({ type: "draw:redo" })}
                        />
                        {colors.map((item) => (
                          <button
                            key={item}
                            type="button"
                            aria-label={`Select ${item} color`}
                            aria-pressed={color === item}
                            onClick={() => setColor(item)}
                            className={`size-8 rounded-full border-2 ${color === item ? "border-slate-900 ring-2 ring-blue-400" : "border-white"}`}
                            style={{ backgroundColor: item }}
                          />
                        ))}
                        <GameSelect
                          ariaLabel="Brush width"
                          value={width}
                          onChange={(value) => setWidth(Number(value))}
                        >
                          <option value={3}>Thin</option>
                          <option value={5}>Medium</option>
                          <option value={10}>Thick</option>
                        </GameSelect>
                        <Button
                          ariaLabel="Clear entire drawing"
                          icon={<X />}
                          onClick={() => send({ type: "draw:clear" })}
                        />
                      </div>
                    )}
                    <div className="relative">
                      <canvas
                        ref={canvasRef}
                        width={CANVAS_WIDTH}
                        height={CANVAS_HEIGHT}
                        role="img"
                        aria-label="Shared drawing canvas"
                        onPointerDown={startStroke}
                        onPointerMove={moveStroke}
                        onPointerUp={finishStroke}
                        onPointerCancel={finishStroke}
                        onLostPointerCapture={finishStroke}
                        style={{
                          cursor:
                            isDrawer && room.status === "playing"
                              ? toolCursor(tool)
                              : undefined,
                        }}
                        className={`aspect-5/3 w-full rounded-xl border border-slate-200 bg-white ${isDrawer && room.status === "playing" ? "touch-none" : ""}`}
                      />
                      {room.status === "round-end" && (
                        <div className="absolute inset-0 grid place-items-center rounded-xl bg-white/70">
                          {room.nextRoundAt ? (
                            <span
                              key={nextRoundInSeconds}
                              aria-hidden="true"
                              className="font-luckiest-guy text-8xl leading-none text-green-600 [text-shadow:0_6px_0_rgba(22,101,52,0.22),0_14px_26px_rgba(15,23,42,0.25)] sm:text-9xl"
                            >
                              {nextRoundInSeconds}
                            </span>
                          ) : (
                            <span className="rounded-full bg-slate-900/70 px-6 py-3 text-lg font-black text-white shadow-lg">
                              Waiting for players…
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                    {room.status === "playing" &&
                      room.roundEndsAt &&
                      room.timerSeconds > 0 && (
                        <div className="flex items-center gap-3">
                          <div
                            className="h-2.5 min-w-0 flex-1 overflow-hidden rounded-full bg-slate-200"
                            role="progressbar"
                            aria-label="Time left"
                            aria-valuemin={0}
                            aria-valuemax={room.timerSeconds}
                            aria-valuenow={roundSecondsLeft}
                          >
                            <div
                              className={`h-full rounded-full transition-[width] duration-200 ease-linear ${timerColor}`}
                              style={{ width: `${roundProgress}%` }}
                            />
                          </div>
                          <span
                            className="w-8 text-right text-xs font-black tabular-nums text-slate-500"
                            aria-hidden="true"
                          >
                            {roundSecondsLeft}s
                          </span>
                        </div>
                      )}
                    {room.status === "playing" && !isDrawer && (
                      <form
                        onSubmit={(event) => {
                          event.preventDefault();
                          send({ type: "guess:submit", guess });
                          setGuess("");
                        }}
                        className="flex gap-2 rounded-xl bg-blue-50 p-3"
                      >
                        <input
                          value={guess}
                          onChange={(event) => setGuess(event.target.value)}
                          maxLength={60}
                          placeholder="Write your guess in English"
                          aria-label="Your guess"
                          className="min-w-0 flex-1 rounded-lg border border-blue-300 bg-white p-3 text-slate-900 focus-visible:outline-2 focus-visible:outline-blue-500"
                        />
                        <Button
                          type="submit"
                          icon={<Send />}
                          disabled={!guess.trim()}
                        >
                          Guess
                        </Button>
                      </form>
                    )}
                    <ul
                      aria-live="polite"
                      className="max-h-40 space-y-1 overflow-y-auto text-sm"
                    >
                      {room.guesses.map((item, index) => (
                        <li
                          key={index}
                          className={
                            item.correct
                              ? "font-bold text-green-700"
                              : "text-slate-600"
                          }
                        >
                          {item.name}: {item.guess}
                        </li>
                      ))}
                    </ul>
                  </div>
                  {error && (
                    <p role="alert" className="mt-3 text-red-600">
                      {error}
                    </p>
                  )}
                </Surface>
              )}
            </GameRoomLayout>
          </div>
        )}
      </div>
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
      {isExitConfirmOpen && (
        <ConfirmDialog
          title="Leave the room?"
          description={
            isHost
              ? "Leaving will close the room for every player."
              : "You will leave the game. Your points stay in the room, so you can rejoin with the code."
          }
          cancelLabel="Stay"
          confirmLabel={isHost ? "Close room" : "Leave game"}
          onCancel={() => setIsExitConfirmOpen(false)}
          onConfirm={closePage}
        />
      )}
      {dictionaryLookup && (
        <Modal
          title={dictionaryLookup.entry?.word ?? dictionaryLookup.word}
          subtitle="Dictionary · pronunciation and how to draw it"
          onClose={() => setDictionaryLookup(null)}
          className="max-w-xl"
        >
          {dictionaryLookup.status === "loading" && (
            <p className="text-slate-500">Loading the dictionary…</p>
          )}
          {dictionaryLookup.status === "missing" && (
            <p className="text-slate-600">
              “{dictionaryLookup.word}” is not in the dictionary yet.
            </p>
          )}
          {dictionaryLookup.entry && (
            <DictionaryWordCard entry={dictionaryLookup.entry} />
          )}
        </Modal>
      )}
    </div>
  );
}
