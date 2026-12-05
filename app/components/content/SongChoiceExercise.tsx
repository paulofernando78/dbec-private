import { useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, RotateCcw, X } from "lucide-react";

import { Button } from "@/components/ui/Button/Button";
import { PageHeader } from "@/components/content/PageHeader";
import type { Song } from "@/data/content/songs/types";
import { loadYouTubeApi, type YouTubePlayer } from "@/utils/youtube-iframe-api";
import { updateYouTubeFadeOut } from "@/utils/youtube-fade-out";

type Props = { song: Song; albumCoverUrl?: string; active?: boolean };
type Tile = { id: number; word: string };
type Level = "Beginner" | "Intermediate" | "Advanced";
const levels: Level[] = ["Beginner", "Intermediate", "Advanced"];
/** Visual width of each marker on the progress bar (size-5). */
const MARKER_SIZE_PX = 20;
/** Minimum gap between two markers before staggering them into two rows. */
const MARKER_MIN_GAP_PX = MARKER_SIZE_PX + 2;
const shuffle = (items: Tile[]) => {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
};

export function SongChoiceExercise({
  song,
  albumCoverUrl,
  active = true,
}: Props) {
  const exercise = song.choiceEndLineIndex === undefined
    ? song.choiceExercise ?? []
    : song.choiceExercise?.slice(0, song.choiceEndLineIndex + 1) ?? [];
  const mountRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<YouTubePlayer | null>(null);
  const timerRef = useRef<number | null>(null);
  const beginnerAnswerRef = useRef(false);
  const lineEndedRef = useRef(false);
  const originalVolumeRef = useRef(100);
  const scoredLinesRef = useRef(new Set<number>());
  const seekTargetRef = useRef<number | null>(null);
  const seekTargetAtRef = useRef(0);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState(false);
  const [videoTime, setVideoTime] = useState(0);
  const [videoDuration, setVideoDuration] = useState(0);
  const [fadeProgress, setFadeProgress] = useState(0);
  const [index, setIndex] = useState(0);
  const [started, setStarted] = useState(false);
  const [played, setPlayed] = useState(false);
  const [lineStarted, setLineStarted] = useState(false);
  const [selected, setSelected] = useState<number[]>([]);
  const [wrongAttempt, setWrongAttempt] = useState<number | null>(null);
  const [tiles, setTiles] = useState<Tile[]>([]);
  const [advancing, setAdvancing] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [level, setLevel] = useState<Level>("Intermediate");
  const markersRef = useRef<HTMLDivElement>(null);
  const [markersWidth, setMarkersWidth] = useState(0);

  const practiceUrl = song.practiceYoutubeUrl ?? song.youtubeUrl;
  const videoId = practiceUrl
    ? new URL(practiceUrl).searchParams.get("v")
    : null;
  const item = exercise[index];
  const fadeEndSeconds = song.fadeOutSeconds ? exercise.at(-1)?.endSeconds : undefined;
  const progressDuration = fadeEndSeconds || videoDuration || exercise.at(-1)?.endSeconds || 1;
  const progressRatio = Math.max(0, Math.min(1, videoTime / progressDuration));
  const line = item && song.lines[item.lineIndex];
  const words = line?.english?.match(/\S+/g) ?? [];
  const blankIndex = Math.floor(words.length / 2);

  // Os marcadores das linhas do refrão ficam a poucos segundos uns dos outros.
  // Sem escalonar, o botão de uma linha cobre o da anterior e o clique cai na
  // linha errada.
  const { markerRows, markersStaggered } = useMemo(() => {
    if (!markersWidth || exercise.length === 0) {
      return { markerRows: exercise.map(() => 0), markersStaggered: false };
    }

    const lastX = [-Infinity, -Infinity];
    const rows = exercise.map((segment) => {
      const x = (segment.startSeconds / progressDuration) * markersWidth;
      let row = 0;

      if (x - lastX[0] < MARKER_MIN_GAP_PX) {
        if (x - lastX[1] >= MARKER_MIN_GAP_PX) row = 1;
        else row = lastX[0] <= lastX[1] ? 0 : 1;
      }

      lastX[row] = x;
      return row;
    });

    return { markerRows: rows, markersStaggered: rows.includes(1) };
  }, [exercise, progressDuration, markersWidth]);

  useEffect(() => {
    const element = markersRef.current;
    if (!element) return;

    const update = () => setMarkersWidth(element.getBoundingClientRect().width);
    update();

    if (typeof ResizeObserver === "undefined") {
      window.addEventListener("resize", update);
      return () => window.removeEventListener("resize", update);
    }

    const observer = new ResizeObserver(update);
    observer.observe(element);
    return () => observer.disconnect();
  }, [started]);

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
    setLineStarted(false);
    lineEndedRef.current = false;
    setStarted(false);
  }, [active]);

  useEffect(() => {
    if (!started) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") exitPractice();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [started]);

  useEffect(() => {
    if (!advancing) return;
    const timeout = window.setTimeout(() => {
      setAdvancing(false);
      if (index + 1 === exercise.length) setFinished(true);
      else advanceLine(index + 1);
    }, 700);
    return () => window.clearTimeout(timeout);
  }, [advancing, index, exercise.length]);

  useEffect(() => {
    if (!videoId || !mountRef.current) return;
    let disposed = false;
    const mount = mountRef.current;
    const target = document.createElement("div");
    mount.appendChild(target);
    loadYouTubeApi()
      .then((YT) => {
        if (disposed) return;
        playerRef.current = new YT.Player(target, {
          videoId,
          playerVars: {
            playsinline: 1,
            controls: 0,
            origin: window.location.origin,
          },
          events: {
            onReady: () => {
              if (disposed) return;
              originalVolumeRef.current = playerRef.current?.getVolume() ?? 100;
              setReady(true);
              setVideoDuration(
                playerRef.current?.getDuration() ||
                  exercise.at(-1)?.endSeconds ||
                  0,
              );
            },
            onError: () => {
              if (!disposed) setError(true);
            },
          },
        });
      })
      .catch(() => {
        if (!disposed) setError(true);
      });
    return () => {
      disposed = true;
      if (timerRef.current !== null) window.clearInterval(timerRef.current);
      playerRef.current?.destroy();
      playerRef.current = null;
      mount.replaceChildren();
    };
  }, [videoId]);

  if (!videoId || exercise.length === 0 || !line) return null;

  // A line never sounds past the start of the next one: when the timing data
  // overlaps, the pause (and the jump target) belongs to the next start.
  function lineEndSeconds(lineIndex: number) {
    const segment = exercise[lineIndex];
    const next = exercise[lineIndex + 1];
    return next ? Math.min(segment.endSeconds, next.startSeconds) : segment.endSeconds;
  }

  function stopPlayback() {
    playerRef.current?.pauseVideo();
    playerRef.current?.setVolume(originalVolumeRef.current);
    setFadeProgress(0);
    if (timerRef.current !== null) window.clearInterval(timerRef.current);
    timerRef.current = null;
    setPlayed(false);
    setLineStarted(false);
    lineEndedRef.current = false;
    beginnerAnswerRef.current = false;
    seekTargetRef.current = null;
  }

  function exitPractice() {
    stopPlayback();
    setAdvancing(false);
    setStarted(false);
  }

  // Depois de um seek o player pode devolver o tempo antigo por alguns ticks.
  // Sem esperar o seek assentar, o tempo antigo encerra a linha na hora errada.
  function expectSeek(seconds: number) {
    seekTargetRef.current = seconds;
    seekTargetAtRef.current = Date.now();
  }

  function watchLine(lineIndex: number) {
    const player = playerRef.current;
    if (!player) return;
    const segment = exercise[lineIndex];
    const endSeconds = lineEndSeconds(lineIndex);
    if (timerRef.current !== null) window.clearInterval(timerRef.current);
    setPlayed(false);
    setLineStarted(false);
    lineEndedRef.current = false;
    let lastTime = player.getCurrentTime();
    timerRef.current = window.setInterval(() => {
      const time = player.getCurrentTime();
      const seekTarget = seekTargetRef.current;
      if (seekTarget !== null) {
        const settling =
          Math.abs(time - seekTarget) > 1.5 &&
          Date.now() - seekTargetAtRef.current < 2000;
        if (settling) {
          lastTime = time;
          return;
        }
        seekTargetRef.current = null;
      }
      setVideoTime(time);
      const duration = player.getDuration();
      if (duration > 0) setVideoDuration(duration);
      if (
        Math.abs(time - lastTime) > 1.5 &&
        (time < segment.startSeconds - 0.08 ||
          time >= endSeconds + 0.08)
      ) {
        const targetIndex = lineForTime(time);
        if (targetIndex !== lineIndex) {
          prepareLine(targetIndex);
          watchLine(targetIndex);
          return;
        }
      }
      lastTime = time;
      if (time >= segment.startSeconds - 0.08) setLineStarted(true);
      const isFinalLine = lineIndex === exercise.length - 1;
      if (isFinalLine && song.fadeOutSeconds) {
        setFadeProgress(updateYouTubeFadeOut(player, {
          currentSeconds: time,
          endSeconds,
          durationSeconds: song.fadeOutSeconds,
          originalVolume: originalVolumeRef.current,
        }));
      }
      if (time >= endSeconds - (isFinalLine && song.fadeOutSeconds ? 0 : 0.08)) {
        if (timerRef.current !== null) window.clearInterval(timerRef.current);
        timerRef.current = null;
        lineEndedRef.current = true;
        player.pauseVideo();
        if (isFinalLine && song.fadeOutSeconds) {
          player.setVolume(0);
          setFadeProgress(1);
          setVideoTime(endSeconds);
        }
        setPlayed(true);
        if (level === "Beginner" && beginnerAnswerRef.current)
          setAdvancing(true);
      }
    }, 80);
  }

  function playLine(lineIndex: number, fromBeginning = false) {
    const player = playerRef.current;
    if (!player) return;
    player.pauseVideo();
    player.setVolume(originalVolumeRef.current);
    setFadeProgress(0);
    const startSeconds = fromBeginning ? 0 : exercise[lineIndex].startSeconds;
    expectSeek(startSeconds);
    player.seekTo(startSeconds, true);
    setVideoTime(startSeconds);
    player.playVideo();
    watchLine(lineIndex);
  }

  function lineForTime(seconds: number) {
    const nextIndex = exercise.findIndex(
      (_, markerIndex) => seconds < lineEndSeconds(markerIndex),
    );
    return nextIndex === -1 ? exercise.length - 1 : nextIndex;
  }

  function seekToTime(seconds: number) {
    const player = playerRef.current;
    if (!player) return;
    seconds = Math.min(seconds, progressDuration);
    const targetIndex = lineForTime(seconds);
    if (timerRef.current !== null) window.clearInterval(timerRef.current);
    prepareLine(targetIndex);
    setFinished(false);
    player.setVolume(originalVolumeRef.current);
    setFadeProgress(0);
    expectSeek(seconds);
    player.seekTo(seconds, true);
    player.playVideo();
    setVideoTime(seconds);
    watchLine(targetIndex);
  }

  function prepareLine(lineIndex: number) {
    beginnerAnswerRef.current = false;
    lineEndedRef.current = false;
    const songLineIndex = exercise[lineIndex].lineIndex;
    const words = song.lines[songLineIndex].english.match(/\S+/g) ?? [];
    const answerTiles = words.map((word, id) => ({ id, word }));
    const neighboringWords =
      song.lines[songLineIndex + 1]?.english.match(/\S+/g) ?? [];
    const answerWords = new Set(
      words.map((word) => word.toLowerCase().replace(/[^a-z’']/g, "")),
    );
    const distractorWords =
      level === "Beginner"
        ? [
            ...neighboringWords,
            ...song.lines.flatMap(({ english }) => english.match(/\S+/g) ?? []),
          ]
        : neighboringWords;
    const distractors = distractorWords
      .filter((word) => {
        const normalized = word.toLowerCase().replace(/[^a-z’']/g, "");
        if (!normalized || answerWords.has(normalized)) return false;
        answerWords.add(normalized);
        return true;
      })
      .slice(0, 3)
      .map((word, offset) => ({ id: words.length + offset, word }));
    setTiles(
      shuffle(
        level === "Beginner"
          ? [answerTiles[Math.floor(words.length / 2)], ...distractors]
          : level === "Advanced"
            ? [...answerTiles, ...distractors]
            : answerTiles,
      ),
    );
    setSelected([]);
    setWrongAttempt(null);
    setAdvancing(false);
    setIndex(lineIndex);
  }

  function beginLine(lineIndex: number) {
    scoredLinesRef.current.clear();
    setScore(0);
    prepareLine(lineIndex);
    setStarted(true);
    playLine(lineIndex, lineIndex === 0);
  }

  function advanceLine(lineIndex: number) {
    prepareLine(lineIndex);
    playLine(lineIndex);
  }

  function jumpToLine(lineIndex: number) {
    if (lineIndex < 0 || lineIndex >= exercise.length) return;
    prepareLine(lineIndex);
    setFinished(false);
    playLine(lineIndex);
  }

  function chooseWord(id: number) {
    if (
      !(played || (level === "Beginner" && lineStarted)) ||
      advancing ||
      wrongAttempt !== null ||
      (level === "Beginner" && beginnerAnswerRef.current)
    )
      return;
    if (
      level === "Beginner"
        ? id !== blankIndex
        : words[id] !== words[selected.length]
    ) {
      setWrongAttempt(id);
      return;
    }
    const next = [...selected, id];
    setSelected(next);
    setWrongAttempt(null);
    if (level === "Beginner" || next.length === words.length) {
      if (!scoredLinesRef.current.has(index)) {
        scoredLinesRef.current.add(index);
        setScore((value) => value + 1);
      }
      if (level === "Beginner") {
        beginnerAnswerRef.current = true;
        if (lineEndedRef.current) setAdvancing(true);
      } else setAdvancing(true);
    }
  }

  return (
    <section
      className={
        started
          ? "fixed inset-0 z-100 flex items-center justify-center p-4"
          : "rounded-xl bg-(--background) p-4"
      }
      role={started ? "dialog" : undefined}
      aria-modal={started ? true : undefined}
      aria-label={
        started ? `Listen and choose: ${song.title}` : "Song practice"
      }
    >
      {started && (
        <button
          type="button"
          aria-label="Close practice"
          className="absolute inset-0 cursor-default bg-black/40"
          onClick={exitPractice}
        />
      )}
      <div
        className={
          started
            ? "relative z-10 flex max-h-[90dvh] w-full max-w-6xl flex-col overflow-y-auto overscroll-contain rounded-xl bg-(--background) p-4 text-(--text-color) shadow-xl"
            : ""
        }
      >
        <div
          className={
            started
              ? "flex w-full flex-col gap-4 lg:grid lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:items-start lg:gap-6"
              : ""
          }
        >
          {started && (
            <div className="flex items-center justify-between gap-4 lg:col-span-2">
              <div className="min-w-0 flex-1 [&>div]:mb-0">
                <PageHeader
                  eyebrow="Listen & choose"
                  title={song.title}
                  description={`${song.album} (${song.year})`}
                  image={
                    albumCoverUrl
                      ? { src: albumCoverUrl, alt: `${song.album} album cover` }
                      : undefined
                  }
                  showNavigationTrail={false}
                />
              </div>
              <Button
                ariaLabel="Close practice"
                icon={<X />}
                onClick={exitPractice}
                className="size-11! self-start p-1!"
              />
            </div>
          )}
          {!started && (
            <div>
              <p className="mb-2 font-semibold">Choose your level</p>
              <div
                className="flex flex-wrap gap-2 max-[515px]:flex-col"
                role="group"
                aria-label="Practice level"
              >
                {levels.map((option) => (
                  <Button
                    key={option}
                    onClick={() => setLevel(option)}
                    pressed={level === option}
                    className={
                      level === option ? "ring-2 ring-blue-500" : undefined
                    }
                  >
                    {option}
                  </Button>
                ))}
              </div>
              <p className="my-3 text-sm text-slate-500">
                {level === "Beginner"
                  ? "Complete one missing word in each line. The next line starts after this one finishes."
                  : level === "Advanced"
                    ? "Extra words in the word bank."
                    : "Arrange the words without hints."}
              </p>
              <Button onClick={() => beginLine(0)} disabled={!ready || error}>
                Start
              </Button>
            </div>
          )}
          <div
            className={
              started ? "mx-0 sm:mx-4 md:mx-40 lg:mx-0 lg:w-full" : "hidden"
            }
          >
            <div className="aspect-video overflow-hidden rounded-lg bg-black shadow-xl">
              <div
                ref={mountRef}
                aria-hidden={started ? undefined : true}
                className="h-full w-full [&_iframe]:h-full [&_iframe]:w-full"
                style={{ opacity: 1 - fadeProgress }}
              />
            </div>
            {started && (
              <div className="mt-2 flex items-center gap-3">
                <Button
                  ariaLabel={`Replay line ${index + 1}`}
                  icon={<RotateCcw />}
                  onClick={() => playLine(index)}
                  disabled={advancing}
                />
                <Button
                  ariaLabel="Previous line"
                  icon={<ChevronLeft />}
                  onClick={() => jumpToLine(index - 1)}
                  disabled={advancing || index === 0}
                />
                <div className="min-w-0 flex-1 text-xs tabular-nums text-slate-500">
                  <div className="mb-0.5 flex justify-between">
                    <span>
                      {Math.floor(videoTime / 60)}:
                      {String(Math.floor(videoTime % 60)).padStart(2, "0")}
                    </span>
                    <span>
                      {Math.floor(videoDuration / 60)}:
                      {String(Math.floor(videoDuration % 60)).padStart(2, "0")}
                    </span>
                  </div>
                  <div className={`relative ${markersStaggered ? "h-16" : "h-12"}`}>
                    <input
                      type="range"
                      min="0"
                      max={progressDuration}
                      step="0.1"
                      value={videoTime}
                      aria-label={`Video position, line ${index + 1} of ${exercise.length}`}
                      onChange={(event) =>
                        seekToTime(Number(event.target.value))
                      }
                      className="relative z-10 m-0 h-7 w-full cursor-pointer appearance-none bg-transparent focus-visible:rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 [&::-moz-range-track]:h-1 [&::-moz-range-track]:rounded-full [&::-moz-range-track]:bg-slate-200 [&::-moz-range-thumb]:size-7 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-transparent [&::-webkit-slider-runnable-track]:h-1 [&::-webkit-slider-runnable-track]:rounded-full [&::-webkit-slider-runnable-track]:bg-slate-200 [&::-webkit-slider-thumb]:-mt-3 [&::-webkit-slider-thumb]:size-7 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-transparent"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute top-0 z-20 flex size-7 -translate-x-1/2 items-center justify-center rounded-full bg-blue-500 text-xs font-bold text-white shadow-sm"
                      style={{
                        left: `calc(${progressRatio * 100}% + ${0.875 - progressRatio * 1.75}rem)`,
                      }}
                    >
                      {index + 1}
                    </span>
                    <div
                      ref={markersRef}
                      className={`absolute inset-x-3.5 top-7 ${markersStaggered ? "h-9" : "h-5"}`}
                    >
                      {exercise.map((segment, markerIndex) => {
                        const isActive = markerIndex === index;

                        return (
                          <button
                            key={markerIndex}
                            type="button"
                            aria-label={`Jump to line ${markerIndex + 1}`}
                            aria-current={isActive ? "true" : undefined}
                            title={`Line ${markerIndex + 1}`}
                            onClick={() => seekToTime(segment.startSeconds)}
                            className={`group absolute ${markerRows[markerIndex] === 1 ? "top-4" : "top-0"} flex size-5 -translate-x-1/2 cursor-pointer items-center justify-center text-slate-700 focus-visible:rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500`}
                            style={{
                              left: `${(segment.startSeconds / progressDuration) * 100}%`,
                            }}
                          >
                            <span
                              className={`grid size-4 place-items-center rounded-full text-[10px] font-bold leading-none shadow-sm ring-1 transition-colors ${
                                isActive
                                  ? "bg-blue-500 text-white ring-blue-500"
                                  : "bg-(--surface) text-slate-700 ring-slate-300 group-hover:bg-blue-500 group-hover:text-white group-hover:ring-blue-400 group-focus-visible:bg-blue-500 group-focus-visible:text-white"
                              }`}
                            >
                              {markerIndex + 1}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
                <Button
                  ariaLabel="Next line"
                  icon={<ChevronRight />}
                  onClick={() => jumpToLine(index + 1)}
                  disabled={advancing || index === exercise.length - 1}
                />
              </div>
            )}
          </div>
          {error && (
            <p role="alert" className="mt-3 text-red-600">
              The video could not be loaded.
            </p>
          )}
          {finished ? (
            <div>
              <p role="status" className="text-lg font-semibold">
                Finished: {score} / {exercise.length} correct.
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <Button
                  onClick={() => {
                    setScore(0);
                    setFinished(false);
                    beginLine(0);
                  }}
                >
                  Try again
                </Button>
                <Button
                  onClick={() => {
                    setScore(0);
                    setFinished(false);
                    exitPractice();
                  }}
                >
                  Change level
                </Button>
              </div>
            </div>
          ) : started ? (
            <div>
              <p className="text-sm font-semibold">
                Line {index + 1} / {exercise.length} · {score} correct
              </p>
              {level === "Beginner" && (
                <p className="mt-2 text-sm text-slate-500">{line.portuguese}</p>
              )}

              <div
                className={`my-3 flex min-h-15 flex-wrap items-center gap-2 rounded-xl border-2 bg-(--surface) p-3 ${wrongAttempt !== null ? "border-red-500" : "border-transparent"}`}
                aria-label="Your answer"
                onDragOver={(event) => {
                  if (played && !advancing) event.preventDefault();
                }}
                onDrop={(event) => {
                  event.preventDefault();
                  const value = event.dataTransfer.getData("text/plain");
                  const id = Number(value);
                  if (
                    value !== "" &&
                    Number.isInteger(id) &&
                    tiles.some((tile) => tile.id === id) &&
                    !selected.includes(id)
                  )
                    chooseWord(id);
                }}
              >
                {level === "Beginner" ? (
                  words.map((word, wordIndex) =>
                    wordIndex === blankIndex ? (
                      <span
                        key={wordIndex}
                        className={`inline-flex min-h-10 min-w-10 items-center justify-center rounded-full border-2 px-2 font-semibold ${wrongAttempt !== null ? "song-word-enter border-red-500 text-red-600" : selected.length ? "border-green-500 text-green-700" : "border-dashed border-slate-400"}`}
                        aria-label="Missing word"
                      >
                        {wrongAttempt !== null
                          ? tiles.find((tile) => tile.id === wrongAttempt)?.word
                          : selected.length
                            ? word
                            : "?"}
                      </span>
                    ) : (
                      <span key={wordIndex} className="font-semibold">
                        {word}
                      </span>
                    ),
                  )
                ) : (
                  <>
                    {selected.map((id) => (
                      <Button
                        key={id}
                        onClick={() =>
                          setSelected((value) =>
                            value.filter((selectedId) => selectedId !== id),
                          )
                        }
                        disabled={advancing}
                      >
                        {tiles.find((tile) => tile.id === id)?.word}
                      </Button>
                    ))}
                    {wrongAttempt !== null && (
                      <Button
                        key={`wrong-${wrongAttempt}`}
                        className="song-word-enter"
                        disabled
                      >
                        {tiles.find((tile) => tile.id === wrongAttempt)?.word}
                      </Button>
                    )}
                  </>
                )}
              </div>
              <div
                className="flex flex-wrap gap-2"
                aria-label="Available words"
              >
                {tiles
                  .filter(
                    ({ id }) => !selected.includes(id) && id !== wrongAttempt,
                  )
                  .map(({ id, word }) => (
                    <Button
                      key={id}
                      onClick={() => chooseWord(id)}
                      draggable={
                        (played || (level === "Beginner" && lineStarted)) &&
                        !advancing &&
                        wrongAttempt === null
                      }
                      onDragStart={(event) =>
                        event.dataTransfer.setData("text/plain", String(id))
                      }
                      disabled={
                        !(played || (level === "Beginner" && lineStarted)) ||
                        advancing ||
                        wrongAttempt !== null
                      }
                    >
                      {word}
                    </Button>
                  ))}
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
