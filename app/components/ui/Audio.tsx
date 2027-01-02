// import styles from "";

import { useEffect, useRef, useState, type ReactNode } from "react";

import { LoaderCircle, Lock, Pause, Play, Rabbit, Turtle } from "lucide-react";

import { Button } from "@/components/ui/Button/Button";
import {
  audioElementOwner,
  releaseAudio,
  startAudio,
  type AudioOwner,
} from "@/utils/audio-playback";

export type AudioSource = string | { src: string; fallbackText?: string };

/** Durações já carregadas, por URL, para somar playlists sem recarregar tudo. */
const audioDurationCache = new Map<string, number>();

/** Duração estimada da voz do navegador para quando o MP3 do clipe não existe. */
const estimatedSpeechDurationFor = (text: string) =>
  Math.max(
    1,
    Math.ceil((text.trim().split(/\s+/).filter(Boolean).length / 138) * 60),
  );

type AudioProps = {
  src: string | readonly AudioSource[];
  /** URL alternativa tocada uma vez quando o `src` principal falha. */
  fallbackSrc?: string;
  ariaLabel?: string;
  className?: string;
  wrapperClassName?: string;
  speechLang?: string;
  children?: ReactNode;
  showIcon?: boolean;
  asButton?: boolean;
  showSpeedControl?: boolean;
  speechRate?: 1 | 0.75;
  /** Velocidade inicial de um arquivo de áudio (ex.: botão de áudio lento). */
  initialPlaybackRate?: 1 | 0.75;
  pauseAfterFirstMs?: number;
  fallbackText?: string;
  allowSpeechFallback?: boolean;
  showPlayerControls?: boolean;
  locked?: boolean;
  /** Ação extra disparada no clique do botão, sem mudar a reprodução. */
  onActivate?: () => void;
};

let currentUtterance: SpeechSynthesisUtterance | null = null;
let currentUtteranceReset: (() => void) | null = null;
let speechRequestId = 0;

const speechOwner: AudioOwner = { stop: () => stopCurrentSpeech() };

