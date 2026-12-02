/**
 * One audible source at a time.
 *
 * Every player (paragraph narration, sentence clips, browser speech) claims
 * playback before it starts, which stops whatever was playing before it. That
 * keeps two players from ever running together, even when they live in
 * different sections of the page.
 */

export type AudioOwner = {
  stop: () => void;
};

const elementOwners = new WeakMap<HTMLAudioElement, AudioOwner>();

let activeOwner: AudioOwner | null = null;

/** Playback owner backed by a plain `<audio>` element. */
export const audioElementOwner = (element: HTMLAudioElement): AudioOwner => {
  const existing = elementOwners.get(element);
  if (existing) return existing;

  const owner: AudioOwner = {
    stop: () => {
      element.pause();
      element.currentTime = 0;
    },
  };
  elementOwners.set(element, owner);
  return owner;
};

/** Stops the current playback (if any) and gives the turn to `owner`. */
export const startAudio = (owner: AudioOwner) => {
  const previous = activeOwner;

  if (previous && previous !== owner) {
    // Clear first so the pause handlers of the stopped player cannot release
    // the owner we are about to set.
    activeOwner = null;
    previous.stop();
  }

  activeOwner = owner;
};

/** Gives up the turn, letting the next player start from a clean state. */
export const releaseAudio = (owner: AudioOwner) => {
  if (activeOwner === owner) activeOwner = null;
};
