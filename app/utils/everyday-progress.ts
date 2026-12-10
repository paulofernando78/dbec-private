const EVERYDAY_COMPLETED_PREFIX = "dbec_everyday_";
const EVERYDAY_PROGRESS_EVENT = "dbec:everyday-progress";

/** `/everyday-activities/taking-a-shower` → `taking-a-shower`. */
export function everydayUnitSlug(href: string) {
  return href.split("/").filter(Boolean).pop() ?? href;
}

function everydayCompletionKey(unitSlug: string) {
  return `${EVERYDAY_COMPLETED_PREFIX}${unitSlug}_completed`;
}

export function isEverydayUnitCompleted(unitSlug: string) {
  if (typeof window === "undefined") return false;
  return window.localStorage.getItem(everydayCompletionKey(unitSlug)) === "1";
}

export function completeEverydayUnit(unitSlug: string) {
  if (typeof window === "undefined") return;

  const key = everydayCompletionKey(unitSlug);
  if (window.localStorage.getItem(key) === "1") return;

  window.localStorage.setItem(key, "1");
  window.dispatchEvent(new Event(EVERYDAY_PROGRESS_EVENT));
}

export function subscribeToEverydayProgress(onChange: () => void) {
  if (typeof window === "undefined") return () => {};

  const handleStorage = (event: StorageEvent) => {
    if (event.key?.startsWith(EVERYDAY_COMPLETED_PREFIX)) onChange();
  };

  window.addEventListener(EVERYDAY_PROGRESS_EVENT, onChange);
  window.addEventListener("storage", handleStorage);

  return () => {
    window.removeEventListener(EVERYDAY_PROGRESS_EVENT, onChange);
    window.removeEventListener("storage", handleStorage);
  };
}
