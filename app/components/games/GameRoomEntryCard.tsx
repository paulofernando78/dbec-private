import { useEffect, useRef, useState, type ReactNode } from "react";
import { Surface } from "@/components/ui/Surface";

interface GameRoomEntryCardProps {
  /** Frase de abertura do jogo, sempre com o mesmo tamanho de fonte. */
  description?: ReactNode;
  error?: string;
  children: ReactNode;
  className?: string;
}

/**
 * A lista de opções é alta (tema, nível, tempo e código), então ela rola dentro do cartão: a altura disponível é a que sobra na tela, sem empurrar o cabeçalho para fora.
 * O cálculo desconta o padding do cartão e o do contêiner de rolagem, para a página nunca ganhar uma barra de rolagem própria.
 */
export function GameRoomEntryCard({
  description,
  error,
  children,
  className,
}: GameRoomEntryCardProps) {
  const contentRef = useRef<HTMLDivElement>(null);
  const [maxContentHeight, setMaxContentHeight] = useState<number>();

  useEffect(() => {
    const content = contentRef.current;
    const card = content?.parentElement;
    const scrollArea = content?.closest<HTMLElement>("[data-scroll-container]");
    if (!content || !card || !scrollArea) return;

    const update = () => {
      const cardPaddingBottom =
        Number.parseFloat(getComputedStyle(card).paddingBottom) || 0;
      const areaPaddingBottom =
        Number.parseFloat(getComputedStyle(scrollArea).paddingBottom) || 0;
      // 1px de folga para o arredondamento do navegador não criar rolagem.
      const available =
        scrollArea.getBoundingClientRect().bottom -
        areaPaddingBottom -
        content.getBoundingClientRect().top -
        cardPaddingBottom -
        1;

      setMaxContentHeight(available > 200 ? Math.floor(available) : undefined);
    };

    update();

    const observer = new ResizeObserver(update);
    observer.observe(scrollArea);
    observer.observe(card);
    observer.observe(content);
    window.addEventListener("resize", update);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <Surface
      title="Online classroom game"
      className={`max-w-sm bg-(--surface) shadow-sm ${className ? ` ${className}` : ""}`}
    >
      <div
        ref={contentRef}
        style={maxContentHeight ? { maxHeight: maxContentHeight } : undefined}
        className="-mx-1.5 overflow-y-auto overscroll-contain px-1.5 pb-0.5"
      >
        {description && (
          <p className="mb-4 text-sm text-slate-500">{description}</p>
        )}
        {children}
        {error && (
          <p role="alert" className="mt-3 text-sm font-semibold text-red-600">
            {error}
          </p>
        )}
      </div>
    </Surface>
  );
}
