import { ActionTextRow } from "@/components/content/ActionTextRow";
import { Audio } from "@/components/ui/Audio";
import { Surface } from "@/components/ui/Surface";
import { wordAudio } from "@/helpers/content";

const expressions = [
  "tonight",
  "tomorrow",
  "tomorrow afternoon",
  "tomorrow night",
  "next week",
  "next month",
  "next summer",
  "next year",
] as const;

const audioFile = (expression: string) =>
  wordAudio(`${expression.toLowerCase().replaceAll(" ", "-")}.mp3`);

export const FutureTimeExpressions = () => (
  <Surface title="Future Time Expressions" inset className="mb-4">
    <p className="mb-4">Listen to expressions for future plans.</p>

    <ul className="grid grid-cols-1 gap-2 lg:grid-cols-2">
      {expressions.map((expression) => (
        <ActionTextRow
          key={expression}
          className="rounded-xl bg-(--white) p-2"
          action={
            <Audio
              asButton
              ariaLabel={`Play ${expression}`}
              src={audioFile(expression)}
              fallbackText={expression}
              wrapperClassName="shrink-0"
            />
          }
        >
          <span className="font-bold">{expression}</span>
        </ActionTextRow>
      ))}
    </ul>
  </Surface>
);
