import { ActionTextRow } from "@/components/content/ActionTextRow";
import { Audio } from "@/components/ui/Audio";
import { Surface } from "@/components/ui/Surface";
import { wordAudio } from "@/helpers/content";

const activities = [
  "answer email",
  "clean the house",
  "do the laundry",
  "exercise",
  "go grocery shopping",
  "visit relatives",
  "wash the car",
  "work or study",
] as const;

const audioFile = (activity: string) =>
  wordAudio(`${activity.toLowerCase().replaceAll(" ", "-")}.mp3`);

export const WeekendActivities = () => (
  <Surface title="Things to Do on the Weekend" inset className="mb-4">
    <p className="mb-4">Listen to common weekend activities.</p>

    <ul className="grid grid-cols-1 gap-2 lg:grid-cols-2">
      {activities.map((activity) => (
        <ActionTextRow
          key={activity}
          className="rounded-xl bg-(--white) p-2"
          action={
            <Audio
              asButton
              ariaLabel={`Play ${activity}`}
              src={audioFile(activity)}
              fallbackText={activity}
              wrapperClassName="shrink-0"
            />
          }
        >
          <span className="font-bold">{activity}</span>
        </ActionTextRow>
      ))}
    </ul>
  </Surface>
);
