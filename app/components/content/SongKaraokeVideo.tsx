import { useEffect, useRef, useState } from "react";

import { loadYouTubeApi, type YouTubePlayer } from "@/utils/youtube-iframe-api";

type Props = {
  src: string;
  onTimeUpdate: (seconds: number) => void;
};

export function SongKaraokeVideo({ src, onTimeUpdate }: Props) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [error, setError] = useState(false);
  const videoId = new URL(src).searchParams.get("v");

  useEffect(() => {
    const mount = mountRef.current;
    if (!videoId || !mount) return;
    let disposed = false;
    let player: YouTubePlayer | null = null;
    let timer: number | undefined;
    const target = document.createElement("div");
    mount.appendChild(target);

    loadYouTubeApi().then((YT) => {
      if (disposed) return;
      player = new YT.Player(target, {
        videoId,
        playerVars: { playsinline: 1, origin: window.location.origin },
        events: {
          onReady: () => {
            if (!disposed) timer = window.setInterval(() => onTimeUpdate(player?.getCurrentTime() ?? 0), 100);
          },
          onError: () => { if (!disposed) setError(true); },
        },
      });
    }).catch(() => { if (!disposed) setError(true); });

    return () => {
      disposed = true;
      if (timer !== undefined) window.clearInterval(timer);
      player?.destroy();
      mount.replaceChildren();
      onTimeUpdate(0);
    };
  }, [videoId, onTimeUpdate]);

  return (
    <>
      <div ref={mountRef} className="aspect-video w-full overflow-hidden rounded-lg bg-black [&_iframe]:h-full [&_iframe]:w-full" />
      {error && <p role="alert" className="text-red-600">The video could not be loaded.</p>}
    </>
  );
}
