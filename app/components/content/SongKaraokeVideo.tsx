import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, RotateCcw } from "lucide-react";

import { Button } from "@/components/ui/Button";
import type { Song } from "@/data/content/songs/types";
import { loadYouTubeApi, type YouTubePlayer } from "@/utils/youtube-iframe-api";

type Props = {
  src: string;
  segments: NonNullable<Song["choiceExercise"]>;
  onTimeUpdate: (seconds: number) => void;
};

export function SongKaraokeVideo({ src, segments, onTimeUpdate }: Props) {
  const mountRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<YouTubePlayer | null>(null);
  const [error, setError] = useState(false);
  const [videoTime, setVideoTime] = useState(0);
  const [videoDuration, setVideoDuration] = useState(0);
  const videoId = new URL(src).searchParams.get("v");
  const progressDuration = videoDuration || segments.at(-1)?.endSeconds || 1;
  const progressRatio = Math.max(0, Math.min(1, videoTime / progressDuration));
  const lineIndex = segments.reduce(
    (latest, segment, index) => videoTime >= segment.startSeconds ? index : latest,
    0,
  );

  function seekTo(seconds: number) {
    const player = playerRef.current;
    if (!player) return;
    player.seekTo(seconds, true);
    player.playVideo();
    setVideoTime(seconds);
    onTimeUpdate(seconds);
  }

  function jumpToLine(index: number) {
    const segment = segments[index];
    if (segment) seekTo(segment.startSeconds);
  }

  function replayLine() {
    if (!segments.length) return;
    seekTo(lineIndex === 0 && videoTime < segments[0].startSeconds ? 0 : segments[lineIndex].startSeconds);
  }

  useEffect(() => {
    const mount = mountRef.current;
    if (!videoId || !mount) return;
    let disposed = false;
    let timer: number | undefined;
    const target = document.createElement("div");
    mount.appendChild(target);

    loadYouTubeApi().then((YT) => {
      if (disposed) return;
      playerRef.current = new YT.Player(target, {
        videoId,
        playerVars: { playsinline: 1, controls: segments.length ? 0 : 1, origin: window.location.origin },
        events: {
          onReady: () => {
            if (disposed) return;
            setVideoDuration(playerRef.current?.getDuration() || segments.at(-1)?.endSeconds || 0);
            timer = window.setInterval(() => {
              const time = playerRef.current?.getCurrentTime() ?? 0;
              setVideoTime(time);
              onTimeUpdate(time);
              const duration = playerRef.current?.getDuration() ?? 0;
              if (duration > 0) setVideoDuration(duration);
            }, 100);
          },
          onError: () => { if (!disposed) setError(true); },
        },
      });
    }).catch(() => { if (!disposed) setError(true); });

    return () => {
      disposed = true;
      if (timer !== undefined) window.clearInterval(timer);
      playerRef.current?.destroy();
      playerRef.current = null;
      mount.replaceChildren();
      onTimeUpdate(0);
    };
  }, [videoId, onTimeUpdate, segments]);

  return (
    <>
      <div ref={mountRef} className="aspect-video w-full overflow-hidden rounded-lg bg-black [&_iframe]:h-full [&_iframe]:w-full" />
      {segments.length > 0 && (
        <div className="mt-2 flex items-center gap-3">
          <Button ariaLabel={`Replay line ${lineIndex + 1}`} icon={<RotateCcw />} onClick={replayLine} disabled={!playerRef.current} />
          <Button ariaLabel="Previous line" icon={<ChevronLeft />} onClick={() => jumpToLine(lineIndex - 1)} disabled={!playerRef.current || lineIndex === 0} />
          <div className="min-w-0 flex-1 text-xs tabular-nums text-slate-500">
            <div className="mb-0.5 flex justify-between">
              <span>{Math.floor(videoTime / 60)}:{String(Math.floor(videoTime % 60)).padStart(2, "0")}</span>
              <span>{Math.floor(videoDuration / 60)}:{String(Math.floor(videoDuration % 60)).padStart(2, "0")}</span>
            </div>
            <div className="relative h-12">
              <input
                type="range"
                min="0"
                max={progressDuration}
                step="0.1"
                value={videoTime}
                aria-label={`Video position, line ${lineIndex + 1} of ${segments.length}`}
                onChange={(event) => seekTo(Number(event.target.value))}
                className="relative z-10 m-0 h-7 w-full cursor-pointer appearance-none bg-transparent focus-visible:rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 [&::-moz-range-track]:h-1 [&::-moz-range-track]:rounded-full [&::-moz-range-track]:bg-slate-200 [&::-moz-range-thumb]:size-7 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-transparent [&::-webkit-slider-runnable-track]:h-1 [&::-webkit-slider-runnable-track]:rounded-full [&::-webkit-slider-runnable-track]:bg-slate-200 [&::-webkit-slider-thumb]:-mt-3 [&::-webkit-slider-thumb]:size-7 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-transparent"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-0 z-20 flex size-7 -translate-x-1/2 items-center justify-center rounded-full bg-blue-500 text-xs font-bold text-white shadow-sm"
                style={{ left: `calc(${progressRatio * 100}% + ${0.875 - progressRatio * 1.75}rem)` }}
              >
                {lineIndex + 1}
              </span>
              <div className="absolute inset-x-3.5 top-7 h-5">
                {segments.map((segment, index) => (
                  <button
                    key={index}
                    type="button"
                    aria-label={`Jump to line ${index + 1}`}
                    title={`Line ${index + 1}`}
                    onClick={() => jumpToLine(index)}
                    className="absolute top-0 flex size-5 -translate-x-1/2 items-center justify-center text-slate-700 focus-visible:rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
                    style={{ left: `${segment.startSeconds / progressDuration * 100}%` }}
                  >
                    <svg aria-hidden="true" viewBox="0 0 12 14" className="size-3 fill-current">
                      <path d="M6 1C4.5 3.5 1.5 6.5 1.5 9a4.5 4.5 0 0 0 9 0C10.5 6.5 7.5 3.5 6 1Z" />
                    </svg>
                  </button>
                ))}
              </div>
            </div>
          </div>
          <Button ariaLabel="Next line" icon={<ChevronRight />} onClick={() => jumpToLine(lineIndex + 1)} disabled={!playerRef.current || lineIndex === segments.length - 1} />
        </div>
      )}
      {error && <p role="alert" className="text-red-600">The video could not be loaded.</p>}
    </>
  );
}
