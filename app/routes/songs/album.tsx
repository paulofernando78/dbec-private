import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useParams } from "react-router";
import { Disc3, LockKeyhole } from "lucide-react";

import { ActionTextRow } from "@/components/content/ActionTextRow";
import { AlbumCoverCarousel } from "@/components/content/AlbumCoverCarousel";
import { PageHeader } from "@/components/content/PageHeader";
import { Button } from "@/components/ui/Button";
import { Surface } from "@/components/ui/Surface";
import { albumId, findBand } from "@/data/content/songs/index";

export default function SongsAlbum() {
  const { key: navigationKey } = useLocation();
  const { band: bandSlug, album } = useParams();
  const band = findBand(bandSlug);
  const bandPath = band ? `/songs/${band.slug}` : "/songs";
  const albums = band?.songs.reduce<{ id: string; title: string; year: number; songs: typeof band.songs }[]>(
    (groups, song) => {
      const existing = groups.find((group) => group.title === song.album && group.year === song.year);
      if (existing) existing.songs.push(song);
      else groups.push({ id: albumId(song.album, song.year), title: song.album, year: song.year, songs: [song] });
      return groups;
    },
    [],
  ) ?? [];
  const [selection, setSelection] = useState<{ navigationKey: string; id: string }>();
  const selectedAlbum = selection?.navigationKey === navigationKey ? selection.id : album;
  const selected = albums.find((item) => item.id === selectedAlbum);
  const firstTrack = selected?.songs[0];
  const tracksRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    tracksRef.current?.parentElement?.parentElement?.scrollIntoView({ block: "start", behavior: "smooth" });
  }, [navigationKey, selection]);

  if (!band || !firstTrack) {
    return (
      <Surface inset title="Album not found">
        <Link className="font-bold underline" to={bandPath}>
          Back to {band?.name ?? "Songs"}
        </Link>
      </Surface>
    );
  }

  const albumCovers = albums.map(({ id, title, year }) => ({
    id,
    title,
    year,
    coverUrl: band.albumCovers?.[title],
    to: `${bandPath}/albums/${id}`,
  }));

  return (
    <div>
      <PageHeader
        eyebrow={`Content • Songs • ${band.name}`}
        title={firstTrack.album}
        description={String(firstTrack.year)}
      />

      <AlbumCoverCarousel
        albums={albumCovers}
        initialId={selectedAlbum}
        title="Albums"
        kind="album"
        onSelect={(id) => setSelection({ navigationKey, id })}
      />
      <Surface inset title="Tracks">
        <ol ref={tracksRef} className="grid divide-y divide-slate-300">
          {selected.songs.map((song) => (
            <ActionTextRow
              key={song.slug}
              className="px-2 py-2"
              action={
                <Button
                  href={song.locked ? undefined : `${bandPath}/${song.slug}`}
                  disabled={song.locked}
                  ariaLabel={
                    song.locked
                      ? `${song.title} is locked`
                      : `Open ${song.title}`
                  }
                  icon={
                    song.locked ? (
                      <LockKeyhole aria-hidden="true" />
                    ) : (
                      <Disc3 aria-hidden="true" />
                    )
                  }
                  className={
                    song.locked
                      ? "disabled:opacity-100! disabled:brightness-100!"
                      : undefined
                  }
                />
              }
            >
              <span className="font-bold">{song.title}</span>
            </ActionTextRow>
          ))}
        </ol>
      </Surface>
    </div>
  );
}
