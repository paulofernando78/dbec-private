import { ActionTextRow } from "@/components/content/ActionTextRow";
import { Audio } from "@/components/ui/Audio";
import { Surface } from "@/components/ui/Surface";
import { wordAudio } from "@/helpers/content";

const sports = [
  "soccer",
  "basketball",
  "volleyball",
  "tennis",
  "baseball",
  "golf",
  "swimming",
  "running",
  "cycling",
  "boxing",
  "table tennis",
  "badminton",
] as const;

const audioFile = (sport: string) =>
  wordAudio(`${sport.toLowerCase().replaceAll(" ", "-")}.mp3`);

export const Sports = () => (
  <Surface title="Sports" inset className="mb-4">
    <p className="mb-4">Listen to the names of common sports.</p>

    <ul className="grid grid-cols-1 gap-2 lg:grid-cols-2">
      {sports.map((sport) => (
        <ActionTextRow
          key={sport}
          className="rounded-xl bg-(--white) p-2"
          action={
            <Audio
              asButton
              ariaLabel={`Play ${sport}`}
              src={audioFile(sport)}
              fallbackText={sport}
              wrapperClassName="shrink-0"
            />
          }
        >
          <span className="font-bold capitalize">{sport}</span>
        </ActionTextRow>
      ))}
    </ul>
  </Surface>
);
