import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate, useParams, useSearchParams } from "react-router";

import { PageHeader } from "@/components/content/PageHeader";
import { AlbumCoverCarousel } from "@/components/content/AlbumCoverCarousel";
import { SongChoiceExercise } from "@/components/content/SongChoiceExercise";
import { SequenceNavigation } from "@/components/content/SequenceNavigation";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { VideoPlayer } from "@/components/ui/VideoPlayer";
import { albumId, findBand, findSong } from "@/data/content/songs/index";

const VIDEO_SCROLL_OFFSET = 16;
const songSteps = [
  { slug: "get-ready", label: "Get ready" },
  { slug: "practice", label: "Listen & choose" },
  { slug: "lyrics", label: "Lyrics" },
] as const;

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
  const requestedStep = searchParams.get("step");
  const stepIndex = Math.max(0, songSteps.findIndex(({ slug }) => slug === requestedStep));
  const step = songSteps[stepIndex];
  const [openedPracticeSong, setOpenedPracticeSong] = useState<string | null>(null);
  const practiceMounted = step.slug === "practice" || openedPracticeSong === song?.slug;

  useEffect(() => {
    if (step.slug === "practice" && song) setOpenedPracticeSong(song.slug);
  }, [step.slug, song]);

  useEffect(() => {
    const video = videoRef.current;
    const scrollArea = video?.closest<HTMLElement>("[data-scroll-container]");
    if (!video || !scrollArea || (step.slug !== "practice" && step.slug !== "lyrics")) return;

    const top = scrollArea.scrollTop + video.getBoundingClientRect().top
      - scrollArea.getBoundingClientRect().top - scrollArea.clientTop
      - VIDEO_SCROLL_OFFSET;
    scrollArea.scrollTo({ top, behavior: "smooth" });
  }, [navigationKey, youtubeUrl, step.slug]);

  useEffect(() => {
    const video = videoRef.current;
    if (!youtubeUrl || !video || (step.slug !== "practice" && step.slug !== "lyrics")) return;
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
  const albumCovers = Array.from(new Map(band.songs.map((track) => {
    const id = albumId(track.album, track.year);
    return [id, {
      id,
      title: track.album,
      year: track.year,
      coverUrl: band.albumCovers?.[track.album],
      to: `/songs/${band.slug}/albums/${id}`,
    }] as const;
  })).values());
  const youtubeSearchUrl = new URL("https://www.youtube.com/results");
  youtubeSearchUrl.searchParams.set("search_query", `${band.name} ${song.title} official audio`);
  const albumPath = `/songs/${band.slug}/albums/${albumId(song.album, song.year)}`;
  const hasTranslations = song.lines.some((line) => line.portuguese.trim().length > 0);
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
      />

      <Card className="mb-4">
        <AlbumCoverCarousel
          albums={albumCovers}
          initialId={albumId(song.album, song.year)}
          title="Albums"
          kind="album"
        />
      </Card>

      <p className="mb-4 inline-block rounded-full border border-gray-300 px-3 py-1 text-sm font-bold">
        {step.label} — Step {stepIndex + 1} of {songSteps.length}
      </p>

      {step.slug === "get-ready" && (
        <Card inset title="Get ready">
          <p className="font-semibold">{song.title} · {band.name}</p>
          <p className="mt-2 text-slate-500">From {song.album} ({song.year}). Listen to each sung line, then put its words in the order you hear.</p>
          <p className="mt-2 text-slate-500">When you finish, review the {hasTranslations ? "lyrics and translations" : "lyrics"} on the last screen.</p>
        </Card>
      )}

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

        <SongChoiceExercise key={song.slug} song={song} active={step.slug === "practice"} />
        {song.practiceYoutubeUrl && youtubeUrl && (
          <div><Button href={youtubeUrl}>Watch the music video</Button></div>
        )}
        </Card>}
      </div>

      {step.slug === "lyrics" && <Card className="grid gap-4">
        {youtubeUrl && <section ref={videoRef} className="relative mx-auto aspect-video w-full max-w-[65dvh]">
          <div className={floating ? "fixed z-40 aspect-video" : "absolute inset-0"} style={floating ?? undefined}>
            <Card className={floating ? "shadow-xl" : "bg-transparent p-0!"}>
              <VideoPlayer src={youtubeUrl} withBottomMargin={false} />
            </Card>
          </div>
        </section>}
        <section className="rounded-xl bg-(--background) p-4">
          <h2 className="mb-4 text-lg font-bold">{song.title}</h2>
          {song.lines.length > 0 ? (
            <div className="grid gap-4">
              {song.lines.map((line, index) => (
                <div
                  key={`${line.english}-${index}`}
                  className="last:pb-0"
                >
                  <p className="font-semibold">{line.english}</p>
                  {line.portuguese && <p className="mt-1 text-slate-500">{line.portuguese}</p>}
                </div>
              ))}
            </div>
          ) : (
            <p className="text-slate-500">No English or Portuguese content added yet.</p>
          )}
        </section>
      </Card>}

      <SequenceNavigation
        previousLabel={songSteps[stepIndex - 1]?.label ?? song.album}
        nextLabel={songSteps[stepIndex + 1]?.label ?? "Album"}
        onPrevious={() => stepIndex > 0 ? goToStep(songSteps[stepIndex - 1].slug) : navigate(albumPath)}
        onNext={() => stepIndex < songSteps.length - 1 ? goToStep(songSteps[stepIndex + 1].slug) : navigate(albumPath)}
        ariaLabel="Song steps"
      />
    </div>
  );
}