const isAudioFileSource = (source: string) =>
  /\.(mp3|wav|ogg)(?:[?#]|$)/i.test(source);

const stopCurrentSpeech = () => {
  speechRequestId += 1;

  if (currentUtterance) {
    window.speechSynthesis.cancel();
  }

  currentUtterance = null;

  const resetPreviousAudio = currentUtteranceReset;
  currentUtteranceReset = null;
  resetPreviousAudio?.();

  releaseAudio(speechOwner);
};

const selectBestVoice = (voices: SpeechSynthesisVoice[], language: string) => {
  const languagePrefix = language.split("-")[0];
  const findVoice = (term: string) =>
    voices.find(
      (voice) =>
        voice.lang === language && voice.name.toLowerCase().includes(term),
    );

  return (
    findVoice("natural") ??
    findVoice("premium") ??
    findVoice("google") ??
    voices.find((voice) => voice.lang === language) ??
    voices.find((voice) => voice.lang.startsWith(languagePrefix)) ??
    voices[0]
  );
};

const waitForVoices = () =>
  new Promise<SpeechSynthesisVoice[]>((resolve) => {
    const voices = window.speechSynthesis.getVoices();

    if (voices.length) {
      resolve(voices);
      return;
    }

    const handleVoicesChanged = () => {
      window.clearTimeout(timeout);
      resolve(window.speechSynthesis.getVoices());
    };

    const timeout = window.setTimeout(() => {
      window.speechSynthesis.removeEventListener(
        "voiceschanged",
        handleVoicesChanged,
      );
      resolve(window.speechSynthesis.getVoices());
    }, 500);

    window.speechSynthesis.addEventListener(
      "voiceschanged",
      handleVoicesChanged,
      { once: true },
    );
  });

export const Audio = ({
  src,
  fallbackSrc,
  ariaLabel,
  className,
  wrapperClassName,
  speechLang = "en-US",
  children,
  showIcon = true,
  asButton = false,
  pauseAfterFirstMs = 0,
  fallbackText,
  allowSpeechFallback = true,
  showPlayerControls = false,
  showSpeedControl = false,
  speechRate = 1,
  initialPlaybackRate = 1,
  locked = false,
  onActivate,
}: AudioProps) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const playlistIndexRef = useRef(0);
  const advancingPlaylistRef = useRef(false);
  const playbackRequestRef = useRef(0);
  const playbackActiveRef = useRef(false);
  const fallbackStartedRef = useRef(false);
  const fallbackSrcTriedRef = useRef(false);
  const fallbackSrcActiveRef = useRef(false);
  const speechFullTextRef = useRef("");
  const speechCompleteRef = useRef<(() => void) | undefined>(undefined);
  const playbackRateRef = useRef<1 | 0.75>(initialPlaybackRate);
  const [playing, setPlaying] = useState(false);
  const [loading, setLoading] = useState(false);
  const [ready, setReady] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [playbackRate, setPlaybackRate] = useState<1 | 0.75>(
    initialPlaybackRate,
  );
  const [usingSpeechFallback, setUsingSpeechFallback] = useState(false);
  const [playlistIndex, setPlaylistIndex] = useState(0);
  const [playlistDurations, setPlaylistDurations] = useState<readonly number[]>(
    [],
  );
  const pendingSeekRef = useRef<number | null>(null);
  const resumeAfterSeekRef = useRef(false);

  const sources = (typeof src === "string" ? [src] : [...src]).map((source) =>
    typeof source === "string" ? { src: source } : source,
  );
  const primarySource = sources[0]?.src ?? "";
  const defaultFallbackText =
    fallbackText ?? ariaLabel?.replace(/^play\s+/i, "").trim();
  const isAudioFile =
    sources.length > 0 &&
    sources.every(({ src: source }) => isAudioFileSource(source));
  const isSpeechPlayback = !isAudioFile || usingSpeechFallback;
  const sourceSignature = sources
    .map(
      ({ src: source, fallbackText: clipFallbackText }) =>
        `${source}|${clipFallbackText ?? ""}`,
    )
    .join("||");
  const isPlaylist = sources.length > 1;
  const playlistOffsets: number[] = [];
  let playlistElapsed = 0;
  for (const clipDuration of playlistDurations) {
    playlistOffsets.push(playlistElapsed);
    playlistElapsed += clipDuration;
  }
  const playlistReady =
    isPlaylist &&
    !isSpeechPlayback &&
    playlistDurations.length === sources.length &&
    playlistDurations.every((clipDuration) => clipDuration > 0);
  const useJoinedTimeline = playlistReady;

  useEffect(() => {
    if (isAudioFile) {
      setReady(true);
      return;
    }

    setReady(false);
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      setReady(true);
      return;
    }

    let active = true;
    const markReady = () => {
      if (active) setReady(true);
    };

    if (window.speechSynthesis.getVoices().length > 0) {
      markReady();
      return () => {
        active = false;
      };
    }

    window.speechSynthesis.addEventListener("voiceschanged", markReady, {
      once: true,
    });
    const timeout = window.setTimeout(markReady, 750);

    return () => {
      active = false;
      window.clearTimeout(timeout);
      window.speechSynthesis.removeEventListener("voiceschanged", markReady);
    };
  }, [isAudioFile, primarySource]);

  // Carrega só os metadados de cada clipe para somar a duração total da
  // playlist antes mesmo de tocar. O resultado fica em cache por URL.
  useEffect(() => {
    if (!isAudioFile || !isPlaylist) {
      setPlaylistDurations([]);
      return;
    }

    const probes: HTMLAudioElement[] = [];
    const results = sources.map(() => 0);
    let active = true;

    const loadDuration = (
      source: string,
      clipFallbackText: string | undefined,
    ) =>
      new Promise<number>((resolve) => {
        const estimate = () =>
          estimatedSpeechDurationFor(
            clipFallbackText ?? defaultFallbackText ?? "",
          );
        const cached = audioDurationCache.get(source);
        if (cached !== undefined) {
          resolve(cached);
          return;
        }
        if (typeof window === "undefined") {
          resolve(estimate());
          return;
        }

        const probe = document.createElement("audio");
        probes.push(probe);
        probe.preload = "metadata";
        let settled = false;
        const finish = (value: number) => {
          if (settled) return;
          settled = true;
          probe.removeAttribute("src");
          probe.load();
          resolve(value);
        };

        probe.addEventListener(
          "loadedmetadata",
          () => {
            const clipDuration = Number.isFinite(probe.duration)
              ? probe.duration
              : 0;
            if (clipDuration > 0) {
              audioDurationCache.set(source, clipDuration);
              finish(clipDuration);
              return;
            }
            // Sem metadados válidos o clipe vai falar com a voz do navegador:
            // entra na soma com a duração estimada em vez de zerar a playlist.
            finish(estimate());
          },
          { once: true },
        );
        probe.addEventListener("error", () => finish(estimate()), {
          once: true,
        });
        probe.src = source;
        probe.load();
      });

    void Promise.all(
      sources.map(({ src: path, fallbackText: clipFallbackText }, index) =>
        loadDuration(path, clipFallbackText).then((clipDuration) => {
          results[index] = clipDuration;
          if (active) setPlaylistDurations([...results]);
          return clipDuration;
        }),
      ),
    );

    return () => {
      active = false;
      for (const probe of probes) {
        probe.removeAttribute("src");
        probe.load();
      }
    };
  }, [isAudioFile, isPlaylist, sourceSignature, defaultFallbackText]);

  const finishPlaylist = () => {
    const el = audioRef.current;

    playlistIndexRef.current = 0;
    setPlaylistIndex(0);
    advancingPlaylistRef.current = false;
    playbackActiveRef.current = false;
    fallbackStartedRef.current = false;
    fallbackSrcTriedRef.current = false;
    fallbackSrcActiveRef.current = false;
    pendingSeekRef.current = null;
    resumeAfterSeekRef.current = false;
    if (sources.length > 1) setProgress(0);

    if (el && el.getAttribute("src") !== primarySource) {
      el.src = primarySource;
      el.load();
    }

    if (el) releaseAudio(audioElementOwner(el));

    setLoading(false);
    setPlaying(false);
    if (isAudioFile && !Number.isFinite(el?.duration)) {
      setDuration(0);
      setProgress(0);
    }
    setUsingSpeechFallback(false);
  };

  const playNextSource = async () => {
    const el = audioRef.current;
    if (!el) return;

    const currentIndex = playlistIndexRef.current;
    const nextIndex = currentIndex + 1;
    const requestId = playbackRequestRef.current;

    if (nextIndex >= sources.length) {
      finishPlaylist();
      return;
    }

    if (currentIndex === 0 && pauseAfterFirstMs > 0) {
      setLoading(false);
      await new Promise((resolve) =>
        window.setTimeout(resolve, pauseAfterFirstMs),
      );

      if (requestId !== playbackRequestRef.current) return;
    }

    playlistIndexRef.current = nextIndex;
    setPlaylistIndex(nextIndex);
    setProgress(0);
    advancingPlaylistRef.current = true;
    fallbackStartedRef.current = false;
    setLoading(true);
    el.src = sources[nextIndex].src;
    el.load();

    startAudio(audioElementOwner(el));

    try {
      await el.play();
    } catch {
      playCurrentSourceFallback();
    }
  };

  const playSpeech = async (
    text: string,
    onComplete?: () => void,
    fullText = text,
    startOffset = 0,
  ) => {
    stopCurrentSpeech();
    startAudio(speechOwner);
    setLoading(true);

    const requestId = speechRequestId;

    speechFullTextRef.current = fullText;
    speechCompleteRef.current = onComplete;
    setProgress(startOffset);
    setDuration(Math.max(fullText.length, 1));

    const voices = await waitForVoices();

    if (requestId !== speechRequestId) return;

    const voice = selectBestVoice(voices, speechLang);
    const speakChunk = (chunkStart: number) => {
      if (requestId !== speechRequestId) return;

      const limit = Math.min(chunkStart + 240, text.length);
      const candidate = text.slice(chunkStart, limit);
      const sentenceEnd = Math.max(
        candidate.lastIndexOf(". "),
        candidate.lastIndexOf("? "),
        candidate.lastIndexOf("! "),
      );
      const spaceEnd = candidate.lastIndexOf(" ");
      const chunkEnd =
        limit === text.length
          ? limit
          : chunkStart +
            (sentenceEnd > 100
              ? sentenceEnd + 1
              : spaceEnd > 100
                ? spaceEnd + 1
                : candidate.length);
      const utterance = new SpeechSynthesisUtterance(
        text.slice(chunkStart, chunkEnd),
      );
      utterance.lang = speechLang;
      utterance.rate =
        (showSpeedControl || showPlayerControls
          ? playbackRateRef.current
          : speechRate) === 1
          ? 0.92
          : 0.72;
      utterance.pitch = 1;
      utterance.volume = 1;
      if (voice) utterance.voice = voice;

      utterance.onboundary = (event) => {
        if (event.name === "word" || event.charIndex > 0) {
          setProgress(startOffset + chunkStart + event.charIndex);
        }
      };
      utterance.onend = () => {
        if (currentUtterance !== utterance) return;
        setProgress(startOffset + chunkEnd);
        if (chunkEnd < text.length) {
          speakChunk(chunkEnd);
          return;
        }
        currentUtterance = null;
        currentUtteranceReset = null;
        utteranceRef.current = null;
        setLoading(false);
        setPlaying(false);
        setProgress(fullText.length);
        onComplete?.();
      };
      utterance.onerror = (event) => {
        if (event.error !== "canceled" && event.error !== "interrupted") {
          console.error("Speech synthesis failed:", event.error);
        }
        if (currentUtterance === utterance) {
          currentUtterance = null;
          currentUtteranceReset = null;
          utteranceRef.current = null;
          setLoading(false);
          setPlaying(false);
          onComplete?.();
        }
      };

      currentUtterance = utterance;
      utteranceRef.current = utterance;
      currentUtteranceReset = () => {
        utteranceRef.current = null;
        setLoading(false);
        setPlaying(false);
      };
      setLoading(false);
      setPlaying(true);
      window.speechSynthesis.resume();
      window.speechSynthesis.speak(utterance);
    };

    speakChunk(0);
  };

  const playCurrentSourceFallback = () => {
    if (!playbackActiveRef.current) return;
    const el = audioRef.current;

    if (fallbackSrc && !isPlaylist && !fallbackSrcTriedRef.current && el) {
      fallbackSrcTriedRef.current = true;
      fallbackSrcActiveRef.current = true;
      setLoading(true);
      el.src = fallbackSrc;
      el.load();
      startAudio(audioElementOwner(el));
      void el.play().catch(() => playCurrentSourceFallback());
      return;
    }

    // Um erro atrasado do áudio principal depois de já termos trocado para o
    // fallbackSrc não deve disparar a voz enquanto o fallback ainda carrega.
    if (fallbackSrcActiveRef.current && el && !el.error) return;

    if (fallbackStartedRef.current) return;

    fallbackStartedRef.current = true;
    if (!allowSpeechFallback) {
      finishPlaylist();
      return;
    }
    const sourceFallbackText =
      sources[playlistIndexRef.current]?.fallbackText ??
      (playlistIndexRef.current === 0 ? defaultFallbackText : undefined);

    if (!sourceFallbackText) {
      void playNextSource();
      return;
    }

    // A missing or broken mp3 still gets a voice: the browser speaks the text.
    setUsingSpeechFallback(true);
    void playSpeech(sourceFallbackText, () => void playNextSource());
  };

  const handlePlay = async (e?: React.MouseEvent<Element>) => {
    e?.stopPropagation();
    setUsingSpeechFallback(false);

    if (!isAudioFile) {
      const speechText = primarySource.trim() || defaultFallbackText;

      if (speechText) {
        await playSpeech(speechText);
      }
      return;
    }

    // grab audio
    const el = audioRef.current;
    if (!el) return;

    stopCurrentSpeech();

    setLoading(true);
    playbackRequestRef.current += 1;
    playbackActiveRef.current = true;
    fallbackStartedRef.current = false;
    fallbackSrcTriedRef.current = false;
    fallbackSrcActiveRef.current = false;
    advancingPlaylistRef.current = false;
    pendingSeekRef.current = null;
    resumeAfterSeekRef.current = false;

    // Em playlists, continuar de onde parou (inclusive após um seek) em vez de
    // voltar sempre para o primeiro clipe. Só reinicia quando está no começo.
    const resumeFromCurrentPosition =
      sources.length > 1 &&
      (playlistIndexRef.current > 0 || progress > 0);

    if (!resumeFromCurrentPosition) {
      playlistIndexRef.current = 0;
      setPlaylistIndex(0);

      if (el.getAttribute("src") !== primarySource) {
        el.src = primarySource;
        el.load();
        if (sources.length > 1) setProgress(0);
      }
    }

    // Starting a page stops any other player (a sentence clip, another page or
    // the browser voice) before this one makes a sound.
    startAudio(audioElementOwner(el));

    try {
      await el.play();

      setLoading(false);
      setPlaying(true);
    } catch (error) {
      console.error("Não foi possível tocar o áudio:", error);
      playCurrentSourceFallback();
    }
  };

  const handleStop = (e?: React.MouseEvent<Element>) => {
    e?.stopPropagation();
    setLoading(false);
    playbackRequestRef.current += 1;
    playbackActiveRef.current = false;
    fallbackStartedRef.current = false;
    fallbackSrcTriedRef.current = false;
    fallbackSrcActiveRef.current = false;
    playlistIndexRef.current = 0;
    setPlaylistIndex(0);
    pendingSeekRef.current = null;
    resumeAfterSeekRef.current = false;

    if (utteranceRef.current || isSpeechPlayback) {
      if (isAudioFile) {
        setDuration(0);
        setProgress(0);
      }
      setUsingSpeechFallback(false);
      stopCurrentSpeech();
      return;
    }

    const el = audioRef.current;
    if (!el) return;

    el.pause();
    el.currentTime = 0;
    advancingPlaylistRef.current = false;

    releaseAudio(audioElementOwner(el));

    setPlaying(false);
    setProgress(0);
  };

  const handlePauseButton = (e?: React.MouseEvent<Element>) => {
    e?.stopPropagation();

    if (utteranceRef.current || isSpeechPlayback) {
      handleStop(e);
      return;
    }

    setLoading(false);
    playbackActiveRef.current = false;
    fallbackStartedRef.current = false;
    audioRef.current?.pause();
  };

  const handleMainClick = (e?: React.MouseEvent<Element>) => {
    onActivate?.();
    if (loading) {
      handleStop(e);
      return;
    }
    if (playing) {
      handlePauseButton(e);
      return;
    }
    void handlePlay(e);
  };

  const handleEnded = () => {
    void playNextSource();
  };

  const handlePause = () => {
    const el = audioRef.current;
    if (!el) return;

    if (advancingPlaylistRef.current) return;

    playbackRequestRef.current += 1;

    // Pausing gives up the turn so another player can start cleanly.
    releaseAudio(audioElementOwner(el));

    setLoading(false);
    setPlaying(false);
    if (isAudioFile && !Number.isFinite(el?.duration)) {
      setDuration(0);
      setProgress(0);
    }
    setUsingSpeechFallback(false);
  };

  const handleSeek = (value: number) => {
    const el = audioRef.current;

    if (isSpeechPlayback) {
      const fullText =
        speechFullTextRef.current ||
        (isAudioFile
          ? defaultFallbackText
          : primarySource.trim() || defaultFallbackText) ||
        "";
      if (!fullText) return;

      const requestedIndex = Math.round(value);
      const nextSpace = fullText.indexOf(" ", requestedIndex);
      const startOffset = nextSpace === -1 ? requestedIndex : nextSpace + 1;
      const remainingText = fullText.slice(startOffset).trim();

      setProgress(startOffset);
      if (remainingText) {
        void playSpeech(
          remainingText,
          speechCompleteRef.current,
          fullText,
          startOffset,
        );
      }
      return;
    }

    if (useJoinedTimeline) {
      if (!el) return;

      let targetIndex = 0;
      for (let index = 0; index < playlistDurations.length; index += 1) {
        const start = playlistOffsets[index];
        const end = start + playlistDurations[index];
        if (value < end || index === playlistDurations.length - 1) {
          targetIndex = index;
          break;
        }
      }

      const localTime = Math.max(0, value - playlistOffsets[targetIndex]);
      const wasPlaying = playing;

      if (targetIndex !== playlistIndexRef.current) {
        playlistIndexRef.current = targetIndex;
        setPlaylistIndex(targetIndex);
        pendingSeekRef.current = localTime;
        resumeAfterSeekRef.current = wasPlaying;
        advancingPlaylistRef.current = wasPlaying;
        setProgress(0);
        el.src = sources[targetIndex].src;
        el.load();
      } else {
        el.currentTime = localTime;
        setProgress(localTime);
      }
      return;
    }

    if (!el || !Number.isFinite(el.duration)) return;

    el.currentTime = value;
    setProgress(value);
  };

  const togglePlaybackRate = () => {
    const nextRate = playbackRate === 1 ? 0.75 : 1;
    playbackRateRef.current = nextRate;
    setPlaybackRate(nextRate);

    if (audioRef.current) {
      audioRef.current.playbackRate = nextRate;
    }

    if (utteranceRef.current) {
      const fullText = speechFullTextRef.current;
      const startOffset = Math.round(progress);
      const remainingText = fullText.slice(startOffset).trim();

      if (remainingText) {
        void playSpeech(
          remainingText,
          speechCompleteRef.current,
          fullText,
          startOffset,
        );
      }
    }
  };

  const icon =
    loading || !ready ? (
      <LoaderCircle
        size={16}
        className={`${className ?? ""} animate-spin`}
        color="var(--button-icon)"
      />
    ) : playing ? (
      <Pause size={16} className={className} />
    ) : (
      <Play size={16} className={className} />
    );

  const audioElement = isAudioFile ? (
    <audio
      ref={audioRef}
      src={primarySource}
      preload="none"
      onWaiting={() => setLoading(true)}
      onPlaying={() => {
        advancingPlaylistRef.current = false;
        setUsingSpeechFallback(false);
        setLoading(false);
        setPlaying(true);
      }}
      onCanPlay={() => setLoading(false)}
      onLoadedMetadata={(event) => {
        const audio = event.currentTarget;
        audio.playbackRate = playbackRateRef.current;
        const clipDuration = Number.isFinite(audio.duration)
          ? audio.duration
          : 0;
        setDuration(clipDuration);

        const pendingSeek = pendingSeekRef.current;
        if (pendingSeek !== null) {
          pendingSeekRef.current = null;
          const targetTime =
            clipDuration > 0
              ? Math.min(pendingSeek, clipDuration)
              : pendingSeek;
          audio.currentTime = targetTime;
          setProgress(audio.currentTime);

          if (resumeAfterSeekRef.current) {
            resumeAfterSeekRef.current = false;
            startAudio(audioElementOwner(audio));
            setLoading(true);
            void audio.play().catch(() => playCurrentSourceFallback());
          }
        } else {
          resumeAfterSeekRef.current = false;
          setProgress(audio.currentTime);
        }

        setReady(true);
      }}
      onTimeUpdate={(event) => setProgress(event.currentTarget.currentTime)}
      onEnded={handleEnded}
      onPause={handlePause}
      onError={() => {
        setReady(true);
        playCurrentSourceFallback();
      }}
    />
  ) : null;

  const speechDurationText =
    speechFullTextRef.current ||
    (isAudioFile
      ? defaultFallbackText
      : primarySource.trim() || defaultFallbackText) ||
    "";
  const estimatedSpeechDuration = estimatedSpeechDurationFor(
    speechDurationText,
  );
  const displayedDuration = useJoinedTimeline
    ? playlistElapsed
    : isSpeechPlayback
      ? estimatedSpeechDuration
      : duration;
  const displayedProgress = useJoinedTimeline
    ? (playlistOffsets[playlistIndex] ?? 0) + progress
    : isSpeechPlayback
      ? duration > 0
        ? (progress / duration) * estimatedSpeechDuration
        : 0
      : progress;
  const formatTime = (seconds: number) => {
    const safeSeconds = Number.isFinite(seconds) ? Math.max(0, seconds) : 0;
    const minutes = Math.floor(safeSeconds / 60);
    const remainingSeconds = Math.floor(safeSeconds % 60);
    return `${minutes}:${remainingSeconds.toString().padStart(2, "0")}`;
  };

  const playerControls = (
    <div className="flex min-w-0 flex-1 items-center gap-2 sm:gap-3">
      {showSpeedControl && (
        <Button
          onClick={locked ? undefined : togglePlaybackRate}
          ariaDisabled={locked || undefined}
          pressed={playbackRate === 0.75}
          ariaLabel={`Playback speed: ${playbackRate === 1 ? "normal" : "slow"}. Click to switch to ${playbackRate === 1 ? "slow" : "normal"}.`}
          icon={playbackRate === 1 ? <Rabbit /> : <Turtle />}
        />
      )}
      <span className="shrink-0 whitespace-nowrap text-xs font-semibold tabular-nums text-slate-500 sm:text-sm">
        {formatTime(displayedProgress)} / {formatTime(displayedDuration)}
      </span>
      <input
        type="range"
        disabled={locked}
        min={0}
        max={Math.max(displayedDuration, 1)}
        step={isSpeechPlayback ? 1 : "any"}
        value={Math.min(displayedProgress, Math.max(displayedDuration, 1))}
        onChange={(event) => handleSeek(Number(event.currentTarget.value))}
        aria-label="Audio progress"
        className="h-2 min-w-0 flex-1 cursor-pointer appearance-none rounded-full bg-slate-300 [&::-moz-range-thumb]:size-4 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-slate-400 [&::-webkit-slider-thumb]:size-4 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-slate-400"
      />
    </div>
  );

  const content = (
    <>
      {showIcon && icon}
      {children}
      {audioElement}
    </>
  );

  if (showPlayerControls) {
    return (
      <div className={`flex items-center gap-3 ${wrapperClassName ?? ""}`}>
        <Button
          ariaLabel={ariaLabel}
          icon={locked ? <Lock /> : icon}
          ariaDisabled={locked || undefined}
          onClick={locked ? undefined : handleMainClick}
        />
        {playerControls}
        {!locked && audioElement}
      </div>
    );
  }

  if (children) {
    return (
      <Button
        ariaLabel={ariaLabel}
        className={wrapperClassName}
        onClick={handleMainClick}
      >
        {content}
      </Button>
    );
  }

  if (asButton) {
    if (showSpeedControl) {
      return (
        <div className={`flex items-center gap-2 ${wrapperClassName ?? ""}`}>
          <Button
            ariaLabel={ariaLabel}
            className="min-w-0 flex-1"
            icon={content}
            onClick={handleMainClick}
          />
          <Button
            onClick={togglePlaybackRate}
            pressed={playbackRate === 0.75}
            ariaLabel={`Playback speed: ${playbackRate === 1 ? "normal" : "slow"}. Click to switch to ${playbackRate === 1 ? "slow" : "normal"}.`}
            icon={playbackRate === 1 ? <Rabbit /> : <Turtle />}
          />
        </div>
      );
    }
    return (
      <Button
        ariaLabel={ariaLabel}
        className={wrapperClassName}
        icon={content}
        onClick={handleMainClick}
      />
    );
  }

  return (
    <span
      className={`inline-flex cursor-pointer ${wrapperClassName ?? ""}`}
      onClick={handleMainClick}
    >
      {content}
    </span>
  );
};
