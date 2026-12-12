export type YouTubePlayer = {
  seekTo: (seconds: number, allowSeekAhead: boolean) => void;
  playVideo: () => void;
  pauseVideo: () => void;
  setPlaybackRate?: (rate: number) => void;
  /** Usado para desligar as legendas (`setOption("captions", "track", {})`). */
  setOption?: (
    module: string,
    option: string,
    value: Record<string, unknown>,
  ) => void;
  getCurrentTime: () => number;
  getDuration: () => number;
  getPlayerState: () => number;
  getVolume: () => number;
  setVolume: (volume: number) => void;
  destroy: () => void;
};

type YouTubeApi = {
  Player: new (element: HTMLElement, config: {
    videoId: string;
    playerVars: {
      playsinline: number;
      origin: string;
      controls?: number;
      cc_load_policy?: number;
    };
    events: { onReady: () => void; onError: () => void };
  }) => YouTubePlayer;
};

type YouTubeWindow = Window & {
  YT?: YouTubeApi;
  onYouTubeIframeAPIReady?: () => void;
};

let apiPromise: Promise<YouTubeApi> | undefined;

export function loadYouTubeApi(): Promise<YouTubeApi> {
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

// Aceita a URL normal, a curta (youtu.be), a de embed ou o próprio id.
export function youTubeVideoId(src: string): string | null {
  const value = src.trim();
  if (!value) return null;

  if (!value.includes("/") && !value.includes(".")) return value;

  try {
    const url = new URL(value);

    if (url.hostname === "youtu.be") {
      return url.pathname.slice(1).split("/")[0] || null;
    }

    const id = url.searchParams.get("v");
    if (id) return id;

    const embed = url.pathname.match(/\/embed\/([^/?#]+)/);
    if (embed) return embed[1];
  } catch {
    return value;
  }

  return null;
}
