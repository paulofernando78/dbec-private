import { useEffect, useRef, useState } from "react";
import { ChevronDown, Copy, Eraser, LogIn, Plus, Send, Users, X } from "lucide-react";
import { useNavigate } from "react-router";

import { AccountSummary } from "@/components/layout/AccountSummary";
import { GameRoomEntryCard } from "@/components/games/GameRoomEntryCard";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import themes from "@/data/content/games/draw-and-guess/themes.json";
import { notifySessionActivity } from "@/hooks/useSession";

type Point = [number, number];
type Stroke = { points: Point[]; color: string; width: number };
type Player = { id: string; name: string; connected: boolean; score: number };
type Room = {
  type: "room:state"; status: "lobby" | "playing" | "round-end" | "finished";
  themeId: string; hostId: string; players: Player[]; round: number;
  drawerId: string | null; word: string | null; wordLength: number;
  strokes: Stroke[]; guesses: { playerId: string; name: string; guess: string; correct: boolean }[];
  revealedWord: string | null;
};
type Session = { username: string; displayName: string; role: "teacher" | "student"; studentId?: string };

const colors = ["#1e293b", "#ef4444", "#f97316", "#eab308", "#22c55e", "#3b82f6", "#a855f7"];

function pathFor(points: Point[]) {
  return points.map(([x, y], index) => `${index ? "L" : "M"}${x * 1000} ${y * 600}`).join(" ");
}

