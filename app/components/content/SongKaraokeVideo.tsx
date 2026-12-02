import type { Song } from "@/data/content/songs/types";
import { StopsPlayer } from "@/components/ui/StopsPlayer";

type Props = {
  src: string;
  segments: NonNullable<Song["choiceExercise"]>;
  onTimeUpdate: (seconds: number) => void;
};

// Karaoke = o player genérico com os stops nas linhas, sem pausar e sem
// play/pause (o vídeo do YouTube já responde ao clique), como sempre foi.
export function SongKaraokeVideo({ src, segments, onTimeUpdate }: Props) {
  return (
    <StopsPlayer
      media={{ kind: "youtube", url: src }}
      stops={segments.map((segment, index) => ({
        time: segment.startSeconds,
        label: `Line ${index + 1}`,
      }))}
      showPlayPause={false}
      stopLabel="line"
      onTimeUpdate={onTimeUpdate}
    />
  );
}
