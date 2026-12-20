import { ActionTextRow } from "@/components/content/ActionTextRow";
import { Audio } from "@/components/ui/Audio";
import { Surface } from "@/components/ui/Surface";
import { wordAudio } from "@/helpers/content";

const groups = [
  {
    title: "Fruit and vegetables",
    words: [
      "apples",
      "blueberries",
      "tomatoes",
      "lemons",
      "oranges",
      "lettuce",
      "bananas",
      "onions",
      "carrots",
      "kiwis",
      "broccoli",
      "potatoes",
    ],
  },
  {
    title: "Grains",
    words: ["noodles", "rice", "bread", "cereal", "crackers", "pasta"],
  },
  {
    title: "Meat and other proteins",
    words: ["nuts", "chicken", "eggs", "fish", "beans", "beef"],
  },
  {
    title: "Dairy",
    words: ["milk", "cheese", "yogurt"],
  },
  {
    title: "Fats and oils",
    words: ["oil", "butter", "mayonnaise", "cream"],
  },
] as const;

const audioFile = (word: string) =>
  wordAudio(`${word.toLowerCase().replaceAll(" ", "-")}.mp3`);

export const FoodWords = () => (
  <Surface title="Food" inset className="mb-4">
    <p className="mb-4">Listen to words for food.</p>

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
