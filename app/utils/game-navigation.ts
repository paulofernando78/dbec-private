import type { NavigateFunction } from "react-router";

import { DASHBOARD_PATH_STORAGE_KEY } from "./session-storage";

/**
 * Leaves a game without dropping the player on the public home page.
 *
 * A game opened from inside the app (usually from the dashboard) has an app
 * entry behind it, so going back restores that exact page — including the
 * student the teacher was viewing. A shared room link opened directly has no
 * such entry, so the last known dashboard path is used instead.
 */
export function leaveGame(
  navigate: NavigateFunction,
  hasPreviousPage: boolean,
  dashboardPath?: string | null,
) {
  if (hasPreviousPage) {
    navigate(-1);
    return;
  }

  const storedDashboardPath =
    typeof window === "undefined"
      ? null
      : window.localStorage.getItem(DASHBOARD_PATH_STORAGE_KEY);

  navigate(dashboardPath ?? storedDashboardPath ?? "/", { replace: true });
}
