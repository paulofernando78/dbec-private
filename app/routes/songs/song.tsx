import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate, useParams, useSearchParams } from "react-router";
import { X } from "lucide-react";

import { PageHeader } from "@/components/content/PageHeader";
import { SongChoiceExercise } from "@/components/content/SongChoiceExercise";
import { SongKaraokeVideo } from "@/components/content/SongKaraokeVideo";
import { SequenceNavigation } from "@/components/content/SequenceNavigation";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { VideoPlayer } from "@/components/ui/VideoPlayer";
import { albumId, findBand, findSong } from "@/data/content/songs/index";

const VIDEO_SCROLL_OFFSET = 16;
const songSteps = [
  { slug: "practice", label: "Listen & choose" },
  { slug: "karaoke", label: "Karaoke" },
] as const;

function karaokeWords(text: string, markedCount: number) {
  let wordIndex = 0;
  return text.split(/(\s+)/).map((part, index) => {
    if (!part.trim()) return part;
    const marked = wordIndex < markedCount;
    wordIndex += 1;
    return marked
      ? <mark key={index} className="rounded bg-yellow-300 px-0.5 text-slate-900">{part}</mark>
      : <span key={index}>{part}</span>;
  });
}

export default function SongsSong() {
  const { key: navigationKey } = useLocation();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const { band: bandSlug, song: songSlug } = useParams();
  const band = findBand(bandSlug);
  const song = band ? findSong(band, songSlug) : undefined;
  const youtubeUrl = song?.youtubeUrl;
  const videoRef = useRef<HTMLElement>(null);
  const [floating, setFloating] = useState<{ right: number; top: number; width: number } | null>(null);
  const [karaokeTime, setKaraokeTime] = useState(0);
  const requestedStep = searchParams.get("step");
  const stepIndex = Math.max(0, songSteps.findIndex(({ slug }) => slug === requestedStep || (slug === "karaoke" && requestedStep === "lyrics")));
  const step = songSteps[stepIndex];
  const [openedPracticeSong, setOpenedPracticeSong] = useState<string | null>(null);
  const practiceMounted = step.slug === "practice" || openedPracticeSong === song?.slug;

  useEffect(() => {
    if (step.slug === "practice" && song) setOpenedPracticeSong(song.slug);
  }, [step.slug, song]);

  useEffect(() => {
    const video = videoRef.current;
    const scrollArea = video?.closest<HTMLElement>("[data-scroll-container]");
    if (!video || !scrollArea || step.slug !== "practice") return;

    const top = scrollArea.scrollTop + video.getBoundingClientRect().top
      - scrollArea.getBoundingClientRect().top - scrollArea.clientTop
      - VIDEO_SCROLL_OFFSET;
    scrollArea.scrollTo({ top, behavior: "smooth" });
  }, [navigationKey, youtubeUrl, step.slug]);

  useEffect(() => {
    const video = videoRef.current;
    if (!youtubeUrl || !video || step.slug !== "practice") return;
    const scrollArea = video.closest("[data-scroll-container]");
    if (!scrollArea) return;
    const update = () => {
      const { top, right, width, height } = scrollArea.getBoundingClientRect();
      setFloating(video.getBoundingClientRect().top < top + 8 && width >= 266 && height >= 250
        ? {
            right: window.innerWidth - right + 8,
            top: top + 8,
            width: Math.min(220, width * 0.3),
          }
        : null);
    };
    update();
    scrollArea.addEventListener("scroll", update, { passive: true });
    const resize = new ResizeObserver(update);
    resize.observe(scrollArea);
    resize.observe(video);
    return () => {
      scrollArea.removeEventListener("scroll", update);
      resize.disconnect();
    };
  }, [youtubeUrl, step.slug]);

  if (!band || !song) {
    return (
      <Card inset title="Song not found">
        <Link className="font-bold underline" to={band ? `/songs/${band.slug}` : "/songs"}>
          Back to {band ? band.name : "bands"}
        </Link>
      </Card>
    );
  }
  if (song.locked) {
    return (
      <div className="grid gap-4">
        <PageHeader
          eyebrow={`Content • Songs • ${band.name}`}
          title={song.title}
          description={`${song.album} (${song.year})`}
        />
        <Card inset title="Coming soon">
          <p className="text-slate-500">This song is not available yet.</p>
          <Link className="mt-2 inline-block font-bold underline" to={`/songs/${band.slug}`}>
            Back to {band.name}
          </Link>
        </Card>
      </div>
    );
  }
  const youtubeSearchUrl = new URL("https://www.youtube.com/results");
  youtubeSearchUrl.searchParams.set("search_query", `${band.name} ${song.title} official audio`);
  const albumPath = `/songs/${band.slug}/albums/${albumId(song.album, song.year)}`;
  const timedLines = song.choiceExercise ?? [];
  const sungLineIndex = timedLines.reduce(
    (latest, { startSeconds }, index) =>
      karaokeTime >= startSeconds ? index : latest,
    -1,
  );
  const sungLine = timedLines[sungLineIndex];
  const activeLine = sungLine?.text[0];
  const visibleLineStart = Math.min(
    Math.max(0, sungLineIndex),
    Math.max(0, timedLines.length - 2),
  );
  const visibleLines = timedLines.slice(visibleLineStart, visibleLineStart + 2);
  const wordCount = activeLine?.match(/\S+/g)?.length ?? 0;
  const markedCount = sungLine && activeLine
    ? sungLine.wordStartSeconds?.length === wordCount
      ? sungLine.wordStartSeconds.filter((start) => karaokeTime >= start).length
      : Math.min(wordCount, Math.floor((karaokeTime - sungLine.startSeconds) / (sungLine.endSeconds - sungLine.startSeconds) * wordCount) + 1)
    : 0;
  const goToStep = (slug: string) => {
    setSearchParams((previous) => {
      const next = new URLSearchParams(previous);
      next.set("step", slug);
      return next;
    });
  };

  return (
    <div>
      <PageHeader
        eyebrow={`Content • Songs • ${band.name}`}
        title={song.title}
        description={`${song.album} (${song.year})`}
        image={band.albumCovers?.[song.album] ? { src: band.albumCovers[song.album], alt: `${song.album} album cover` } : undefined}
      />

      <p className="mb-4 inline-block rounded-full border border-gray-300 px-3 py-1 text-sm font-bold">
        {step.label} — Step {stepIndex + 1} of {songSteps.length}
      </p>

      <div className={step.slug === "practice" ? "" : "hidden"} aria-hidden={step.slug !== "practice"}>
        {practiceMounted && (step.slug === "practice" || Boolean(song.choiceExercise)) && <Card className="grid gap-4">
        {youtubeUrl && !song.choiceExercise ? <section ref={videoRef} className="relative mx-auto aspect-video w-full max-w-[65dvh]">
            <div className={floating ? "fixed z-40 aspect-video" : "absolute inset-0"} style={floating ?? undefined}>
              <Card className={floating ? "shadow-xl" : "bg-transparent p-0!"}>
                <VideoPlayer
                  src={youtubeUrl}
                  withBottomMargin={false}
                />
              </Card>
            </div>
        </section> : !youtubeUrl ? (
          <a
            href={youtubeSearchUrl.href}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl bg-(--background) p-4 font-bold underline"
          >
            Search on YouTube
          </a>
        ) : null}

        <SongChoiceExercise key={song.slug} song={song} albumCoverUrl={band.albumCovers?.[song.album]} active={step.slug === "practice"} />
        {song.practiceYoutubeUrl && youtubeUrl && (
          <div><Button href={youtubeUrl}>Watch the music video</Button></div>
        )}
        </Card>}
      </div>

      {step.slug === "karaoke" && (
        <section className="fixed inset-0 z-100 flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label={`Karaoke: ${song.title}`}>
          <button type="button" aria-label="Close Karaoke" className="absolute inset-0 bg-black/50" onClick={() => goToStep("practice")} />
          <div className="relative z-10 flex max-h-[95dvh] w-full max-w-6xl flex-col gap-4 overflow-y-auto rounded-xl bg-(--background) p-4 text-(--text-color) shadow-xl">
            <div className="flex items-center justify-between gap-4">
              <div className="min-w-0 flex-1 [&>div]:mb-0">
                <PageHeader
                  eyebrow="Karaoke"
                  title={song.title}
                  description={`${song.album} (${song.year})`}
                  image={
                    band.albumCovers?.[song.album]
                      ? {
                          src: band.albumCovers[song.album],
                          alt: `${song.album} album cover`,
                        }
                      : undefined
                  }
                  showNavigationTrail={false}
                />
              </div>
              <Button
                ariaLabel="Close Karaoke"
                icon={<X />}
                onClick={() => goToStep("practice")}
                className="size-11! self-start p-1!"
              />
            </div>
            {youtubeUrl && <div className="mx-auto w-full max-w-4xl"><SongKaraokeVideo src={youtubeUrl} segments={timedLines} onTimeUpdate={setKaraokeTime} /></div>}
            <div className="flex h-44 flex-col items-center justify-center gap-2 overflow-hidden rounded-xl bg-(--surface) p-4 text-center sm:h-32" aria-live="off">
              {visibleLines.map((segment, offset) => {
                const lineIndex = visibleLineStart + offset;
                if (!segment.text) return null;
                return (
                  <p
                    key={lineIndex}
                    className={`min-h-7 text-base font-bold sm:text-xl ${lineIndex === sungLineIndex ? "text-(--text-color)" : lineIndex < sungLineIndex ? "text-(--text-color)/60 [mask-image:linear-gradient(to_bottom,transparent_0%,black_80%)]" : "text-(--text-color)/60 [mask-image:linear-gradient(to_bottom,black_20%,transparent_100%)]"}`}
                  >
                    {lineIndex === sungLineIndex ? karaokeWords(segment.text[0], markedCount) : segment.text[0]}
                  </p>
                );
              })}
            </div>
            <SequenceNavigation
              previousLabel="Listen & choose"
              nextLabel="Album"
              onPrevious={() => goToStep("practice")}
              onNext={() => navigate(albumPath)}
              ariaLabel="Song steps"
            />
          </div>
        </section>
      )}

      {step.slug === "practice" && (
        <SequenceNavigation
          previousLabel={song.album}
          nextLabel="Karaoke"
          onPrevious={() => navigate(albumPath)}
          onNext={() => goToStep("karaoke")}
          ariaLabel="Song steps"
        />
      )}
    </div>
  );
}
