import { Button } from "@/components/ui/Button";

export type EnglishVariant = "us" | "uk";

type LanguageVariantControlsProps = {
  variant: EnglishVariant;
  onVariantChange: (variant: EnglishVariant) => void;
  showPortuguese: boolean;
  onPortugueseChange: (show: boolean) => void;
  className?: string;
};

export function LanguageVariantControls({
  variant,
  onVariantChange,
  showPortuguese,
  onPortugueseChange,
  className = "",
}: LanguageVariantControlsProps) {
  return (
    <div className={`flex items-center gap-2 ${className}`} role="group" aria-label="Pronúncia e tradução">
      {(["us", "uk"] as const).map((option) => (
        <Button
          key={option}
          ariaLabel={option === "us" ? "Inglês americano" : "Inglês britânico"}
          pressed={variant === option}
          onClick={() => onVariantChange(option)}
          className={variant === option ? "ring-2 ring-blue-500" : ""}
          icon={<img src={`/media/images/flags/${option}.png`} alt="" width={32} height={32} className="size-7 object-contain" />}
        />
      ))}
      <Button
        ariaLabel="Mostrar tradução em português"
        pressed={showPortuguese}
        onClick={() => onPortugueseChange(!showPortuguese)}
        className={showPortuguese ? "ring-2 ring-blue-500" : ""}
        icon={<img src="/media/images/flags/br.png" alt="" width={32} height={32} className="size-7 object-contain" />}
      />
    </div>
  );
}
