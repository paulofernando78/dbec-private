import type { ReactNode } from "react";

import { Surface } from "@/components/ui/Surface";

import { formatSectionLabel } from "@/utils/formatSectionLabel";

type SectionProps = {
  id: string;
  label?: string;
  className?: string;
  tocTitle?: string;
  iconClassName?: string;
  titleClassName?: string;
  tocItemClassName?: string;
  tocContentAfter?: ReactNode;
  showInTableOfContents?: boolean;
  heading?: 1 | 2 | 3 | 4 | 5 | 6;
  showHeader?: boolean;
  inset?: boolean;
  children: ReactNode;
};

export const Section = ({
  id,
  label,
  className = "",
  heading = 2,
  titleClassName,
  showHeader = true,
  inset = true,
  children,
}: SectionProps) => {
  // If no label is passed, build one from the id
  const resolvedLabel = label ?? formatSectionLabel(id);

  return (
    <section id={id} className={`scroll-mt-2 ${className}`}>
      {showHeader ? (
        <Surface title={resolvedLabel} titleAs={`h${heading}`} titleClassName={titleClassName} className="mb-4" inset={inset}>
          {children}
        </Surface>
      ) : (
        <div>{children}</div>
      )}
    </section>
  );
};

Section.displayName = "Section";
