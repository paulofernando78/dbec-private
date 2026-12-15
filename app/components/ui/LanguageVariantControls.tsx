import { Button } from "@/components/ui/Button";

type LanguageVariantControlsProps = {
  showPortuguese: boolean;
  onPortugueseChange: (show: boolean) => void;
  className?: string;
};

export function LanguageVariantControls({
  showPortuguese,
  onPortugueseChange,
  className = "",
}: LanguageVariantControlsProps) {
  return (
    <div
      className={`flex items-center gap-2 ${className}`}
      role="group"
      aria-label="Tradução"
    >
      <Button
        ariaLabel="Mostrar tradução em português"
        pressed={showPortuguese}
        onClick={() => onPortugueseChange(!showPortuguese)}
        className={showPortuguese ? "ring-2 ring-blue-500" : ""}
        icon={
          <img
            src="/media/images/flags/br.png"
            alt=""
            width={32}
            height={32}
            className="size-7 object-contain"
          />
        }
      />
    </div>
  );
}
