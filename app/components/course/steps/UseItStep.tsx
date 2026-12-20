import type { UseItData } from "@/data/learn/course/lesson-step-types";
import { Surface } from "@/components/ui/Surface";

export function UseItStep({ data }: { data: UseItData }) {
  return (
    <Surface className="rounded-2xl!">
      <h3 className="mb-4 text-lg font-bold">{data.instruction}</h3>
      <div className="mb-4 grid gap-2">
        {data.prompts.map((prompt) => (
          <p key={prompt}>• {prompt}</p>
        ))}
      </div>
      <div className="rounded-xl bg-(--white) p-4">
        {data.model.map(([speaker, text], index) => (
          <p key={index}>
            <b>{speaker}:</b> {text}
          </p>
        ))}
      </div>
    </Surface>
  );
}
