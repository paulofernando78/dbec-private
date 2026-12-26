import { useNavigate } from "react-router";
import { Monitor } from "lucide-react";

import { ProgressCollectionCard } from "@/components/content/ProgressCollectionCard";

export type StudioGame = {
  href: string;
  label: string;
  description: string;
  date: string;
  series?: string;
  comingSoon?: boolean;
};

type GameStudioCardProps = {
  studio: string;
  image?: string;
  games: StudioGame[];
  gameCompletion: Record<string, boolean>;
  onGameCompletionChange: (gameId: string, completed: boolean) => void;
  /** `null` enquanto a sessão carrega; `false` tranca os jogos atrás do login. */
  isAuthenticated: boolean | null;
};

export function GameStudioCard({
  studio,
  image,
  games,
  gameCompletion,
  onGameCompletionChange,
  isAuthenticated,
}: GameStudioCardProps) {
  const navigate = useNavigate();
  const completedGames = games.filter(
    (game) => gameCompletion[game.href],
  ).length;

  const resetStudio = () => {
    games.forEach((game) => {
      if (gameCompletion[game.href]) {
        onGameCompletionChange(game.href, false);
      }
    });
  };

  return (
    <ProgressCollectionCard
      className="mb-4"
      title={studio}
      headerImage={image}
      headerImageAlt={image ? `${studio} characters` : undefined}
      completedCount={completedGames}
      totalCount={games.length}
      resetAriaLabel={`Reset progress for ${studio}`}
      onReset={resetStudio}
      disableResetWhenEmpty
      itemIcon={<Monitor aria-hidden="true" />}
      items={games.map((game, index) => {
        const lockedByLogin = !game.comingSoon && isAuthenticated === false;
        const isLocked = game.comingSoon || lockedByLogin;

        return {
          id: game.href,
          eyebrow: game.date,
          title: game.label,
          description: game.description,
          groupTitle:
            game.series && game.series !== games[index - 1]?.series
              ? game.series
              : undefined,
          meta: game.comingSoon ? "Coming soon" : undefined,
          metaItalic: game.comingSoon,
          isCompleted: gameCompletion[game.href] ?? false,
          isLocked,
          ariaLabel: game.comingSoon
            ? `${game.label} — Coming soon`
            : lockedByLogin
              ? `Locked: ${game.label}`
              : `Open ${game.label}`,
          onClick:
            game.comingSoon
              ? undefined
              : () => {
                  if (lockedByLogin) {
                    window.dispatchEvent(new Event("dbec:open-login"));
                    return;
                  }
                  navigate(game.href);
                },
        };
      })}
    />
  );
}