export default function DrawAndGuess() {
  const navigate = useNavigate();
  const socketRef = useRef<WebSocket | null>(null);
  const drawingRef = useRef<Stroke | null>(null);
  const canvasRef = useRef<SVGSVGElement>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [roomCode, setRoomCode] = useState("");
  const [themeId, setThemeId] = useState(themes[0].id);
  const [room, setRoom] = useState<Room | null>(null);
  const [connection, setConnection] = useState("idle");
  const [error, setError] = useState("");
  const [guess, setGuess] = useState("");
  const [color, setColor] = useState(colors[0]);
  const [width, setWidth] = useState(5);
  const [draft, setDraft] = useState<Stroke | null>(null);

  useEffect(() => {
    fetch("/api/session").then((response) => response.ok ? response.json() : null).then(setSession).catch(() => setError("Sign in to play."));
    return () => socketRef.current?.close();
  }, []);

  const myId = session?.role === "teacher" ? `teacher:${session.username}` : `student:${session?.studentId}`;
  const isHost = room?.hostId === myId;
  const isDrawer = room?.drawerId === myId;
  const drawerName = room?.players.find((player) => player.id === room.drawerId)?.name ?? "Player";
  const selectedTheme = themes.find((theme) => theme.id === (room?.themeId ?? themeId));

  function send(message: object) {
    if (socketRef.current?.readyState === WebSocket.OPEN) socketRef.current.send(JSON.stringify(message));
  }

  function leave() {
    socketRef.current?.close(1000, "Left room");
    socketRef.current = null;
    setRoom(null);
    setRoomCode("");
    setConnection("idle");
    history.replaceState(null, "", "/games/draw");
  }

  function connect(code: string) {
    if (!/^\d{5}$/.test(code)) { setError("Enter a valid five-digit room code."); return; }
    socketRef.current?.close();
    setError("");
    setConnection("connecting");
    setRoomCode(code);
    history.replaceState(null, "", `/games/draw?room=${code}`);
    const socket = new WebSocket(`${location.protocol === "https:" ? "wss:" : "ws:"}//${location.host}/api/draw-live?room=${code}`);
    socketRef.current = socket;
    socket.addEventListener("open", () => setConnection("connected"));
    socket.addEventListener("message", (event) => {
      notifySessionActivity();
      const message = JSON.parse(event.data);
      if (message.type === "room:state") setRoom(message);
      if (message.type === "error") setError(message.error);
      if (message.type === "room:closed") { setError("The host closed the room."); setRoom(null); }
    });
    socket.addEventListener("close", (event) => {
      if (socketRef.current !== socket) return;
      setConnection("idle");
      if (!event.wasClean) setError("Could not connect. Check the room code.");
    });
  }

  async function createRoom() {
    setError("");
    try {
      const response = await fetch("/api/draw", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ themeId }) });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error ?? "The room could not be created.");
      connect(result.code);
    } catch (cause) { setError(cause instanceof Error ? cause.message : "The room could not be created."); }
  }

  function pointFromEvent(event: React.PointerEvent<SVGSVGElement>): Point {
    const rect = canvasRef.current!.getBoundingClientRect();
    return [Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width)), Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height))];
  }

  function startStroke(event: React.PointerEvent<SVGSVGElement>) {
    if (!isDrawer || room?.status !== "playing") return;
    event.currentTarget.setPointerCapture(event.pointerId);
    const point = pointFromEvent(event);
    drawingRef.current = { points: [point, point], color, width };
    setDraft({ ...drawingRef.current });
  }

  function moveStroke(event: React.PointerEvent<SVGSVGElement>) {
    if (!drawingRef.current) return;
    drawingRef.current.points.push(pointFromEvent(event));
    setDraft({ ...drawingRef.current, points: [...drawingRef.current.points] });
  }

  function finishStroke() {
    if (!drawingRef.current) return;
    send({ type: "draw:stroke", stroke: drawingRef.current });
    drawingRef.current = null;
    setDraft(null);
  }

  return (
    <div className="fixed inset-0 z-100 overflow-y-auto bg-(--background) text-(--text-color)" role="dialog" aria-modal="true" aria-label="Draw and guess online game" onPointerMove={notifySessionActivity}>
      <div className="mx-auto min-h-full w-full max-w-7xl p-4 sm:p-6">
        <Card className="mb-4 shadow-sm"><header className="flex items-center justify-between"><div><p className="text-xs font-black uppercase tracking-widest text-slate-400">Online classroom game</p><h1 className="text-4xl font-black">Draw & Guess</h1></div><Button ariaLabel="Close game" icon={<X />} onClick={() => { leave(); navigate(session?.role === "teacher" ? "/teacher/dashboard" : session?.studentId ? `/dashboard/${encodeURIComponent(session.studentId)}` : "/"); }} /></header></Card>
        {session && <Card className="mb-4 shadow-sm"><AccountSummary name={session.displayName} role={session.role} online subtitle={session.role === "student" ? "Full access" : "Teacher"} /></Card>}
        {!room ? (
          <GameRoomEntryCard>
            <p className="mb-4 text-slate-500">Choose a theme, create a room, and share its code. Players draw and guess English words on their own devices.</p>
            <label htmlFor="draw-theme" className="mb-2 block font-bold">Theme</label>
            <div className="relative mb-4">
              <select id="draw-theme" value={themeId} onChange={(event) => setThemeId(event.target.value)} className="w-full appearance-none rounded-lg border border-slate-300 bg-white py-3 pr-10 pl-3 text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500">
                {themes.map((theme) => <option key={theme.id} value={theme.id}>{theme.label}</option>)}
              </select>
              <ChevronDown aria-hidden="true" className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-slate-700" />
            </div>
            {session && <Button onClick={() => void createRoom()} icon={<Plus />} className="mb-5 w-full!">Create room</Button>}
            <div className="flex gap-2"><input value={roomCode} onChange={(event) => setRoomCode(event.target.value.replace(/\D/g, "").slice(0, 5))} onKeyDown={(event) => { if (event.key === "Enter") connect(roomCode); }} placeholder="ROOM CODE" aria-label="Room code" inputMode="numeric" className="min-w-0 flex-1 rounded-lg border border-slate-300 bg-white p-3 text-center text-xl font-black tracking-widest text-slate-900" /><Button onClick={() => connect(roomCode)} icon={<LogIn />}>Join</Button></div>
            {connection === "connecting" && <p className="mt-3 text-slate-500">Connecting…</p>}
            {error && <p role="alert" className="mt-3 text-red-600">{error}</p>}
          </GameRoomEntryCard>
        ) : (
          <div className="space-y-4">
            <Card className="bg-(--surface) shadow-sm"><div className="flex flex-wrap items-center justify-between gap-3"><div><p className="text-xs font-black uppercase text-slate-400">Room · {selectedTheme?.label}</p><div className="flex items-center gap-2"><span className="text-3xl font-black tracking-widest">{roomCode}</span><Button ariaLabel="Copy room code" icon={<Copy />} onClick={() => void navigator.clipboard.writeText(roomCode)} /></div></div><div className="flex items-center gap-3"><span className="flex items-center gap-2 text-sm font-bold"><Users className="size-4" />{room.players.filter((player) => player.connected).length} players</span>{isHost && room.status === "lobby" && <Button disabled={room.players.filter((player) => player.connected).length < 2} onClick={() => send({ type: "game:start" })}>Start game</Button>}{isHost && room.status === "playing" && <Button onClick={() => send({ type: "game:skip" })}>Skip word</Button>}{isHost && room.status === "round-end" && <Button onClick={() => send({ type: "game:next" })}>Next word</Button>}</div></div></Card>
            <div className="grid gap-4 lg:grid-cols-[15rem_1fr]">
              <Card title="Players" className="bg-(--surface) shadow-sm"><ul className="space-y-2">{room.players.map((player) => <li key={player.id} className="rounded-lg bg-(--background) p-2"><div className="flex items-center gap-2"><span className={`size-2 rounded-full ${player.connected ? "bg-green-500" : "bg-slate-300"}`} /><strong className="min-w-0 flex-1 truncate">{player.name}{player.id === myId ? " (you)" : ""}</strong></div><p className="text-xs text-slate-500">{player.score} points{player.id === room.drawerId ? " · drawing" : ""}</p></li>)}</ul></Card>
              <Card title={room.status === "lobby" ? "Waiting for players" : room.status === "playing" ? isDrawer ? `Draw: ${room.word}` : `${drawerName} is drawing · ${room.wordLength} letters` : `The word was ${room.revealedWord}`} className="min-h-112 bg-(--surface) shadow-sm">
                {room.status === "lobby" ? <div className="grid min-h-80 place-items-center text-center"><div><Users className="mx-auto mb-3 size-12" /><p className="text-xl font-bold">Share code {roomCode}</p><p className="mt-2 text-slate-500">{selectedTheme?.label} · Start with two or more players.</p></div></div> : <div className="space-y-3">
                  {isDrawer && room.status === "playing" && <div className="flex flex-wrap items-center gap-2"><span className="text-sm font-bold">Brush</span>{colors.map((item) => <button key={item} type="button" aria-label={`Select ${item} brush`} aria-pressed={color === item} onClick={() => setColor(item)} className={`size-8 rounded-full border-2 ${color === item ? "border-slate-900 ring-2 ring-blue-400" : "border-white"}`} style={{ backgroundColor: item }} />)}<select aria-label="Brush width" value={width} onChange={(event) => setWidth(Number(event.target.value))} className="rounded-lg border border-slate-300 bg-white p-2 text-slate-900"><option value={3}>Thin</option><option value={5}>Medium</option><option value={10}>Thick</option></select><Button ariaLabel="Clear drawing" icon={<Eraser />} onClick={() => send({ type: "draw:clear" })} /></div>}
                  <svg ref={canvasRef} viewBox="0 0 1000 600" role="img" aria-label="Shared drawing canvas" onPointerDown={startStroke} onPointerMove={moveStroke} onPointerUp={finishStroke} onPointerCancel={finishStroke} className={`aspect-5/3 w-full rounded-xl border border-slate-200 bg-white ${isDrawer && room.status === "playing" ? "cursor-crosshair touch-none" : ""}`}>
                    {room.strokes.map((stroke, index) => <path key={index} d={pathFor(stroke.points)} fill="none" stroke={stroke.color} strokeWidth={stroke.width} strokeLinecap="round" strokeLinejoin="round" />)}
                    {draft && <path d={pathFor(draft.points)} fill="none" stroke={draft.color} strokeWidth={draft.width} strokeLinecap="round" strokeLinejoin="round" />}
                  </svg>
                  {room.status === "playing" && !isDrawer && <form onSubmit={(event) => { event.preventDefault(); send({ type: "guess:submit", guess }); setGuess(""); }} className="flex gap-2"><input value={guess} onChange={(event) => setGuess(event.target.value)} maxLength={60} placeholder="Type your guess in English" aria-label="Your guess" className="min-w-0 flex-1 rounded-lg border border-slate-300 bg-white p-3 text-slate-900" /><Button type="submit" icon={<Send />}>Guess</Button></form>}
                  <ul aria-live="polite" className="max-h-40 space-y-1 overflow-y-auto text-sm">{room.guesses.map((item, index) => <li key={index} className={item.correct ? "font-bold text-green-700" : "text-slate-600"}>{item.name}: {item.guess}</li>)}</ul>
                </div>}
                {error && <p role="alert" className="mt-3 text-red-600">{error}</p>}
              </Card>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
