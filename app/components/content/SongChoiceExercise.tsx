import { useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/Button/Button";
import type { Song } from "@/data/content/songs/types";

type YouTubePlayer = {
  seekTo: (seconds: number, allowSeekAhead: boolean) => void;
  playVideo: () => void;
  pauseVideo: () => void;
  getCurrentTime: () => number;
  destroy: () => void;
};
type YouTubeApi = {
  Player: new (element: HTMLElement, config: {
    videoId: string;
    playerVars: { playsinline: number; origin: string };
    events: { onReady: () => void; onError: () => void };
  }) => YouTubePlayer;
};
type YouTubeWindow = Window & {
  YT?: YouTubeApi;
  onYouTubeIframeAPIReady?: () => void;
};

let apiPromise: Promise<YouTubeApi> | undefined;
function loadYouTubeApi(): Promise<YouTubeApi> {
  if (apiPromise) return apiPromise;
  apiPromise = new Promise((resolve, reject) => {
    const win = window as YouTubeWindow;
    if (win.YT?.Player) { resolve(win.YT); return; }
    const previous = win.onYouTubeIframeAPIReady;
    win.onYouTubeIframeAPIReady = () => {
      previous?.();
      if (win.YT?.Player) resolve(win.YT);
      else reject(new Error("YouTube player unavailable"));
    };
    const script = document.createElement("script");
    script.src = "https://www.youtube.com/iframe_api";
    script.onerror = () => reject(new Error("YouTube player unavailable"));
    document.head.appendChild(script);
  });
  return apiPromise;
}

type Props = { song: Song; active?: boolean };
type Tile = { id: number; word: string };
type Level = "Beginner" | "Intermediate" | "Advanced";
const levels: Level[] = ["Beginner", "Intermediate", "Advanced"];
const shuffle = (items: Tile[]) => {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
};

export function SongChoiceExercise({ song, active = true }: Props) {
  const exercise = song.choiceExercise ?? [];
  const videoSlotRef = useRef<HTMLDivElement>(null);
  const mountRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<YouTubePlayer | null>(null);
  const timerRef = useRef<number | null>(null);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState(false);
  const [index, setIndex] = useState(0);
  const [started, setStarted] = useState(false);
  const [played, setPlayed] = useState(false);
  const [selected, setSelected] = useState<number[]>([]);
  const [wrongAttempt, setWrongAttempt] = useState<number | null>(null);
  const [tiles, setTiles] = useState<Tile[]>([]);
  const [advancing, setAdvancing] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [level, setLevel] = useState<Level>("Intermediate");
  const [floatingVideo, setFloatingVideo] = useState<{ top: number; right: number; width: number } | null>(null);

  const practiceUrl = song.practiceYoutubeUrl ?? song.youtubeUrl;
  const videoId = practiceUrl ? new URL(practiceUrl).searchParams.get("v") : null;
  const item = exercise[index];
  const line = item && song.lines[item.lineIndex];
  const words = line?.english?.match(/\S+/g) ?? [];

  useEffect(() => {
    if (wrongAttempt === null) return;
    const timeout = window.setTimeout(() => setWrongAttempt(null), 400);
    return () => window.clearTimeout(timeout);
  }, [wrongAttempt]);

  useEffect(() => {
    if (active) return;
    playerRef.current?.pauseVideo();
    if (timerRef.current !== null) window.clearInterval(timerRef.current);
    timerRef.current = null;
    setPlayed(false);
  }, [active]);

  useEffect(() => {
    const slot = videoSlotRef.current;
    const scrollArea = slot?.closest<HTMLElement>("[data-scroll-container]");
    const section = slot?.closest<HTMLElement>("[aria-label='Song practice']");
    if (!slot || !scrollArea || !section || !active) {
      setFloatingVideo(null);
      return;
    }
    const update = () => {
      const area = scrollArea.getBoundingClientRect();
      const video = slot.getBoundingClientRect();
      const practice = section.getBoundingClientRect();
      setFloatingVideo(video.top < area.top + 8 && practice.bottom > area.top + 8
        ? {
            top: area.top + 8,
            right: window.innerWidth - area.right + 8,
            width: Math.min(220, Math.max(120, area.width * 0.3)),
          }
        : null);
    };
    update();
    scrollArea.addEventListener("scroll", update, { passive: true });
    const resize = new ResizeObserver(update);
    resize.observe(scrollArea);
    resize.observe(slot);
    return () => {
      scrollArea.removeEventListener("scroll", update);
      resize.disconnect();
    };
  }, [active]);

  useEffect(() => {
    if (!advancing) return;
    const timeout = window.setTimeout(() => {
      setAdvancing(false);
      if (index + 1 === exercise.length) setFinished(true);
      else beginLine(index + 1);
    }, 700);
    return () => window.clearTimeout(timeout);
  }, [advancing, index, exercise.length]);

  useEffect(() => {
    if (!videoId || !mountRef.current) return;
    let disposed = false;
    const mount = mountRef.current;
    const target = document.createElement("div");
    mount.appendChild(target);
    loadYouTubeApi().then((YT) => {
      if (disposed) return;
      playerRef.current = new YT.Player(target, {
        videoId,
        playerVars: { playsinline: 1, origin: window.location.origin },
        events: { onReady: () => { if (!disposed) setReady(true); }, onError: () => { if (!disposed) setError(true); } },
      });
    }).catch(() => { if (!disposed) setError(true); });
    return () => {
      disposed = true;
      if (timerRef.current !== null) window.clearInterval(timerRef.current);
      playerRef.current?.destroy();
      playerRef.current = null;
      mount.replaceChildren();
    };
  }, [videoId]);

  if (!videoId || exercise.length === 0 || !line) return null;

  function playLine(lineIndex: number, fromBeginning = false) {
    const player = playerRef.current;
    if (!player) return;
    const segment = exercise[lineIndex];
    if (timerRef.current !== null) window.clearInterval(timerRef.current);
    setPlayed(false);
    player.pauseVideo();
    player.seekTo(fromBeginning ? 0 : segment.startSeconds, true);
    player.playVideo();
    timerRef.current = window.setInterval(() => {
      if (player.getCurrentTime() >= segment.endSeconds - 0.08) {
        player.pauseVideo();
        if (timerRef.current !== null) window.clearInterval(timerRef.current);
        timerRef.current = null;
        setPlayed(true);
      }
    }, 80);
  }

  function beginLine(lineIndex: number) {
    const songLineIndex = exercise[lineIndex].lineIndex;
    const words = song.lines[songLineIndex].english.match(/\S+/g) ?? [];
    const answerTiles = words.map((word, id) => ({ id, word }));
    const neighboringWords = song.lines[songLineIndex + 1]?.english.match(/\S+/g) ?? [];
    const answerWords = new Set(words.map((word) => word.toLowerCase().replace(/[^a-z’']/g, "")));
    const distractors = neighboringWords
      .filter((word) => !answerWords.has(word.toLowerCase().replace(/[^a-z’']/g, "")))
      .slice(0, 3)
      .map((word, offset) => ({ id: words.length + offset, word }));
    setTiles(shuffle(level === "Advanced" ? [...answerTiles, ...distractors] : answerTiles));
    setSelected([]);
    setWrongAttempt(null);
    setAdvancing(false);
    setIndex(lineIndex);
    setStarted(true);
    playLine(lineIndex, lineIndex === 0);
  }

  function chooseWord(id: number) {
    if (!played || advancing || wrongAttempt !== null) return;
    if (words[id] !== words[selected.length]) {
      setWrongAttempt(id);
      return;
    }
    const next = [...selected, id];
    setSelected(next);
    setWrongAttempt(null);
    if (next.length === words.length) {
      setScore((value) => value + 1);
      setAdvancing(true);
    }
  }

  return (
    <section className="rounded-xl bg-(--background) p-4" aria-label="Song practice">
      <h2 className="text-lg font-bold">Choose the word order</h2>
      <p className="mt-1 text-sm text-slate-500">Listen to one sung line, then arrange its words in the order you hear.</p>
      <div ref={videoSlotRef} className="relative mx-auto mt-4 aspect-video w-full max-w-[65dvh]">
        <div
          className={`${floatingVideo ? "fixed z-40 aspect-video shadow-xl" : "absolute inset-0"} overflow-hidden rounded-lg bg-black [&_iframe]:h-full [&_iframe]:w-full`}
          style={floatingVideo ?? undefined}
          ref={mountRef}
        />
      </div>
      {error && <p role="alert" className="mt-3 text-red-600">The video could not be loaded.</p>}
      {!started ? (
        <div className="mt-4">
          <p className="mb-2 font-semibold">Choose your level</p>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Practice level">
            {levels.map((option) => (
              <Button key={option} onClick={() => setLevel(option)} pressed={level === option} className={level === option ? "ring-2 ring-blue-500" : undefined}>{option}</Button>
            ))}
          </div>
          <p className="my-3 text-sm text-slate-500">{level === "Beginner" ? "Translation and first-letter hints." : level === "Advanced" ? "Extra words in the word bank." : "Arrange the words without hints."}</p>
          <Button onClick={() => beginLine(0)} disabled={!ready || error}>Start</Button>
        </div>
      ) : finished ? (
        <div className="mt-4">
          <p role="status">Finished: {score} / {exercise.length} correct.</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <Button onClick={() => { setScore(0); setFinished(false); beginLine(0); }}>Try again</Button>
            <Button onClick={() => { setScore(0); setFinished(false); setStarted(false); }}>Change level</Button>
          </div>
        </div>
      ) : (
        <div className="mt-4">
          <p className="text-sm font-semibold">Line {index + 1} / {exercise.length} · {score} correct</p>
          {level === "Beginner" && <p className="mt-2 text-sm text-slate-500">{line.portuguese}</p>}
          <div className="my-3"><Button onClick={() => playLine(index)} disabled={advancing}>Listen again</Button></div>
          <p className="text-sm text-slate-500">{played ? "Video paused. Arrange the words:" : "Listen to the line…"}</p>
          {level === "Beginner" && played && <p className="mt-2 text-sm text-slate-500" aria-label="First-letter hint">{words.map((word) => `${word[0]}${"_".repeat(Math.max(0, word.length - 1))}`).join(" ")}</p>}
          <div
            className={`my-3 flex min-h-15 flex-wrap items-center gap-2 rounded-xl border-2 bg-(--surface) p-3 ${wrongAttempt !== null ? "border-red-500" : "border-transparent"}`}
            aria-label="Your answer"
            onDragOver={(event) => { if (played && !advancing) event.preventDefault(); }}
            onDrop={(event) => {
              event.preventDefault();
              const value = event.dataTransfer.getData("text/plain");
              const id = Number(value);
              if (value !== "" && Number.isInteger(id) && tiles.some((tile) => tile.id === id) && !selected.includes(id)) chooseWord(id);
            }}
          >
            {selected.map((id) => (
              <Button key={id} onClick={() => setSelected((value) => value.filter((selectedId) => selectedId !== id))} disabled={advancing}>{tiles.find((tile) => tile.id === id)?.word}</Button>
            ))}
            {wrongAttempt !== null && <Button key={`wrong-${wrongAttempt}`} className="song-word-enter" disabled>{tiles.find((tile) => tile.id === wrongAttempt)?.word}</Button>}
          </div>
          <div className="flex flex-wrap gap-2" aria-label="Available words">
            {tiles.filter(({ id }) => !selected.includes(id) && id !== wrongAttempt).map(({ id, word }) => (
              <Button key={id} onClick={() => chooseWord(id)} draggable={played && !advancing && wrongAttempt === null} onDragStart={(event) => event.dataTransfer.setData("text/plain", String(id))} disabled={!played || advancing || wrongAttempt !== null}>{word}</Button>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
