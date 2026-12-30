import type { CSSProperties, DragEventHandler, MouseEventHandler, ReactNode } from "react";
import type { AriaAttributes } from "react";

type ButtonProps = {
  ariaLabel?: string;
  ariaCurrent?: AriaAttributes["aria-current"];
  /** Para botões que abrem/fecham um bloco (disclosure). */
  ariaExpanded?: boolean;
  title?: string;
  icon?: ReactNode | string;
  children?: ReactNode;
  disabled?: boolean;
  ariaDisabled?: boolean;
  pressed?: boolean;
  onClick?: () => void;
  onMouseDown?: MouseEventHandler<HTMLButtonElement>;
  draggable?: boolean;
  onDragStart?: DragEventHandler<HTMLButtonElement>;
  href?: string;
  /** Só se aplica a links (`href`), para abrir noutro separador. */
  target?: "_blank" | "_self" | "_parent" | "_top";
  rel?: string;
  className?: string;
  style?: CSSProperties;
  variant?: "default" | "check" | "answer" | "reset" | "list";
  /**
   * `stacked` coloca o ícone em cima e o texto menor embaixo, num botão
   * quadrado de 60px — para ações secundárias como Shuffle e Recall.
   */
  layout?: "row" | "stacked";
  /**
   * Tamanho quadrado do botão: `sm` 32px, `md` 40px (padrão) e `lg` 48px.
   * O tamanho faz parte do componente — passar `size-8` em `className` não
   * funciona, porque o Tailwind resolve conflitos pela ordem do CSS.
   */
  size?: "sm" | "md" | "lg";
  /**
   * Tamanho do ícone dentro do botão: `sm` 14px, `md` 18px (padrão) e
   * `lg` 24px. O `size` passado ao ícone do Lucide não vence porque o
   * componente aplica `[&_svg]:size-*` por cima.
   */
  iconSize?: "sm" | "md" | "lg";
  type?: "button" | "submit" | "reset";
  /**
   * Ocupa toda a largura do container. Sem isto, um botão com texto é
   * `w-fit` — e `className="w-full"` sozinho não vence, porque o componente já
   * traz `!w-fit` (importante).
   */
  fullWidth?: boolean;
};

export const Button = ({
  type = "button",
  ariaLabel,
  ariaCurrent,
  ariaExpanded,
  title,
  icon,
  children,
  disabled,
  ariaDisabled,
  pressed,
  onClick,
  onMouseDown,
  draggable,
  onDragStart,
  href,
  target,
  rel,
  className = "",
  style,
  variant = "default",
  layout = "row",
  size = "md",
  iconSize = "md",
  fullWidth = false,
}: ButtonProps) => {
  const hasChildren = children != null;
  const hasText = typeof children === "string" || typeof children === "number";
  const isList = variant === "list";
  const isStacked = layout === "stacked";
  const sizeClasses = isStacked
    ? "size-15"
    : {
        sm: "size-8",
        md: "size-10",
        lg: "size-12",
      }[size];
  const iconClasses = {
    sm: "[&_svg]:size-3.5",
    md: "[&_svg]:size-4.5",
    lg: "[&_svg]:size-6",
  }[iconSize];
  const focusClasses =
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500";
  const baseClasses =
    isList
      ? `group relative block h-auto w-full cursor-pointer rounded-xl text-left text-(--text-color) transition-colors hover:bg-(--white) disabled:cursor-not-allowed disabled:opacity-55 ${focusClasses}`
      : `group relative grid ${sizeClasses} cursor-pointer place-items-center rounded-[12px] border border-(--button-border) bg-linear-to-b from-(--button-outer-start) to-(--button-outer-end) p-[3px] text-(--button-text) shadow-[0_1px_1px_rgba(0,0,0,0.3)] transition-[transform,box-shadow] duration-80 active:scale-[0.995] active:shadow-[0_0px_1px_rgba(0,0,0,0.5)] disabled:cursor-not-allowed disabled:opacity-55 disabled:brightness-[1.15] ${focusClasses}`;
  const textClasses = hasChildren
    ? isList
      ? ""
      : isStacked
        ? `!inline-flex !h-15 ${fullWidth ? "!w-full" : "!w-15"} items-center justify-center whitespace-nowrap font-bold`
        : `!inline-flex !h-[60px] ${fullWidth ? "!w-full" : "!w-fit !min-w-[60px]"} items-center justify-center whitespace-nowrap text-lg font-bold`
    : "";

  const content = (
      <span className={isList ? "block h-full w-full" : `${hasText ? (isStacked ? "h-full w-full px-1.5 py-1" : "h-full w-full px-4 py-2") : hasChildren ? (isStacked ? "h-full w-full p-1.5" : "h-full w-full p-2") : "absolute inset-1"} grid place-items-center rounded-lg bg-linear-to-b from-(--button-inner-start) to-(--button-inner-end)`}>
        <span className={`${isStacked ? "flex flex-col items-center justify-center gap-0.5" : "flex items-center gap-2"} ${iconClasses} [&_svg]:stroke-(--button-icon)`}>
          {icon}
          {isStacked && hasChildren ? (
            <span className="text-[0.65rem] leading-none font-semibold">{children}</span>
          ) : (
            children
          )}
        </span>
      </span>
  );
  const classes = `${baseClasses} ${textClasses} ${className} shrink-0`;

  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={rel}
        aria-label={ariaLabel}
        aria-current={ariaCurrent}
        title={title}
        style={style}
        className={classes}
        onClick={onClick}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      aria-label={ariaLabel}
      aria-current={ariaCurrent}
      aria-expanded={ariaExpanded}
      title={title}
      aria-disabled={ariaDisabled}
      aria-pressed={pressed}
      style={style}
      className={classes}
      onClick={onClick}
      onMouseDown={onMouseDown}
      draggable={draggable}
      onDragStart={onDragStart}
      disabled={disabled}
    >
      {content}
    </button>
  );
};
