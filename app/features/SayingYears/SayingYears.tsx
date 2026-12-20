import { ActionTextRow } from "@/components/content/ActionTextRow";
import { Audio } from "@/components/ui/Audio";
import { Surface } from "@/components/ui/Surface";
import { wordAudio } from "@/helpers/content";

const years = [
  ["1900", "nineteen hundred"],
  ["1906", "nineteen oh six"],
  ["1995", "nineteen ninety-five"],
  ["2000", "two thousand"],
  ["2007", "two thousand seven"],
  ["2015", "two thousand fifteen or twenty fifteen"],
] as const;

export const SayingYears = () => (
  <Surface title="Saying Years" inset className="mb-4">
    <p className="mb-4">Listen to common ways to say years.</p>

    <ul className="grid grid-cols-1 gap-2 lg:grid-cols-2">
      {years.map(([year, spoken]) => (
        <ActionTextRow
          key={year}
          className="rounded-xl bg-(--white) p-2"
          action={
            <Audio
              asButton
              ariaLabel={`Play ${year}`}
              src={wordAudio(`${year}.mp3`)}
              fallbackText={spoken}
              wrapperClassName="shrink-0"
            />
          }
        >
          <span className="w-14 font-bold">{year}</span>
          <span className="font-bold">{spoken}</span>
        </ActionTextRow>
      ))}
    </ul>
  </Surface>
);
