import { Surface } from "@/components/ui/Surface";

type GameHowToPlayProps = {
  intro?: string;
  steps: readonly string[];
  className?: string;
};

/**
 * Card de instruções compartilhado pelos jogos online. O título vem do `Surface`
 * (como no card “Online classroom game”) e o corpo usa os mesmos tamanhos de
 * fonte em todos os jogos.
 */
export function GameHowToPlay({ intro, steps, className }: GameHowToPlayProps) {
  return (
    <Surface
      maxContent
      title="How to play"
      className={`bg-(--surface) shadow-sm${className ? ` ${className}` : ""}`}
    >
      {intro && <p className="text-sm text-slate-500">{intro}</p>}
      <ol className="mt-4 space-y-2 text-sm leading-6 text-slate-600">
        {steps.map((step, index) => (
          <li key={index}>{`${index + 1}. ${step}`}</li>
        ))}
      </ol>
    </Surface>
  );
}