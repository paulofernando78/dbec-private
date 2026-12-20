import { ActionTextRow } from "@/components/content/ActionTextRow";
import { Audio } from "@/components/ui/Audio";
import { Surface } from "@/components/ui/Surface";
import { wordAudio } from "@/helpers/content";

const groups = [
  {
    title: "Furniture and home items",
    words: [
      "armchair",
      "curtains",
      "pictures",
      "bed",
      "table",
      "coffee table",
      "lamps",
      "sofa",
      "desk",
      "dresser",
      "chairs",
      "mirror",
      "bookcase",
      "rug",
      "cupboard",
    ],
  },
  {
    title: "Kitchen appliances",
    words: ["stove", "microwave", "refrigerator", "coffee maker"],
  },
] as const;

const audioFile = (word: string) =>
  wordAudio(`${word.toLowerCase().replaceAll(" ", "-")}.mp3`);

export const FurnitureAndAppliances = () => (
  <Surface title="Furniture and Appliances" inset className="mb-4">
    <p className="mb-4">Listen to words for things in a home.</p>

    <div className="grid gap-4">
      {groups.map((group) => (
        <section key={group.title}>
          <h4 className="mb-2 text-lg font-black">{group.title}</h4>
          <ul className="grid grid-cols-1 gap-2 lg:grid-cols-2">
            {group.words.map((word) => (
              <ActionTextRow
                key={word}
                className="rounded-xl bg-(--white) p-2"
                action={
                  <Audio
                    asButton
                    ariaLabel={`Play ${word}`}
                    src={audioFile(word)}
                    fallbackText={word}
                    wrapperClassName="shrink-0"
                  />
                }
              >
                <span className="font-bold capitalize">{word}</span>
              </ActionTextRow>
            ))}
          </ul>
        </section>
      ))}
    </div>
  </Surface>
);
