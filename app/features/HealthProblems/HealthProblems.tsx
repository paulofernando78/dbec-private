import { ActionTextRow } from "@/components/content/ActionTextRow";
import { Audio } from "@/components/ui/Audio";
import { Surface } from "@/components/ui/Surface";
import { wordAudio } from "@/helpers/content";

const healthProblems = [
  "a backache",
  "an earache",
  "a headache",
  "a stomachache",
  "a toothache",
  "a cold",
  "a cough",
  "a fever",
  "the flu",
  "a sore throat",
] as const;

const audioFile = (problem: string) =>
  wordAudio(`${problem.toLowerCase().replaceAll(" ", "-")}.mp3`);

export const HealthProblems = () => (
  <Surface title="Health Problems" inset className="mb-4">
    <p className="mb-4">Listen to common health problems.</p>

    <ul className="grid grid-cols-1 gap-2 lg:grid-cols-2">
      {healthProblems.map((problem) => (
        <ActionTextRow
          key={problem}
          className="rounded-xl bg-(--white) p-2"
          action={
            <Audio
              asButton
              ariaLabel={`Play ${problem}`}
              src={audioFile(problem)}
              fallbackText={problem}
              wrapperClassName="shrink-0"
            />
          }
        >
          <span className="font-bold">{problem}</span>
        </ActionTextRow>
      ))}
    </ul>
  </Surface>
);
