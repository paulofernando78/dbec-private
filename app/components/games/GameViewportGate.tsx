import { useEffect, useRef, useState, type ReactNode } from "react";
import { Monitor, Smartphone } from "lucide-react";

import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { Surface } from "@/components/ui/Surface";

const DESKTOP_QUERY = "(min-width: 1024px)";
const TOUCH_QUERY = "(pointer: coarse)";

/**
 * Returns `undefined` until mounted so the server render and the first client
 * render agree, avoiding a flash of the restriction notice on desktop.
 */
function useMediaMatch(query: string) {
  const [matches, setMatches] = useState<boolean>();

  useEffect(() => {
    const media = window.matchMedia(query);
    const update = () => setMatches(media.matches);

    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, [query]);

  return matches;
}

type GameViewportGateProps = {
  children: ReactNode;
};

/**
 * Old PC games need a desktop-sized screen. Below `lg` the player is not
 * mounted at all (so the game bundle and save sync never load) and a notice
 * explains that the game must be opened on a computer.
 */
export function GameViewportGate({ children }: GameViewportGateProps) {
  const canPlay = useMediaMatch(DESKTOP_QUERY);

  if (canPlay === undefined) return null;
  if (canPlay) return <>{children}</>;

  return <RestrictedGameNotice />;
}

function RestrictedGameNotice() {
  const isMobile = useMediaMatch(TOUCH_QUERY) === true;
  const [isOpen, setIsOpen] = useState(true);
  const monitorRef = useRef<HTMLDivElement>(null);

  const title = isMobile ? "Use a computer" : "Screen too small";
  const description = isMobile
    ? "This game is only available on a computer. Open this page on a desktop or laptop to play."
    : "This game needs a wider window. Resize your browser to at least 1024 px wide to play.";
  const Icon = isMobile ? Smartphone : Monitor;

  return (
    <div className="w-full" role="note" aria-label={title}>
      <Surface className="bg-transparent! p-0!">
        <div
          ref={monitorRef}
          className="flex aspect-4/3 flex-col items-center justify-center gap-4 rounded-2xl border-2 border-dashed border-slate-300 bg-slate-100 px-6 text-center text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
        >
          <Icon aria-hidden="true" className="size-10" />
          <p className="max-w-xs text-sm font-semibold">{title}</p>
          <Button onClick={() => setIsOpen(true)}>Why can’t I play?</Button>
        </div>
      </Surface>

      {isOpen && (
        <Modal
          title={title}
          anchorRef={monitorRef}
          onClose={() => setIsOpen(false)}
          className="max-w-md"
        >
          <p className="text-sm leading-6 text-slate-500 dark:text-slate-400">
            {description}
          </p>
          <div className="mt-6 flex justify-end">
            <Button onClick={() => setIsOpen(false)}>Got it</Button>
          </div>
        </Modal>
      )}
    </div>
  );
}
