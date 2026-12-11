import { useState, type ReactNode } from "react";
import { ChevronRight } from "lucide-react";

type CollapsibleVariant = "default" | "compact";

interface CollapsibleProps {
  title: ReactNode;
  children: ReactNode;
  variant?: CollapsibleVariant;
  className?: string;
  defaultOpen?: boolean;
}

const variantStyles: Record<
  CollapsibleVariant,
  { details: string; summary: string; icon: string; content: string }
> = {
  default: {
    details: "rounded-xl bg-(--background) p-4 leading-relaxed",
    summary:
      "flex cursor-pointer list-none items-center gap-2 font-bold [&::-webkit-details-marker]:hidden",
    icon: "size-5",
    content: "mt-3",
  },
  compact: {
    details: "rounded-lg bg-(--surface) p-3",
    summary:
      "flex cursor-pointer list-none items-center gap-2 text-sm font-bold uppercase text-orange-700 [&::-webkit-details-marker]:hidden",
    icon: "size-4",
    content: "mt-3",
  },
};

export const Collapsible = ({
  title,
  children,
  variant = "default",
  className,
  defaultOpen = false,
}: CollapsibleProps) => {
  const styles = variantStyles[variant];
  const [open, setOpen] = useState(defaultOpen);

  return (
    <details
      open={open}
      onToggle={(event) => setOpen(event.currentTarget.open)}
      className={[styles.details, className].filter(Boolean).join(" ")}
    >
      <summary className={styles.summary}>
        <ChevronRight
          aria-hidden="true"
          className={`${styles.icon} shrink-0 transition-transform [details[open]>summary>&]:rotate-90`}
        />
        {title}
      </summary>
      <div className={styles.content}>{children}</div>
    </details>
  );
};
