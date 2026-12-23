import { Audio, type AudioSource } from "@/components/ui/Audio";

type AudioPlayerProps = {
  src: string | readonly AudioSource[];
  fallbackText?: string;
  ariaLabel?: string;
  withBottomMargin?: boolean;
  withBottomPadding?: boolean;
  background?: "surface" | "background";
  locked?: boolean;
};

const sourceKey = (src: string | readonly AudioSource[]) =>
  typeof src === "string"
    ? src
    : src
        .map((source) =>
          typeof source === "string"
            ? source
            : `${source.src}|${source.fallbackText ?? ""}`,
        )
        .join("||");

export const AudioPlayer = ({
  src,
  fallbackText,
  ariaLabel = "Play audio",
  withBottomMargin = true,
  withBottomPadding = true,
  background = "surface",
  locked = false,
}: AudioPlayerProps) => {
  return (
    <div
      className={`${withBottomMargin ? "mb-4" : ""} ${withBottomPadding ? "p-2.5 sm:p-3" : "px-2.5 pt-2.5 sm:px-3 sm:pt-3"} ${background === "background" ? "bg-(--white)" : "bg-(--surface)"} min-w-[min(100%,18rem)] rounded-xl`}
    >
      <Audio
        key={`${sourceKey(src) || "synth"}-${fallbackText ?? ""}`}
        asButton
        src={locked ? "" : src}
        fallbackText={locked ? undefined : fallbackText}
        locked={locked}
        speechLang="en-US"
        ariaLabel={ariaLabel}
        showPlayerControls
        wrapperClassName="flex w-full items-center gap-3"
      />
    </div>
  );
};
