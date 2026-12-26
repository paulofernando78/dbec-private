import { useEffect, useState } from "react";

import { useSession } from "@/hooks/useSession";
import { GameStudioCard } from "@/components/games/GameStudioCard";
import { PageHeader } from "@/components/content/PageHeader";
import { PageSections } from "@/components/content/PageSections";
import { TableOfContents } from "@/components/content/TableOfContents";
import { gameStudios } from "@/data/content/games/old-pc-games/studios";

const studioSlug = (studio: string) =>
  studio
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export default function Game() {
  const session = useSession();
  const isAuthenticated = session === undefined ? null : Boolean(session);
  const [gameCompletion, setGameCompletion] = useState<Record<string, boolean>>(
    {},
  );

  useEffect(() => {
    fetch("/api/lesson-progress")
      .then((response) => {
        if (!response.ok) throw new Error("Could not load game progress.");
        return response.json();
      })
      .then((result) => setGameCompletion(result.lessons ?? {}))
      .catch(() => setGameCompletion({}));
  }, []);

  const saveGameCompletion = (gameId: string, completed: boolean) => {
    const previous = gameCompletion[gameId] ?? false;
    setGameCompletion((current) => ({ ...current, [gameId]: completed }));

    void fetch("/api/lesson-progress", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ lessonId: gameId, completed }),
    }).then((response) => {
      if (!response.ok) {
        setGameCompletion((current) => ({ ...current, [gameId]: previous }));
      }
    });
  };

  return (
    <div>
      <PageHeader eyebrow="Content" title="Games" />

      <TableOfContents
        items={gameStudios.map((group) => ({
          href: studioSlug(group.studio),
          label: group.studio,
          meta: `${group.games.length} games`,
        }))}
      />

      <PageSections showTableOfContents={false} subtitle="GAMES">
        {gameStudios.map((group) => (
          <div
            key={group.studio}
            id={studioSlug(group.studio)}
            className="scroll-mt-2"
          >
            <GameStudioCard
              studio={group.studio}
              image={group.image}
              games={group.games}
              gameCompletion={gameCompletion}
              onGameCompletionChange={saveGameCompletion}
              isAuthenticated={isAuthenticated}
            />
          </div>
        ))}
      </PageSections>
    </div>
  );
}
