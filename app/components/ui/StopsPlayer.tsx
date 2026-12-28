import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import {
  AudioLines,
  ChevronLeft,
  ChevronRight,
  LoaderCircle,
  Pause,
  Play,
  Rabbit,
  RotateCcw,
  Turtle,
} from "lucide-react";

import { Button } from "@/components/ui/Button";
import { AudioWaveform } from "@/components/ui/AudioWaveform";
import {
  audioElementOwner,
  releaseAudio,
  startAudio,
} from "@/utils/audio-playback";
import {
  loadYouTubeApi,
  youTubeVideoId,
  type YouTubePlayer,
} from "@/utils/youtube-iframe-api";

export type StopsMedia =
  | { kind: "audio"; src: string; title?: string }
  | { kind: "video"; src: string; title?: string; poster?: string }
  | { kind: "youtube"; url: string; title?: string };

/** Uma frase/trecho com MP3 próprio; cada clip é um stop do player. */
export type StopsPlayerClip = {
  src: string;
  label?: string;
};

export type MediaStop = {
  /** Segundo absoluto na mídia onde o stop fica. */
  time: number;
  /** Texto do marcador; por padrão "Stop N". */
  label?: string;
  /** Sobrescreve `pauseOnStop` só neste stop. */
  pause?: boolean;
  /** Início do trecho de resposta desta pergunta. */
  replayStart?: number;
  /** Fim do trecho de resposta desta pergunta. */
  replayEnd?: number;
};

export type StopsPlayerState = {
  currentTime: number;
  duration: number;
  isPlaying: boolean;
  isReady: boolean;
  isReplaying: boolean;
  /** Índice do stop atual; -1 antes do primeiro. */
  activeIndex: number;
  activeStop: MediaStop | null;
  play: () => void;
  pause: () => void;
  toggle: () => void;
  goToStop: (index: number) => void;
  /** Repete o trecho do stop ativo (`replayStart`–`replayEnd`) e pausa no fim. */
  replay: () => void;
};

type SharedProps = {
  /** Pausa a mídia ao chegar em um stop (Edpuzzle/audiobook). */
  pauseOnStop?: boolean;
  /**
   * Com `pauseOnStop`, só pausa nos stops quando a reprodução veio de um salto
   * para um stop (ex.: botões de trecho). O play principal toca direto até o
   * fim.
   */
  pauseOnStopAfterJump?: boolean;
  onStop?: (stop: MediaStop, index: number) => void;
  onTimeUpdate?: (seconds: number, duration: number) => void;
  /** Onde o conteúdo do stop aparece: nenhum (songs), embaixo (audiobooks) ou à direita (TED-Ed). */
  placement?: "none" | "below" | "right";
  renderCompanion?: (state: StopsPlayerState) => ReactNode;
  /** Controle visual antes do botão de play/pause (ex.: ícone da tartaruga). */
  beforePlay?: ReactNode;
  /** Classes do bloco de controles (ex.: card branco em volta do player). */
  controlsClassName?: string;
  showPlayPause?: boolean;
  showStopControls?: boolean;
  /**
   * Mostra o botão de repetir o trecho do stop ativo. Desligue quando a tela
   * já oferece um botão Rewatch próprio (ex.: perguntas do vídeo TED-Ed).
   */
  showReplay?: boolean;
  /**
   * Mostra o botão de velocidade (coelho: normal, tartaruga: 0,75x). Ligado
   * por padrão só em áudio único (parágrafo/capítulo); vídeos e frases usam
   * o player sem esse controle.
   */
  showPlaybackRate?: boolean;
  /**
   * Mostra o índice do stop num círculo sobre a barra. Desligue para usar um
   * thumb comum, que desliza sem número (usado nas frases do audiobook).
   */
  showStopNumber?: boolean;
  /** Mostra o waveform do áudio abaixo da barra (somente áudio, não vídeo). */
  showWaveform?: boolean;
  /** Nome do stop nos rótulos: "line", "sentence", "question"... */
  stopLabel?: string;
  /**
   * Desenho do marcador na barra: "pin" (padrão) ou o número do stop.
   */
  markerStyle?: "pin" | "number";
  className?: string;
  /** Controle extra no fim da linha de controles (depois do botão próximo). */
  extraControls?: ReactNode;
  /** Conteúdo abaixo dos controles e antes da pergunta (ex.: script). */
  afterControls?: ReactNode;
  /**
   * No mobile, coloca anterior + barra + próximo numa linha abaixo dos
   * botões. Ligado só onde há espaço curto (vídeo Edpuzzle/TED-Ed).
   */
  stackControlsOnMobile?: boolean;
  /**
   * Pré-carregamento do áudio. Use "auto" onde o player busca a posição o
   * tempo todo (frases do audiobook): no celular o `metadata` costuma ser
   * ignorado e o seek até um trecho ainda não baixado cai em outro ponto.
   */
  preload?: "none" | "metadata" | "auto";
};

export type StopsPlayerProps = SharedProps & {
  /** Mídia única (áudio/vídeo/YouTube) com stops por tempo. */
  media?: StopsMedia;
  stops?: readonly MediaStop[];
  /** Alternativa ao `media`: um MP3 por clip, tocados em sequência. */
  clips?: readonly StopsPlayerClip[];
};

const formatTime = (seconds: number) => {
  const safe = Number.isFinite(seconds) ? Math.max(0, seconds) : 0;
  const minutes = Math.floor(safe / 60);
  const rest = Math.floor(safe % 60);

  return `${minutes}:${String(rest).padStart(2, "0")}`;
};

const stopMarkerPath =
  "M6 1C4.5 3.5 1.5 6.5 1.5 9a4.5 4.5 0 0 0 9 0C10.5 6.5 7.5 3.5 6 1Z";

/** Largura visual de cada marcador na barra (size-5). */
const MARKER_SIZE_PX = 20;
/** Espaço mínimo entre dois marcadores antes de escalonar em duas alturas. */
const MARKER_MIN_GAP_PX = MARKER_SIZE_PX + 2;

