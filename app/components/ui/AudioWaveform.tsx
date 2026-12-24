import { useEffect, useId, useState } from "react";

/** Quantidade de barras do waveform e altura do viewBox SVG. */
const BAR_COUNT = 140;
const VIEW_HEIGHT = 32;

const peaksCache = new Map<string, number[]>();
const pendingPeaks = new Map<string, Promise<number[] | null>>();

let decodeContext: OfflineAudioContext | null = null;

function getDecodeContext() {
  if (decodeContext) return decodeContext;

  const OfflineContext =
    window.OfflineAudioContext ??
    (
      window as typeof window & {
        webkitOfflineAudioContext?: typeof OfflineAudioContext;
      }
    ).webkitOfflineAudioContext;

  if (!OfflineContext) return null;
  decodeContext = new OfflineContext(1, 1, 44100);
  return decodeContext;
}

async function decodePeaks(src: string): Promise<number[] | null> {
  try {
    const response = await fetch(src);
    if (!response.ok) return null;

    const buffer = await response.arrayBuffer();
    const context = getDecodeContext();
    if (!context) return null;

    const audio = await context.decodeAudioData(buffer);
    const channels = Array.from({ length: audio.numberOfChannels }, (_, index) =>
      audio.getChannelData(index),
    );
    if (channels.length === 0) return null;

    const sampleCount = channels[0].length;
    const blockSize = Math.max(1, Math.ceil(sampleCount / BAR_COUNT));
    const rawPeaks: number[] = [];

    for (let bar = 0; bar < BAR_COUNT; bar += 1) {
      const start = bar * blockSize;
      const end = Math.min(sampleCount, start + blockSize);
      let peak = 0;

      for (const channel of channels) {
        for (let index = start; index < end; index += 1) {
          const value = Math.abs(channel[index]);
          if (value > peak) peak = value;
        }
      }

      rawPeaks.push(peak);
    }

    const max = Math.max(...rawPeaks, 0.0001);
    return rawPeaks.map((peak) => Math.max(0.08, peak / max));
  } catch {
    return null;
  }
}

function loadPeaks(src: string) {
  const cached = peaksCache.get(src);
  if (cached) return Promise.resolve(cached);

  const pending = pendingPeaks.get(src);
  if (pending) return pending;

  const request = decodePeaks(src).then((peaks) => {
    pendingPeaks.delete(src);
    if (peaks) peaksCache.set(src, peaks);
    return peaks;
  });
  pendingPeaks.set(src, request);
  return request;
}

type AudioWaveformProps = {
  src: string;
  /** Progresso de reprodução entre 0 e 1. */
  progress: number;
  className?: string;
};

/**
 * Waveform decorativo do áudio, com barras normais em cinza e a parte já
 * tocada em azul. O áudio é decodificado no browser com a Web Audio API e os
 * picos ficam em cache por URL, sem dependência externa.
 */
export function AudioWaveform({
  src,
  progress,
  className = "",
}: AudioWaveformProps) {
  const [peaks, setPeaks] = useState<number[] | null>(
    () => peaksCache.get(src) ?? null,
  );
  const clipId = `waveform-${useId().replace(/:/g, "")}`;

  useEffect(() => {
    const cached = peaksCache.get(src);
    if (cached) {
      setPeaks(cached);
      return;
    }

    setPeaks(null);
    let active = true;
    void loadPeaks(src).then((next) => {
      if (active) setPeaks(next ?? []);
    });

    return () => {
      active = false;
    };
  }, [src]);

  const ratio = Math.max(0, Math.min(1, progress));
  if (peaks?.length === 0) return null;

  const bars = (keyPrefix: string) =>
    peaks?.map((peak, index) => {
      const height = Math.max(1.5, peak * (VIEW_HEIGHT - 2));
      return (
        <rect
          key={`${keyPrefix}-${index}`}
          x={index + 0.2}
          y={(VIEW_HEIGHT - height) / 2}
          width={0.6}
          height={height}
          rx={0.3}
        />
      );
    });

  return (
    <div aria-hidden="true" className={`overflow-hidden ${className}`}>
      {peaks ? (
        <svg
          viewBox={`0 0 ${BAR_COUNT} ${VIEW_HEIGHT}`}
          preserveAspectRatio="none"
          className="block h-full w-full"
        >
          <defs>
            <clipPath id={clipId}>
              <rect
                x="0"
                y="0"
                width={ratio * BAR_COUNT}
                height={VIEW_HEIGHT}
              />
            </clipPath>
          </defs>
          <g className="fill-slate-300 dark:fill-slate-700">
            {bars("base")}
          </g>
          <g clipPath={`url(#${clipId})`} className="fill-blue-500">
            {bars("progress")}
          </g>
        </svg>
      ) : (
        <div className="h-full w-full animate-pulse rounded-sm bg-slate-100 dark:bg-slate-800" />
      )}
    </div>
  );
}
