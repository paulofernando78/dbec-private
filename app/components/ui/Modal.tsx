import {
  useEffect,
  useLayoutEffect,
  useState,
  type ReactNode,
  type RefObject,
} from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";

import { Button } from "@/components/ui/Button";
import { Surface } from "@/components/ui/Surface";

type ModalProps = {
  title: string;
  subtitle?: string;
  onClose: () => void;
  children: ReactNode;
  /** Largura máxima do painel, em classes do Tailwind. */
  className?: string;
  /** Quando informado, centraliza o painel sobre este elemento em vez da janela. */
  anchorRef?: RefObject<HTMLElement | null>;
};

// Painel modal com fundo escurecido. Fecha com Esc, com o X ou clicando no fundo.
export const Modal = ({
  title,
  subtitle,
  onClose,
  children,
  className = "max-w-lg",
  anchorRef,
}: ModalProps) => {
  // Só existe no cliente: o portal usa `document.body`, que não existe no SSR.
  const [isMounted, setIsMounted] = useState(false);
  const [anchorPosition, setAnchorPosition] = useState<{ left: number; top: number }>();

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  useLayoutEffect(() => {
    if (!isMounted || !anchorRef) return;
    const anchor = anchorRef.current;
    if (!anchor) return;

    const update = () => {
      const rect = anchor.getBoundingClientRect();
      setAnchorPosition({
        left: rect.left + rect.width / 2,
        top: rect.top + rect.height / 2,
      });
    };

    update();
    window.addEventListener("resize", update);
    window.addEventListener("scroll", update, true);
    const observer = new ResizeObserver(update);
    observer.observe(anchor);

    return () => {
      window.removeEventListener("resize", update);
      window.removeEventListener("scroll", update, true);
      observer.disconnect();
    };
  }, [anchorRef, isMounted]);

  if (!isMounted) return null;

  // Portal no body: assim o painel fica centralizado na janela mesmo quando o
  // gatilho vive dentro de um ancestral com transform, overflow ou scroll.
  // O z-index fica acima das telas de jogo em tela cheia (z-100) e abaixo dos
  // diálogos de confirmação (z-120), como o seletor de cor do UNO.
  return createPortal(
    <div
      className={
        anchorRef
          ? "fixed inset-0 z-110"
          : "fixed inset-0 z-110 flex items-center justify-center p-4"
      }
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <button
        type="button"
        aria-label="Close"
        className="absolute inset-0 cursor-default bg-black/40"
        onClick={onClose}
      />

      <Surface
        style={
          anchorRef && anchorPosition
            ? { left: anchorPosition.left, top: anchorPosition.top }
            : undefined
        }
        className={`z-10 max-h-[85vh] overflow-y-auto shadow-xl ${
          anchorRef
            ? "fixed w-[calc(100vw-2rem)] -translate-x-1/2 -translate-y-1/2"
            : "relative"
        } ${className}`}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <h3 className="truncate text-lg font-bold" title={title}>
              {title}
            </h3>
            {subtitle && <p className="text-xs text-gray-500">{subtitle}</p>}
          </div>

          <Button icon={<X />} ariaLabel="Close" onClick={onClose} />
        </div>

        <div className="mt-4">{children}</div>
      </Surface>
    </div>,
    document.body,
  );
};