type PlayerControlsProps = {
  currentTime: number;
  progressDuration: number;
  activeIndex: number;
  stops: readonly MediaStop[];
  stopLabel: string;
  isReady: boolean;
  isPlaying: boolean;
  error: boolean;
  showPlayPause: boolean;
  showStopControls: boolean;
  showReplay: boolean;
  /** Mostra o índice do stop num círculo sobre a barra; desligue para um thumb comum. */
  showStopNumber: boolean;
  markerStyle: "pin" | "number";
  showPlaybackRate: boolean;
  playbackRate: 1 | 0.75;
  onTogglePlaybackRate: () => void;
  extraControls?: ReactNode;
  beforePlay?: ReactNode;
  stackControlsOnMobile: boolean;
  previousDisabled: boolean;
  nextDisabled: boolean;
  onToggle: () => void;
  onReplay: () => void;
  onPrevious: () => void;
  onNext: () => void;
  onJump: (index: number) => void;
  onSeek: (seconds: number) => void;
  /** Áudio cujo waveform aparece abaixo da barra; ausente em vídeo/YouTube. */
  waveformSrc?: string;
};

function PlayerControls({
  currentTime,
  progressDuration,
  activeIndex,
  stops,
  stopLabel,
  isReady,
  isPlaying,
  error,
  showPlayPause,
  showStopControls,
  showReplay,
  showStopNumber,
  markerStyle,
  showPlaybackRate,
  playbackRate,
  onTogglePlaybackRate,
  extraControls,
  beforePlay,
  stackControlsOnMobile,
  previousDisabled,
  nextDisabled,
  onToggle,
  onReplay,
  onPrevious,
  onNext,
  onJump,
  onSeek,
  waveformSrc,
}: PlayerControlsProps) {
  const progressRatio = Math.max(
    0,
    Math.min(1, currentTime / progressDuration),
  );
  const hasWaveform = Boolean(waveformSrc);
  const visibleStopIndex = Math.max(0, activeIndex);
  const hasStops = stops.length > 0;
  const showNumber = showStopNumber && hasStops;
  const thumbClassName = showStopNumber
    ? "[&::-moz-range-thumb]:size-7 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-transparent [&::-webkit-slider-thumb]:-mt-3 [&::-webkit-slider-thumb]:size-7 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-transparent"
    : "[&::-moz-range-thumb]:size-4 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-slate-400 [&::-webkit-slider-thumb]:-mt-1.5 [&::-webkit-slider-thumb]:size-4 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-slate-400";

  // Marcadores próximos (comum no mobile) se sobrepõem. Medimos a barra e,
  // quando não cabem lado a lado, distribuímos em duas alturas.
  const markersRef = useRef<HTMLDivElement>(null);
  const [trackWidth, setTrackWidth] = useState(0);

  useEffect(() => {
    const element = markersRef.current;
    if (!element) return;

    const update = () => setTrackWidth(element.getBoundingClientRect().width);

    update();

    if (typeof ResizeObserver === "undefined") {
      window.addEventListener("resize", update);
      return () => window.removeEventListener("resize", update);
    }

    const observer = new ResizeObserver(update);
    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  const { markerRows, staggered } = useMemo(() => {
    if (!trackWidth || stops.length === 0) {
      return { markerRows: stops.map(() => 0), staggered: false };
    }

    const lastX = [-Infinity, -Infinity];
    const rows = stops.map((stop) => {
      // Um MP3 defasado pode reportar duração menor que o último stop; limitar
      // o x mantém o marcador dentro da barra e o escalonamento coerente.
      const x = Math.min(
        trackWidth,
        Math.max(0, (stop.time / progressDuration) * trackWidth),
      );
      let row = 0;

      if (x - lastX[0] < MARKER_MIN_GAP_PX) {
        if (x - lastX[1] >= MARKER_MIN_GAP_PX) {
          row = 1;
        } else {
          // As duas alturas estão cheias: usa a que tem mais espaço livre.
          row = lastX[0] <= lastX[1] ? 0 : 1;
        }
      }

      lastX[row] = x;
      return row;
    });

    return { markerRows: rows, staggered: rows.includes(1) };
  }, [stops, progressDuration, trackWidth]);

  return (
    <div
      className={
        stackControlsOnMobile
          ? "flex shrink-0 flex-wrap items-center gap-3"
          : "flex shrink-0 items-center gap-3"
      }
      role="group"
      aria-label={`${stopLabel} controls`}
    >
      {beforePlay}
      {showPlayPause && (
        <Button
          ariaLabel={isPlaying ? "Pause" : "Play"}
          icon={
            !isReady && !error ? (
              <LoaderCircle className="animate-spin" />
            ) : isPlaying ? (
              <Pause />
            ) : (
              <Play />
            )
          }
          onClick={onToggle}
          disabled={!isReady || error}
        />
      )}
      {showPlaybackRate && showPlayPause && (
        <Button
          ariaLabel={`Playback speed: ${playbackRate === 1 ? "normal" : "slow"}. Click to switch to ${playbackRate === 1 ? "slow" : "normal"}.`}
          icon={playbackRate === 1 ? <Rabbit /> : <Turtle />}
          pressed={playbackRate === 0.75}
          onClick={onTogglePlaybackRate}
          disabled={!isReady || error}
        />
      )}
      {showReplay && showStopControls && hasStops && (
        <Button
          ariaLabel={`Replay ${stopLabel} ${visibleStopIndex + 1}`}
          icon={<RotateCcw />}
          onClick={onReplay}
          disabled={!isReady || error}
        />
      )}
      {/* Só no vídeo (com `stackControlsOnMobile`) anterior + barra + próximo
          ficam numa linha embaixo dos botões no mobile; os demais players
          mantêm a barra no meio, como antes. */}
      <div
        className={
          stackControlsOnMobile
            ? "order-last flex w-full min-w-0 items-center gap-3 sm:order-none sm:contents"
            : "contents"
        }
      >
        {showStopControls && hasStops && (
          <Button
            ariaLabel={`Previous ${stopLabel}`}
            icon={<ChevronLeft />}
            onClick={onPrevious}
            disabled={previousDisabled}
          />
        )}
        <div className="min-w-0 flex-1">
          <div className="text-xs tabular-nums text-slate-500">
            <div className="mb-0.5 flex justify-between">
              <span>{formatTime(currentTime)}</span>
              <span>{formatTime(progressDuration)}</span>
            </div>
            <div
              className={`relative ${
                hasWaveform
                  ? staggered
                    ? "h-22"
                    : "h-18"
                  : staggered
                    ? "h-16"
                    : "h-12"
              }`}
            >
              <input
                type="range"
                min="0"
                max={progressDuration}
                step="any"
                value={Math.min(currentTime, progressDuration)}
                aria-label={
                  hasStops
                    ? `Media position, ${stopLabel} ${visibleStopIndex + 1} of ${stops.length}`
                    : "Media position"
                }
                onChange={(event) => onSeek(Number(event.target.value))}
                className={`relative z-10 m-0 h-7 w-full cursor-pointer appearance-none bg-transparent focus-visible:rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 [&::-moz-range-track]:h-1 [&::-moz-range-track]:rounded-full [&::-moz-range-track]:bg-slate-200 [&::-webkit-slider-runnable-track]:h-1 [&::-webkit-slider-runnable-track]:rounded-full [&::-webkit-slider-runnable-track]:bg-slate-200 ${thumbClassName}`}
              />
              {showNumber && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 z-20 flex size-7 -translate-x-1/2 items-center justify-center rounded-full bg-slate-500 text-xs font-bold text-white shadow-sm"
                  style={{
                    left: `calc(${progressRatio * 100}% + ${0.875 - progressRatio * 1.75}rem)`,
                  }}
                >
                  {visibleStopIndex + 1}
                </span>
              )}
              {waveformSrc && (
                <AudioWaveform
                  src={waveformSrc}
                  progress={progressRatio}
                  className="pointer-events-none absolute inset-x-3.5 top-7 h-6"
                />
              )}
              <div
                ref={markersRef}
                className={`absolute inset-x-3.5 ${hasWaveform ? "top-13" : "top-7"} ${staggered ? "h-9" : "h-5"}`}
              >
                {stops.map((stop, index) => {
                  const isActive = index === activeIndex;
                  const stopPercent = Math.min(
                    100,
                    Math.max(0, (stop.time / progressDuration) * 100),
                  );

                  return (
                    <button
                      key={`${stop.time}-${index}`}
                      type="button"
                      aria-label={`Jump to ${stopLabel} ${index + 1}`}
                      aria-current={isActive ? "true" : undefined}
                      title={stop.label ?? `${stopLabel} ${index + 1}`}
                      onClick={() => onJump(index)}
                      className={`group absolute ${markerRows[index] === 1 ? "top-4" : "top-0"} flex size-5 -translate-x-1/2 cursor-pointer items-center justify-center text-slate-700 focus-visible:rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500`}
                      style={{
                        left: `${stopPercent}%`,
                      }}
                    >
                      {markerStyle === "number" ? (
                        <span
                          className={`grid size-4 place-items-center rounded-full text-[10px] font-bold leading-none shadow-sm ring-1 transition-colors ${
                            isActive
                              ? "bg-slate-500 text-white ring-slate-500"
                              : "bg-(--surface) text-slate-700 ring-slate-300 group-hover:bg-slate-500 group-hover:text-white group-hover:ring-slate-400 group-focus-visible:bg-slate-500 group-focus-visible:text-white"
                          }`}
                        >
                          {index + 1}
                        </span>
                      ) : (
                        <svg
                          aria-hidden="true"
                          viewBox="0 0 12 14"
                          className={`size-3 fill-current transition-colors ${
                            isActive
                              ? "text-slate-500"
                              : "group-hover:text-slate-500 group-focus-visible:text-slate-500"
                          }`}
                        >
                          <path d={stopMarkerPath} />
                        </svg>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
        {/* Um único stop (por exemplo, a pergunta única do TED-Ed) não tem
            próximo: o botão Next só faz sentido com mais de um stop. */}
        {showStopControls && hasStops && stops.length > 1 && (
          <Button
            ariaLabel={`Next ${stopLabel}`}
            icon={<ChevronRight />}
            onClick={onNext}
            disabled={nextDisabled}
          />
        )}
        {extraControls}
      </div>
    </div>
  );
}

function PlayerLayout({
  mediaView,
  controls,
  afterControls,
  errorMessage,
  companion,
  placement,
  className,
  controlsClassName,
}: {
  mediaView: ReactNode;
  controls: ReactNode;
  afterControls?: ReactNode;
  errorMessage: ReactNode;
  companion: ReactNode;
  placement: "none" | "below" | "right";
  className: string;
  controlsClassName?: string;
}) {
  if (placement === "right") {
    return (
      <div
        // Em duas colunas a linha ocupa a altura disponível: o vídeo encolhe
        // (min-h-0 na coluna e no media) para o conteúdo caber sem rolagem.
        className={`grid gap-4 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:grid-rows-[minmax(0,1fr)] ${className}`}
      >
        <div className="flex min-h-0 min-w-0 flex-col">
          {mediaView}
          {controls}
          {afterControls}
          {errorMessage}
        </div>
        {/* Em duas colunas a altura da linha vem só do vídeo/controles; a
            pergunta fica absoluta dentro da própria coluna e rola por dentro.
            Assim alternativas longas não aumentam o modal nem deslocam o vídeo. */}
        {companion && (
          <div className="min-h-0 min-w-0 lg:relative">
            <div className="lg:absolute lg:inset-0 lg:overflow-y-auto">
              {companion}
            </div>
          </div>
        )}
      </div>
    );
  }

  if (placement === "below") {
    return (
      <div className={`grid gap-4 ${className}`}>
        <div className={`min-w-0 ${controlsClassName ?? ""}`}>
          {mediaView}
          {controls}
          {afterControls}
          {errorMessage}
        </div>
        {companion && <div className="min-w-0">{companion}</div>}
      </div>
    );
  }

  return (
    <div className={`min-w-0 ${className}`}>
      {mediaView}
      {controls}
      {afterControls}
      {errorMessage}
      {companion && <div className="mt-3 min-w-0">{companion}</div>}
    </div>
  );
}

/**
 * Player único para áudio e vídeo (YouTube ou arquivo) com stops na linha do
 * tempo. Cada stop é um marcador clicável; com `pauseOnStop`, a mídia pausa
 * exatamente nele e o consumidor pode abrir uma pergunta (TED-Ed) ou repetir
 * uma frase (audiobook) pelo `renderCompanion`.
 *
 * Com `clips`, o player toca um MP3 por frase em sequência e a linha do tempo
 * mostra a duração somada, cada clip sendo um stop.
 */
export function StopsPlayer(props: StopsPlayerProps) {
  if (props.clips && props.clips.length > 0) {
    return <ClipsStopsPlayer {...props} clips={props.clips} />;
  }

  if (!props.media) return null;

  return <SingleMediaStopsPlayer {...props} media={props.media} />;
}

function SingleMediaStopsPlayer({
  media,
  stops = [],
  pauseOnStop = false,
  pauseOnStopAfterJump = false,
  onStop,
  onTimeUpdate,
  placement = "none",
  renderCompanion,
  beforePlay,
  controlsClassName,
  showPlayPause = true,
  showStopControls = true,
  showReplay = true,
  showStopNumber = false,
  showWaveform = false,
  markerStyle = "number",
  showPlaybackRate = media.kind === "audio",
  stopLabel = "stop",
  className = "",
  extraControls,
  afterControls,
  stackControlsOnMobile = false,
  preload = "metadata",
}: StopsPlayerProps & { media: StopsMedia }) {
  const youtubeMountRef = useRef<HTMLDivElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const youtubeRef = useRef<YouTubePlayer | null>(null);
  const previousTimeRef = useRef(0);
  /** Marca que o último salto de tempo veio de um seek nosso, não do áudio. */
  const seekRequestedRef = useRef(false);
  const lastUiSyncRef = useRef(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const [isReplaying, setIsReplaying] = useState(false);
  const [replayingStopIndex, setReplayingStopIndex] = useState<number | null>(
    null,
  );
  const replayEndRef = useRef<number | null>(null);
  const replayStartRef = useRef<number | null>(null);
  const [error, setError] = useState(false);
  const [playbackRate, setPlaybackRate] = useState<1 | 0.75>(1);
  const playbackRateRef = useRef<1 | 0.75>(1);

  const sortedStops = useMemo(
    () => [...stops].sort((a, b) => a.time - b.time),
    [stops],
  );
  const mediaKey =
    media.kind === "youtube"
      ? `youtube:${media.url}`
      : `${media.kind}:${media.src}`;
  // Um vídeo do YouTube sem stops mantém os controles nativos, como antes.
  const hasCustomControls = media.kind !== "youtube" || sortedStops.length > 0;

  // O intervalo de 100ms lê os refs para não recriar o player a cada render.
  const stopsRef = useRef(sortedStops);
  stopsRef.current = sortedStops;
  const pauseOnStopRef = useRef(pauseOnStop);
  pauseOnStopRef.current = pauseOnStop;
  const pauseOnStopAfterJumpRef = useRef(pauseOnStopAfterJump);
  pauseOnStopAfterJumpRef.current = pauseOnStopAfterJump;
  const stopPauseArmedRef = useRef(!pauseOnStopAfterJump);
  const onStopRef = useRef(onStop);
  onStopRef.current = onStop;
  const onTimeUpdateRef = useRef(onTimeUpdate);
  onTimeUpdateRef.current = onTimeUpdate;

  const mediaElement = () => audioRef.current ?? videoRef.current;

  const claimAudioPlayback = () => {
    const element = audioRef.current;
    if (element) startAudio(audioElementOwner(element));
  };

  const releaseAudioPlayback = () => {
    const element = audioRef.current;
    if (element) releaseAudio(audioElementOwner(element));
  };

  const readTime = () =>
    youtubeRef.current
      ? youtubeRef.current.getCurrentTime()
      : (mediaElement()?.currentTime ?? 0);

  const readDuration = () => {
    const value = youtubeRef.current
      ? youtubeRef.current.getDuration()
      : (mediaElement()?.duration ?? 0);

    return Number.isFinite(value) ? Math.max(0, value) : 0;
  };

  const applyPlaybackRate = (rate: 1 | 0.75) => {
    playbackRateRef.current = rate;
    setPlaybackRate(rate);

    const element = mediaElement();
    if (element) element.playbackRate = rate;
    youtubeRef.current?.setPlaybackRate?.(rate);
  };

  const togglePlaybackRate = () =>
    applyPlaybackRate(playbackRateRef.current === 1 ? 0.75 : 1);

  const play = () => {
    if (pauseOnStopAfterJumpRef.current) stopPauseArmedRef.current = false;

    if (youtubeRef.current) {
      youtubeRef.current.playVideo();
      return;
    }

    if (media.kind === "audio") {
      claimAudioPlayback();

      // O pauseOnStop pausa um pouco antes do próximo stop para o trecho anterior continuar ativo. Ao retomar, pula para o stop de verdade para não repetir o trecho anterior — a margem cobre o seek impreciso do MP3 no celular.
      const time = readTime();
      const upcoming = sortedStops.find(
        (stop) => stop.time > time && stop.time - time <= 0.3,
      );
      if (upcoming) seek(upcoming.time);
    }

    const element = mediaElement();
    if (element) element.playbackRate = playbackRateRef.current;

    void element?.play().catch(() => {});
  };

  const pause = () => {
    if (youtubeRef.current) {
      youtubeRef.current.pauseVideo();
      return;
    }

    if (media.kind === "audio") releaseAudioPlayback();
    mediaElement()?.pause();
  };

  const seek = (seconds: number) => {
    const target = Math.max(0, seconds);

    if (youtubeRef.current) {
      youtubeRef.current.seekTo(target, true);
    } else {
      const element = mediaElement();
      if (element) element.currentTime = target;
    }

    previousTimeRef.current = target;
    seekRequestedRef.current = true;
    setCurrentTime(target);
  };

  const seekAndPlay = (seconds: number) => {
    seek(seconds);
    play();
  };

  const goToStop = (index: number) => {
    setIsReplaying(false);
    setReplayingStopIndex(null);
    replayEndRef.current = null;
    replayStartRef.current = null;

    const stop = sortedStops[index];

    if (!stop) {
      if (index < 0) seekAndPlay(0);
      return;
    }

    seekAndPlay(stop.time);
    if (pauseOnStopRef.current && pauseOnStopAfterJumpRef.current) {
      stopPauseArmedRef.current = true;
    }
  };

  const toggle = () => {
    if (isPlaying) pause();
    else play();
  };

  useEffect(() => {
    if (media.kind !== "youtube") return;

    const mount = youtubeMountRef.current;
    const videoId = youTubeVideoId(media.url);

    if (!mount || !videoId) {
      setError(true);
      return;
    }

    let disposed = false;
    const target = document.createElement("div");
    mount.appendChild(target);

    loadYouTubeApi()
      .then((YT) => {
        if (disposed) return;

        youtubeRef.current = new YT.Player(target, {
          videoId,
          playerVars: {
            playsinline: 1,
            controls: hasCustomControls ? 0 : 1,
            origin: window.location.origin,
            // Mantém as legendas desligadas nos vídeos do TED-Ed.
            cc_load_policy: 0,
          },
          events: {
            onReady: () => {
              if (disposed) return;
              setIsReady(true);
              setDuration(readDuration());
              youtubeRef.current?.setPlaybackRate?.(playbackRateRef.current);
              try {
                // `cc_load_policy` só define o padrão; esta opção força o
                // player a não carregar a faixa de legendas.
                youtubeRef.current?.setOption?.("captions", "track", {});
              } catch {
                // Player antigo ou vídeo sem legendas: nada a fazer.
              }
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
      youtubeRef.current?.destroy();
      youtubeRef.current = null;
      mount.replaceChildren();
      setIsReady(false);
      setIsPlaying(false);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mediaKey, hasCustomControls]);

  useEffect(() => {
    if (media.kind === "youtube") return;

    const element =
      media.kind === "audio" ? audioRef.current : videoRef.current;

    if (!element) return;

    const handleLoaded = () => {
      setDuration(readDuration());
      element.playbackRate = playbackRateRef.current;
      setIsReady(true);
    };
    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);
    const handleTime = () => setCurrentTime(element.currentTime);
    const handleEnded = () => {
      setIsPlaying(false);
      // Repetição do último trecho vai até o fim da mídia: ao terminar, solta o destaque.
      setIsReplaying(false);
      setReplayingStopIndex(null);
      replayEndRef.current = null;
      replayStartRef.current = null;
    };
    const handleError = () => setError(true);

    element.addEventListener("loadedmetadata", handleLoaded);
    element.addEventListener("play", handlePlay);
    element.addEventListener("pause", handlePause);
    element.addEventListener("timeupdate", handleTime);
    element.addEventListener("ended", handleEnded);
    element.addEventListener("error", handleError);

    if (element.readyState >= 1) handleLoaded();

    return () => {
      element.removeEventListener("loadedmetadata", handleLoaded);
      element.removeEventListener("play", handlePlay);
      element.removeEventListener("pause", handlePause);
      element.removeEventListener("timeupdate", handleTime);
      element.removeEventListener("ended", handleEnded);
      element.removeEventListener("error", handleError);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mediaKey, media.kind]);

  useEffect(() => {
    if (!isReady) return;

    const tick = () => {
      const time = readTime();
      const total = readDuration();

      // O rAF roda a 60 fps para o cruzamento de um stop ser exato; a UI
      // (barra, tempo, destaque) continua atualizando a cada ~80 ms como antes.
      const now = performance.now();
      if (now - lastUiSyncRef.current >= 80) {
        lastUiSyncRef.current = now;

        if (total > 0) setDuration(total);
        setCurrentTime(time);

        if (media.kind === "youtube" && youtubeRef.current) {
          setIsPlaying(youtubeRef.current.getPlayerState() === 1);
        }

        onTimeUpdateRef.current?.(time, total);
      }

      const previous = previousTimeRef.current;
      // Só considera que "passou" por um stop quando o tempo avançou sozinho; um salto nosso (arrastar a barra, pular para um stop) não dispara pausas perdidas. A marca vem do `seek()`, e não do tamanho do salto: no celular o polling atrasa e um avanço real pode passar de 1 s.
      const seeked = seekRequestedRef.current;
      seekRequestedRef.current = false;
      const replayEnd = replayEndRef.current;

      if (replayEnd !== null) {
        if (!seeked && replayEnd > previous && replayEnd <= time + 0.02) {
          pause();
          replayEndRef.current = null;
          setIsReplaying(false);
          setReplayingStopIndex(null);
          // Para no fim do trecho repetido, não no início do próximo: assim o destaque continua na passagem atual e o botão de repetir toca a mesma passagem outra vez. No áudio paramos um pouco antes, como na pausa de stop normal, para o trecho atual seguir ativo.
          const replayStart = replayStartRef.current ?? 0;
          replayStartRef.current = null;
          const hold =
            media.kind === "audio"
              ? Math.max(replayStart, replayEnd - 0.05)
              : replayEnd;
          seek(hold);
          onTimeUpdateRef.current?.(hold, total);
          return;
        }

        previousTimeRef.current = time;
        return;
      }

      const crossed = seeked
        ? -1
        : stopsRef.current.findIndex(
            (stop) =>
              stop.time > previous &&
              stop.time <= time + 0.02 &&
              stop.pause !== false,
          );

      if (crossed !== -1 && pauseOnStopRef.current && stopPauseArmedRef.current) {
        const stop = stopsRef.current[crossed];
        // No áudio, pausa logo antes do próximo stop. Assim o destaque e o botão de repetir continuam no trecho que acabou de tocar, em vez de avançar para o próximo. Se o polling chegou tarde, o seek corrige a posição.
        const pauseTime =
          media.kind === "audio" ? Math.max(0, stop.time - 0.05) : stop.time;
        pause();
        setIsReplaying(false);
        setReplayingStopIndex(null);
        replayEndRef.current = null;
        replayStartRef.current = null;
        seek(pauseTime);
        onTimeUpdateRef.current?.(pauseTime, total);
        onStopRef.current?.(stop, crossed);
        return;
      }

      previousTimeRef.current = time;
    };

    // O intervalo cobre o player pausado e o rAF, que o navegador suspende com a aba escondida (o áudio continua tocando no celular).
    const intervalId = window.setInterval(tick, 100);
    let frameId: number | null = null;

    if (isPlaying) {
      const loop = () => {
        tick();
        frameId = window.requestAnimationFrame(loop);
      };
      frameId = window.requestAnimationFrame(loop);
    }

    return () => {
      window.clearInterval(intervalId);
      if (frameId !== null) window.cancelAnimationFrame(frameId);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isReady, isPlaying, media.kind]);

  const activeIndex = useMemo(() => {
    if (isReplaying && replayingStopIndex !== null) {
      return replayingStopIndex;
    }

    let index = -1;

    for (let position = 0; position < sortedStops.length; position += 1) {
      if (currentTime + 0.02 >= sortedStops[position].time) index = position;
      else break;
    }

    return index;
  }, [currentTime, isReplaying, replayingStopIndex, sortedStops]);

  // Um arquivo publicado desatualizado pode reportar duração menor que o último stop: a barra sempre cobre os marcadores para nenhum deles sair da tela.
  const progressDuration =
    Math.max(duration, sortedStops.at(-1)?.time ?? 0) || 1;
  const previousDisabled = !isReady || error || activeIndex <= 0;
  const nextDisabled =
    !isReady || error || activeIndex + 1 >= sortedStops.length;

  const jumpTo = (index: number) => {
    if (index < 0 || index >= sortedStops.length) return;
    goToStop(index);
  };

  const replay = () => {
    // Antes do primeiro stop a mídia ainda não tem trecho ativo. Nos players cujo stop marca o início do trecho (frases do audiobook), repetir usa o primeiro stop; nos demais, toca desde o começo como antes.
    const index = activeIndex >= 0 ? activeIndex : 0;
    const stop = sortedStops[index];
    if (!stop) {
      seekAndPlay(0);
      return;
    }
    if (activeIndex < 0 && stop.replayStart === undefined) {
      seekAndPlay(0);
      return;
    }

    const previousStopTime = sortedStops[index - 1]
      ? sortedStops[index - 1].time + 0.1
      : 0;
    // Stops que marcam o começo de um trecho (frases do audiobook) trazem `replayStart`; sem `replayEnd`, o trecho vai até o fim da mídia.
    const start = stop.replayStart ?? previousStopTime;
    const end =
      stop.replayEnd ??
      (stop.replayStart !== undefined ? readDuration() : stop.time);
    setReplayingStopIndex(index);
    setIsReplaying(true);
    replayEndRef.current = end;
    replayStartRef.current = start;
    seekAndPlay(Math.max(0, Math.min(start, end - 0.1)));
  };

  const state: StopsPlayerState = {
    currentTime,
    duration,
    isPlaying,
    isReady,
    isReplaying,
    activeIndex,
    activeStop: activeIndex >= 0 ? (sortedStops[activeIndex] ?? null) : null,
    play,
    pause,
    toggle,
    goToStop,
    replay,
  };

  const mediaView =
    media.kind === "youtube" ? (
      <div
        ref={youtubeMountRef}
        className="mb-4 aspect-video min-h-0 w-full overflow-hidden rounded-lg bg-black [&_iframe]:h-full [&_iframe]:w-full"
      />
    ) : media.kind === "video" ? (
      <div className="aspect-video min-h-0 w-full overflow-hidden rounded-lg bg-black">
        <video
          ref={videoRef}
          src={media.src}
          poster={media.poster}
          playsInline
          preload="metadata"
          onClick={toggle}
          className="h-full w-full object-contain"
        />
      </div>
    ) : (
      <>
        <audio
          ref={audioRef}
          src={media.src}
          preload={preload}
          className="hidden"
        />
        {media.title && (
          <div className="flex items-center gap-2 rounded-xl bg-(--surface) p-3">
            <AudioLines
              aria-hidden="true"
              className="size-4.5 shrink-0 text-slate-500"
            />
            <p className="min-w-0 flex-1 truncate text-sm font-bold">
              {media.title}
            </p>
          </div>
        )}
      </>
    );

  return (
    <PlayerLayout
      placement={placement}
      className={className}
      controlsClassName={controlsClassName}
      mediaView={mediaView}
      afterControls={afterControls}
      controls={
        hasCustomControls ? (
          <PlayerControls
            currentTime={currentTime}
            progressDuration={progressDuration}
            activeIndex={activeIndex}
            stops={sortedStops}
            stopLabel={stopLabel}
            isReady={isReady}
            isPlaying={isPlaying}
            error={error}
            showPlayPause={showPlayPause}
            showStopControls={showStopControls}
            showReplay={showReplay}
            showStopNumber={showStopNumber}
            markerStyle={markerStyle}
            showPlaybackRate={showPlaybackRate}
            playbackRate={playbackRate}
            onTogglePlaybackRate={togglePlaybackRate}
            extraControls={extraControls}
            beforePlay={beforePlay}
            stackControlsOnMobile={stackControlsOnMobile}
            previousDisabled={previousDisabled}
            nextDisabled={nextDisabled}
            onToggle={toggle}
            onReplay={replay}
            onPrevious={() => jumpTo(activeIndex - 1)}
            onNext={() => jumpTo(activeIndex + 1)}
            onJump={jumpTo}
            onSeek={(seconds) => {
              setIsReplaying(false);
              setReplayingStopIndex(null);
              replayEndRef.current = null;
              replayStartRef.current = null;
              seekAndPlay(seconds);
            }}
            waveformSrc={
              showWaveform && media.kind === "audio" ? media.src : undefined
            }
          />
        ) : null
      }
      errorMessage={
        error ? (
          <p role="alert" className="mt-2 text-red-600">
            The media could not be loaded.
          </p>
        ) : null
      }
      companion={renderCompanion ? renderCompanion(state) : null}
    />
  );
}

function ClipsStopsPlayer({
  clips,
  pauseOnStop = false,
  onStop,
  onTimeUpdate,
  placement = "none",
  renderCompanion,
  beforePlay,
  controlsClassName,
  showPlayPause = true,
  showStopControls = true,
  showReplay = true,
  showStopNumber = false,
  markerStyle = "number",
  showPlaybackRate = false,
  stopLabel = "sentence",
  className = "",
  extraControls,
  afterControls,
  stackControlsOnMobile = false,
}: StopsPlayerProps & { clips: readonly StopsPlayerClip[] }) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [clipTime, setClipTime] = useState(0);
  const [durations, setDurations] = useState<number[]>(() =>
    clips.map(() => 0),
  );
  const [isPlaying, setIsPlaying] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const [error, setError] = useState(false);
  const [playbackRate, setPlaybackRate] = useState<1 | 0.75>(1);
  const playbackRateRef = useRef<1 | 0.75>(1);
  const clipsKey = clips.map((clip) => clip.src).join("|");
  const seekRequestRef = useRef(0);

  const pauseOnStopRef = useRef(pauseOnStop);
  pauseOnStopRef.current = pauseOnStop;
  const onStopRef = useRef(onStop);
  onStopRef.current = onStop;
  const onTimeUpdateRef = useRef(onTimeUpdate);
  onTimeUpdateRef.current = onTimeUpdate;
  const activeIndexRef = useRef(activeIndex);
  activeIndexRef.current = activeIndex;

  // Sentence clips share the page with page narration: claiming the playback stops whatever else is sounding.
  const claimPlayback = () => {
    const audio = audioRef.current;
    if (audio) startAudio(audioElementOwner(audio));
  };

  const releasePlayback = () => {
    const audio = audioRef.current;
    if (audio) releaseAudio(audioElementOwner(audio));
  };

  useEffect(() => {
    const audio = audioRef.current;
    return () => {
      audio?.pause();
      if (audio) releaseAudio(audioElementOwner(audio));
    };
  }, []);

  const starts = useMemo(() => {
    const result: number[] = [];
    let total = 0;

    durations.forEach((duration) => {
      result.push(total);
      total += duration;
    });

    return result;
  }, [durations]);
  const startsRef = useRef(starts);
  startsRef.current = starts;
  const totalDuration = durations.reduce((sum, duration) => sum + duration, 0);
  const totalRef = useRef(totalDuration);
  totalRef.current = totalDuration;

  const stops = useMemo(
    () =>
      clips.map((clip, index) => ({
        time: starts[index] ?? 0,
        label: clip.label,
      })),
    [clips, starts],
  );
  const currentTime = (starts[activeIndex] ?? 0) + clipTime;
  const progressDuration = totalDuration || 1;

  // Carrega só os metadados de cada frase para montar a linha do tempo.
  useEffect(() => {
    let cancelled = false;
    let failed = 0;
    setDurations(clips.map(() => 0));
    setError(false);

    const cleanups = clips.map((clip, index) => {
      const audio = new Audio();
      audio.preload = "metadata";
      const handleLoaded = () => {
        if (cancelled) return;
        const value = Number.isFinite(audio.duration) ? audio.duration : 0;
        setDurations((current) => {
          if (current[index] === value) return current;
          const next = [...current];
          next[index] = value;
          return next;
        });
      };
      const handleError = () => {
        if (cancelled) return;
        failed += 1;
        // Só avisa quando nenhum MP3 carregou; um arquivo faltando ainda permite navegar para as outras frases.
        if (failed === clips.length) setError(true);
      };
      audio.addEventListener("loadedmetadata", handleLoaded);
      audio.addEventListener("error", handleError);
      audio.src = clip.src;

      return () => {
        audio.removeEventListener("loadedmetadata", handleLoaded);
        audio.removeEventListener("error", handleError);
        audio.src = "";
      };
    });

    return () => {
      cancelled = true;
      cleanups.forEach((cleanup) => cleanup());
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [clipsKey]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.src = clips[0]?.src ?? "";
    audio.load();
    setActiveIndex(0);
    activeIndexRef.current = 0;
    setClipTime(0);
    setIsPlaying(false);
    setIsReady(false);
    setError(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [clipsKey]);

  const applyPlaybackRate = (rate: 1 | 0.75) => {
    playbackRateRef.current = rate;
    setPlaybackRate(rate);

    const audio = audioRef.current;
    if (audio) audio.playbackRate = rate;
  };

  const togglePlaybackRate = () =>
    applyPlaybackRate(playbackRateRef.current === 1 ? 0.75 : 1);

  const loadClip = (index: number, autoplay: boolean) => {
    const audio = audioRef.current;
    const clip = clips[index];

    if (!audio || !clip) return;

    seekRequestRef.current += 1;
    audio.pause();
    audio.src = clip.src;
    audio.playbackRate = playbackRateRef.current;
    audio.load();
    setActiveIndex(index);
    activeIndexRef.current = index;
    setClipTime(0);
    setIsReady(false);
    setError(false);

    if (autoplay) {
      claimPlayback();
      void audio.play().catch(() => setError(true));
    }
  };

  const play = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.ended) {
      loadClip(activeIndexRef.current, true);
      return;
    }

    claimPlayback();
    void audio.play().catch(() => setError(true));
  };

  const pause = () => {
    releasePlayback();
    audioRef.current?.pause();
  };

  const toggle = () => {
    if (isPlaying) pause();
    else play();
  };

  const goToStop = (index: number) => loadClip(index, true);

  const jumpTo = (index: number) => {
    if (index < 0 || index >= clips.length) return;
    loadClip(index, true);
  };

  const replay = () => loadClip(activeIndexRef.current, true);

  const seek = (seconds: number) => {
    const clamped = Math.max(0, Math.min(seconds, totalRef.current));
    let index = 0;

    for (let position = 0; position < clips.length; position += 1) {
      if (clamped >= (startsRef.current[position] ?? 0) - 0.01)
        index = position;
    }

    const previousIndex = activeIndexRef.current;
    const offset = Math.max(0, clamped - (startsRef.current[index] ?? 0));
    const audio = audioRef.current;

    setActiveIndex(index);
    activeIndexRef.current = index;
    setClipTime(offset);

    if (!audio) return;

    if (previousIndex !== index) {
      const request = ++seekRequestRef.current;
      audio.src = clips[index].src;
      audio.load();
      audio.addEventListener(
        "loadedmetadata",
        () => {
          if (seekRequestRef.current !== request) return;
          audio.currentTime = Math.min(
            offset,
            Math.max(0, audio.duration - 0.05),
          );
          claimPlayback();
          void audio.play().catch(() => setError(true));
        },
        { once: true },
      );
      return;
    }

    if (Number.isFinite(audio.duration)) {
      audio.currentTime = Math.min(offset, Math.max(0, audio.duration - 0.05));
    }
    claimPlayback();
    void audio.play().catch(() => setError(true));
  };

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      const audio = audioRef.current;
      if (!audio) return;

      setClipTime(audio.currentTime);
      onTimeUpdateRef.current?.(
        (startsRef.current[activeIndexRef.current] ?? 0) + audio.currentTime,
        totalRef.current,
      );
    }, 100);

    return () => window.clearInterval(intervalId);
  }, []);

  const handleLoadedMetadata = () => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.playbackRate = playbackRateRef.current;
    setIsReady(true);
    const index = activeIndexRef.current;
    const value = Number.isFinite(audio.duration) ? audio.duration : 0;

    setDurations((current) => {
      if (current[index] === value) return current;
      const next = [...current];
      next[index] = value;
      return next;
    });
  };

  const handleEnded = () => {
    setIsPlaying(false);

    const audio = audioRef.current;
    const index = activeIndexRef.current;
    const clipDuration = audio?.duration || durations[index] || 0;
    const start = startsRef.current[index] ?? 0;

    setClipTime(clipDuration);
    setDurations((current) => {
      if (current[index] === clipDuration) return current;
      const next = [...current];
      next[index] = clipDuration;
      return next;
    });

    if (pauseOnStopRef.current) {
      releasePlayback();
      onStopRef.current?.(
        { time: start + clipDuration, label: clips[index]?.label },
        index,
      );
      return;
    }

    if (index + 1 < clips.length) loadClip(index + 1, true);
    else releasePlayback();
  };

  const state: StopsPlayerState = {
    currentTime,
    duration: totalDuration,
    isPlaying,
    isReady,
    isReplaying: false,
    activeIndex,
    activeStop: {
      time: starts[activeIndex] ?? 0,
      label: clips[activeIndex]?.label,
    },
    play,
    pause,
    toggle,
    goToStop,
    replay,
  };

  const activeClip = clips[activeIndex];

  const mediaView = (
    <>
      <audio
        ref={audioRef}
        preload="metadata"
        className="hidden"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onTimeUpdate={(event) => setClipTime(event.currentTarget.currentTime)}
        onLoadedMetadata={handleLoadedMetadata}
        onEnded={handleEnded}
        onError={() => setError(true)}
      />
      <div className="flex items-center gap-2 rounded-xl bg-(--surface) p-3">
        <AudioLines
          aria-hidden="true"
          className="size-4.5 shrink-0 text-slate-500"
        />
        <p className="min-w-0 flex-1 truncate text-sm font-bold">
          {activeClip?.label ?? "Audio"}
        </p>
      </div>
    </>
  );

  return (
    <PlayerLayout
      placement={placement}
      className={className}
      controlsClassName={controlsClassName}
      mediaView={mediaView}
      afterControls={afterControls}
      controls={
        <PlayerControls
          currentTime={currentTime}
          progressDuration={progressDuration}
          activeIndex={activeIndex}
          stops={stops}
          stopLabel={stopLabel}
          isReady={isReady}
          isPlaying={isPlaying}
          error={error}
          showPlayPause={showPlayPause}
          showStopControls={showStopControls}
          showReplay={showReplay}
          showStopNumber={showStopNumber}
          markerStyle={markerStyle}
          showPlaybackRate={showPlaybackRate}
          playbackRate={playbackRate}
          onTogglePlaybackRate={togglePlaybackRate}
          extraControls={extraControls}
          beforePlay={beforePlay}
          stackControlsOnMobile={stackControlsOnMobile}
          previousDisabled={activeIndex <= 0}
          nextDisabled={activeIndex + 1 >= clips.length}
          onToggle={toggle}
          onReplay={replay}
          onPrevious={() => jumpTo(activeIndex - 1)}
          onNext={() => jumpTo(activeIndex + 1)}
          onJump={jumpTo}
          onSeek={seek}
        />
      }
      errorMessage={
        error ? (
          <p role="alert" className="mt-2 text-red-600">
            The media could not be loaded.
          </p>
        ) : null
      }
      companion={renderCompanion ? renderCompanion(state) : null}
    />
  );
}
