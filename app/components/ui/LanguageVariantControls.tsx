import { Power } from "lucide-react";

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
        className={
          showPortuguese ? "[--button-icon:#16a34a]" : "[--button-icon:#dc2626]"
        }
        icon={<Power />}
      />
      <span className="text-sm font-bold">Translation</span>
    </div>
  );
}
