import { useEffect, useRef, type ReactNode } from "react";
import { CalendarDays, Clock } from "lucide-react";
import { NavigationTrail, type NavigationTrailCrumb } from "./NavigationTrail";
import { levelGradientClasses, type LevelTheme } from "@/utils/level-theme";

export type PageHeaderProps = {
  eyebrow?: string;
  title?: string;
  /** Uma string, ou uma lista em que cada item ocupa uma linha própria. */
  subtitle?: string | string[];
  description?: string;
  descriptions?: string[];
  footer?: string;
  date?: string;
  time?: string;
  image?: { src: string; alt: string };
  showNavigationTrail?: boolean;
  /** Trilha fixa: índice (TOC) > título atual. */
  trail?: readonly NavigationTrailCrumb[];
  /** Rótulo da página atual na trilha; usa `title` quando ausente. */
  trailTitle?: string;
  variant?: "default" | "level" | "dashboard";
  levelTheme?: LevelTheme;
  action?: ReactNode;
};

export const PageHeader = ({
  eyebrow,
  title,
  subtitle,
  description,
  descriptions = [],
  footer,
  date,
  time,
  image,
  showNavigationTrail = true,
  trail,
  trailTitle,
  variant = "default",
  levelTheme = "amber",
  action,
}: PageHeaderProps) => {
  const isLevel = variant === "level";
  const isDashboard = variant === "dashboard";
  const isCourseLevel = isLevel && eyebrow === "Learn • Course";
  const breadcrumbColor = isCourseLevel
    ? levelTheme === "amber"
      ? "text-gray-400"
      : "text-gray-300"
    : "text-gray-500";
  const breadcrumb = useRef<HTMLParagraphElement>(null);
  const breadcrumbMeasure = useRef<HTMLSpanElement>(null);
  const breadcrumbParts = eyebrow?.split(" • ") ?? [];
  const breadcrumbLines = breadcrumbParts.flatMap((part, index) =>
    index % 2 === 0
      ? [breadcrumbParts.slice(index, index + 2).join(" • ")]
      : [],
  );

  useEffect(() => {
    const container = breadcrumb.current;
    const measure = breadcrumbMeasure.current;
    if (!container || !measure) return;

    const fitBreadcrumb = () => {
      const width = measure.getBoundingClientRect().width;
      if (width > 0) {
        container.style.setProperty(
          "--breadcrumb-scale",
          String(Math.min(1, container.clientWidth / width)),
        );
      }
    };

    const observer = new ResizeObserver(fitBreadcrumb);
    observer.observe(container);
    observer.observe(measure);
    fitBreadcrumb();
    return () => observer.disconnect();
  }, [eyebrow, isDashboard]);
  const contentDescriptions = description
    ? [description, ...descriptions]
    : descriptions;

  const header = (
    <header
      className={`relative overflow-hidden rounded-lg ${
        isDashboard
          ? "p-0"
          : isLevel
            ? "p-4"
            : "bg-linear-to-br from-gray-200 to-gray-300 p-4"
      } ${isDashboard ? "" : isLevel ? levelGradientClasses[levelTheme] : ""}`}
    >
      {action && <div className="absolute right-4 top-4 z-20">{action}</div>}
      {!isDashboard && (
        <>
          <span
            aria-hidden="true"
            className={`absolute rounded-full ${
              isLevel
                ? "-right-10 -top-10 size-32 bg-white/20"
                : "-right-6 -top-8 size-24 bg-slate-500/15"
            }`}
          />
          <span
            aria-hidden="true"
            className={`absolute rounded-full ${
              isLevel
                ? "-bottom-20 right-8 size-40 bg-white/20"
                : "-bottom-20 right-8 size-28 bg-white/35"
            }`}
          />
        </>
      )}

      <div
        className={`relative z-10 ${image ? "flex items-start gap-2 sm:gap-4" : ""} ${action ? "pr-12" : ""}`}
      >
        {image && (
          <img
            src={image.src}
            alt={image.alt}
            className="size-16 shrink-0 rounded-lg object-cover sm:size-20"
          />
        )}
        <div className={image ? "min-w-0" : ""}>
          {eyebrow &&
            (isDashboard ? (
              <p className="mb-1 text-sm font-bold text-slate-500">{eyebrow}</p>
            ) : (
              <p
                ref={breadcrumb}
                className={`relative mb-1 w-full overflow-hidden text-[clamp(0.5rem,calc(1rem*var(--breadcrumb-scale,1)),1rem)] leading-6 font-black uppercase tracking-wider mb-4 ${breadcrumbColor}`}
              >
                {breadcrumbLines.map((line, index) => (
                  <span key={index} className="block truncate">
                    {line}
                  </span>
                ))}
                <span
                  ref={breadcrumbMeasure}
                  aria-hidden="true"
                  className="invisible absolute left-0 top-0 grid w-max whitespace-nowrap text-base tracking-wider"
                >
                  {breadcrumbLines.map((line, index) => (
                    <span key={index}>{line}</span>
                  ))}
                </span>
              </p>
            ))}
          {/* Title */}
          {title && (
            <h1
              className={
                image
                  ? "whitespace-nowrap text-[clamp(1.125rem,calc(0.75rem+1.2vw),1.75rem)] font-black"
                  : isLevel
                    ? "text-3xl font-black md:text-4xl"
                    : "text-4xl font-black mb-4"
              }
            >
              {title}
            </h1>
          )}
          {/* Subtitle */}
          {subtitle && (
            <p
              className={`mb-2 ${contentDescriptions.length > 0 || footer || date || time ? "mb-1" : "mb-0"} text-xl`}
            >
              {(Array.isArray(subtitle) ? subtitle : [subtitle]).map(
                (line, index) => (
                  <span key={`${line}-${index}`} className="block">
                    {line}
                  </span>
                ),
              )}
            </p>
          )}
          {/* Descriptions */}
          {contentDescriptions.map((item, index) => (
            <p key={`${item}-${index}`} className="text-base md:text-lg">
              {item}
            </p>
          ))}
          {footer && <p className="mt-5 text-sm font-semibold">{footer}</p>}
          {date && (
            <div className="mb-1 flex items-center gap-2">
              <CalendarDays size={19} className="text-gray-500" />
              <span className="text-sm">
                <em>{date}</em>
              </span>
            </div>
          )}
          {time && (
            <div className="flex items-center gap-2">
              <Clock size={19} className="text-gray-500" />
              <span className="text-sm">
                <em>{time}</em>
              </span>
            </div>
          )}
        </div>
      </div>
    </header>
  );

  return (
    <div className={isLevel ? "mb-4" : "mb-8"}>
      {isDashboard ? (
        header
      ) : (
        <div className="rounded-xl border border-gray-300 bg-white p-2!">
          {header}
        </div>
      )}
      {showNavigationTrail && title && (
        <NavigationTrail title={trailTitle ?? title} trail={trail} />
      )}
    </div>
  );
};
