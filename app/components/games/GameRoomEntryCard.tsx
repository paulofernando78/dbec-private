import { useEffect, useRef, useState, type ReactNode } from "react";
import { Card } from "@/components/ui/Card";

interface GameRoomEntryCardProps {
  children: ReactNode;
  className?: string;
}

/**
 * A lista de opções é alta (tema, nível, tempo e código), então ela rola dentro do cartão: a altura disponível é a que sobra na tela, sem empurrar o cabeçalho para fora.
 */
export function GameRoomEntryCard({ children, className }: GameRoomEntryCardProps) {
  const contentRef = useRef<HTMLDivElement>(null);
  const [maxContentHeight, setMaxContentHeight] = useState<number>();

  useEffect(() => {
    const content = contentRef.current;
    const scrollArea = content?.closest<HTMLElement>("[data-scroll-container]");
    if (!content || !scrollArea) return;

    const update = () => {
      const available =
        scrollArea.getBoundingClientRect().bottom -
        content.getBoundingClientRect().top -
        16;

      setMaxContentHeight(available > 200 ? Math.floor(available) : undefined);
    };

    update();

    const observer = new ResizeObserver(update);
    observer.observe(scrollArea);
    observer.observe(content.parentElement ?? content);
    return () => observer.disconnect();
  }, []);

  return (
    <Card
      title="Online classroom game"
      className={`max-w-sm bg-(--surface) shadow-sm ${className ? ` ${className}` : ""}`}
    >
      <div
        ref={contentRef}
        style={maxContentHeight ? { maxHeight: maxContentHeight } : undefined}
        className="-mx-1.5 overflow-y-auto overscroll-contain px-1.5 pb-1"
      >
        {children}
      </div>
    </Card>
  );
}
