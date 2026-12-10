import { Card } from "@/components/ui/Card";

type GameHowToPlayProps = {
  intro?: string;
  steps: readonly string[];
  className?: string;
};

export function GameHowToPlay({ intro, steps, className }: GameHowToPlayProps) {
  return (
    <Card
      maxContent
      className={`bg-(--surface) shadow-sm${className ? ` ${className}` : ""}`}
    >
      <h2 className="text-xl font-black">How to play</h2>
      {intro && <p className="text-sm text-slate-500">{intro}</p>}
      <ol className="mt-4 space-y-2 text-sm text-slate-600">
        {steps.map((step, index) => (
          <li key={index}>{`${index + 1}. ${step}`}</li>
        ))}
      </ol>
    </Card>
  );
}
