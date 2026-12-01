import type { YouTubePlayer } from "@/utils/youtube-iframe-api";

type FadeOutOptions = {
  currentSeconds: number;
  endSeconds: number;
  durationSeconds: number;
  originalVolume: number;
};

export function updateYouTubeFadeOut(
  player: Pick<YouTubePlayer, "setVolume">,
  { currentSeconds, endSeconds, durationSeconds, originalVolume }: FadeOutOptions,
) {
  if (durationSeconds <= 0) return 0;

  const progress = Math.max(
    0,
    Math.min(1, (currentSeconds - (endSeconds - durationSeconds)) / durationSeconds),
  );
  player.setVolume(Math.round(originalVolume * (1 - progress)));
  return progress;
}
