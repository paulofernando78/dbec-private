import { Text } from "./Text";
import { Surface } from "@/components/ui/Surface";
import { Audio } from "@/components/ui/Audio";
import { ActionTextRow } from "@/components/content/ActionTextRow";

import type { RichContent } from "@/helpers/content";

export type Notes = {
  display?: "block" | "inline";
  as?: "p" | "span";
  parts: RichContent;
};

export type NotesProps = {
  value?: Notes[];
};

export const Notes = ({ value = [] }: NotesProps) => {
  return (
    <Surface title="Notes" inset className="mb-4">
      <div className="grid gap-3">
        {value.map((note, index) => {
          const audio = note.parts.find(
            (part) => typeof part === "object" && part.audio,
          );
          const audioSource =
            typeof audio === "object" ? audio.audio : undefined;
          const text = note.parts.filter((part) => part !== audio);
          const fallbackText = text
            .map((part) =>
              typeof part === "string" ? part : (part.part ?? ""),
            )
            .join("");

          return (
            <ActionTextRow
              key={index}
              as="div"
              className="min-h-0 gap-3 pb-0"
              action={audioSource ? (
                <Audio
                  asButton
                  ariaLabel={`Play note ${index + 1}`}
                  src={audioSource}
                  fallbackText={fallbackText}
                  wrapperClassName="shrink-0"
                />
              ) : null}
            >
              <Text
                display={note.display ?? "block"}
                as={note.as}
                value={text}
              />
            </ActionTextRow>
          );
        })}
      </div>
    </Surface>
  );
};
