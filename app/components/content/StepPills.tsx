import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";

export type StepPillItem = {
  id: string;
  label: string;
  /** Texto secundário à direita do nome (ex.: "Page 2"). */
  meta?: string;
};

type StepPillsProps = {
  items: readonly StepPillItem[];
  currentIndex: number;
  onSelect: (id: string) => void;
  /** Cor do item ativo; por defeito azul. */
  activeClassName?: string;
  className?: string;
  /** Mostra a posição "X/Y" antes do nome; por defeito ligado. */
  showCount?: boolean;
};

const defaultActiveClassName =
  "text-blue-700 [text-shadow:0_0_8px_rgba(37,99,235,0.55)]";

const DRAG_THRESHOLD = 4;

/** Lista de passos em pílulas cinzentas, com o passo atual destacado. */
export function StepPills({
  items,
  currentIndex,
  onSelect,
  activeClassName = defaultActiveClassName,
  className = "mt-4 mb-4",
  showCount = true,
}: StepPillsProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{
    startX: number;
    startScrollLeft: number;
  } | null>(null);
  const suppressClickRef = useRef(false);
  const [edges, setEdges] = useState({ left: false, right: false });

  const updateEdges = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;

    setEdges({
      left: el.scrollLeft > 1,
      right: el.scrollLeft + el.clientWidth < el.scrollWidth - 1,
    });
  }, []);

  useEffect(() => {
    updateEdges();
    const el = scrollRef.current;
    if (!el) return;

    const observer = new ResizeObserver(updateEdges);
    observer.observe(el);
    return () => observer.disconnect();
  }, [updateEdges, items.length]);

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    suppressClickRef.current = false;
    if (event.pointerType !== "mouse" || event.button !== 0) return;

    const el = scrollRef.current;
    if (!el) return;

    dragRef.current = {
      startX: event.clientX,
      startScrollLeft: el.scrollLeft,
    };
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    const el = scrollRef.current;
    if (!drag || !el) return;

    const delta = event.clientX - drag.startX;
    if (Math.abs(delta) > DRAG_THRESHOLD) {
      suppressClickRef.current = true;
      if (!el.hasPointerCapture(event.pointerId)) {
        el.setPointerCapture(event.pointerId);
      }
    }
    el.scrollLeft = drag.startScrollLeft - delta;
  };

  const endDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragRef.current) return;

    dragRef.current = null;
    if (scrollRef.current?.hasPointerCapture(event.pointerId)) {
      scrollRef.current.releasePointerCapture(event.pointerId);
    }
  };

  const fade = "2rem";
  const maskImage =
    edges.left && edges.right
      ? `linear-gradient(to right, transparent, black ${fade}, black calc(100% - ${fade}), transparent)`
      : edges.left
        ? `linear-gradient(to right, transparent, black ${fade})`
        : edges.right
          ? `linear-gradient(to left, transparent, black ${fade})`
          : undefined;

  return (
    <div
      className={`sticky top-0 z-20 bg-(--white) ${className} border border-gray-300 rounded-full`}
    >
      <div
        ref={scrollRef}
        onScroll={updateEdges}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onClickCapture={(event) => {
          if (suppressClickRef.current) {
            event.preventDefault();
            event.stopPropagation();
            suppressClickRef.current = false;
          }
        }}
        style={{ maskImage, WebkitMaskImage: maskImage }}
        className="flex cursor-grab touch-pan-x flex-nowrap gap-2 overflow-x-auto p-1 select-none active:cursor-grabbing [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {items.map((item, index) => {
          const isCurrent = index === currentIndex;

          return (
            <button
              key={item.id}
              type="button"
              aria-current={isCurrent ? "page" : undefined}
              onClick={() => onSelect(item.id)}
              className={`m-1 shrink-0 cursor-pointer whitespace-nowrap rounded-full bg-gray-200 px-3 py-1 text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 ${
                isCurrent
                  ? activeClassName
                  : "text-slate-500 hover:bg-gray-300 hover:text-slate-700"
              }`}
            >
              {showCount && (
                <span className="mr-1.5 font-semibold opacity-60">
                  {index + 1}/{items.length}
                </span>
              )}
              {item.label}
              {item.meta && (
                <span className="ml-1.5 font-semibold opacity-60">
                  {item.meta}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
