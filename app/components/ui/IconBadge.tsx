import type { LucideIcon } from "lucide-react";

type IconBadgeProps = {
  icon: LucideIcon;
  className?: string;
};

/** Ícone redondo sobre `bg-(--surface)`, usado como marcador visual dos players. */
export const IconBadge = ({ icon: Icon, className = "" }: IconBadgeProps) => (
  <span
    aria-hidden="true"
    className={`flex size-10 shrink-0 items-center justify-center rounded-full bg-(--surface) text-slate-500 ${className}`}
  >
    <Icon className="size-5" />
  </span>
);
