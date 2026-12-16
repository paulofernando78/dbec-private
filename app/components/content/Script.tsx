import { useId, useState } from "react";

import { Button } from "@/components/ui/Button";
import { Paragraph } from "@/components/content/PageSections/Paragraph";
import { AudioPlayer } from "@/components/ui/AudioPlayer";
import type { RichContent } from "@/helpers/content";

import { Eye, EyeClosed } from "lucide-react";

// Os scripts não têm botões de áudio individuais: o texto é acompanhado pelo
// vídeo, então removemos esses tokens antes de renderizar.
const withoutAudio = (value: RichContent): RichContent =>
  value.flatMap((part) => {
    if (typeof part === "string" || !part?.audio) return [part];
    if (Object.keys(part).length === 1) return [];
    const { audio: _audio, ...rest } = part;
    return [rest];
  });

export interface ScriptProps {
  title?: string;
  content: {
    en: RichContent;
    pt: string;
  }[];
  /** Esconde o botão interno quando o toggle fica em outro lugar. */
  hideButton?: boolean;
  /** Estado controlado externamente (usado com `hideButton`). */
  open?: boolean;
  onToggle?: () => void;
  /**
   * Altura máxima da área rolável do texto (padrão `max-h-100`). Em janelas
   * baixas, como a do player de vídeo, passe um limite relativo ao viewport.
   */
  scrollAreaClassName?: string;
}

export const Script = ({
  title,
  content,
  hideButton = false,
  open,
  onToggle,
  scrollAreaClassName = "max-h-100",
}: ScriptProps) => {
  const [internalOpen, setInternalOpen] = useState(false);
  const isOpen = open ?? internalOpen;
  const contentId = useId();

  const toggleCollapsible = () => {
    setInternalOpen((prev) => !prev);
    onToggle?.();
  };
  return (
    <div>
      {!hideButton && (
        <div className="mb-6 flex items-center gap-2">
          <Button
            variant="answer"
            icon={isOpen ? <EyeClosed /> : <Eye />}
            onClick={toggleCollapsible}
            aria-expanded={isOpen}
            aria-controls={contentId}
          >
            <span className="pr-[.14rem] font-bold text-yellow-800">
              {title ?? "Script"}
            </span>
          </Button>
        </div>
      )}
      <div
        id={contentId}
        className="smooth-collapse"
        data-open={isOpen}
        aria-hidden={!isOpen}
      >
        <div className="smooth-collapse__inner">
          <div className="mt-4 overflow-hidden rounded-lg border border-gray-300">
            {/* `contain-paint` isola o texto que rola aqui de dentro: sem
                isso o conteúdo escondido aumenta o scroll do contêiner pai
                (o modal do player), criando espaço vazio abaixo do script. */}
            <div
              className={`${scrollAreaClassName} min-h-40 overflow-y-auto bg-white p-3 contain-paint`}
            >
              {/* <AudioPlayer src="" /> */}
              {content.map((line) => (
                <div key={line.pt} className="mb-4 last:mb-0">
                  <Paragraph value={withoutAudio(line.en)} />
                  <p className="text-gray-500">{line.pt}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
