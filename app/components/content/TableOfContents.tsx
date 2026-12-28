import { Fragment, type ElementType, type ReactNode } from "react";
import { useNavigate } from "react-router";
import { Surface } from "@/components/ui/Surface";
import { Button } from "@/components/ui/Button";
import { InlineRichContent } from "@/components/content/InlineRichContent";
import type { RichContent } from "@/helpers/content";
import { ArrowUpRight, BookOpenText, Link2 } from "lucide-react";

export type TableOfContentsItem = {
  title?: RichContent | string;
  description?: RichContent | string;
  /** Âncora na mesma página: salta para a secção. */
  href?: string;
  /** Rota interna (ou URL externa, que abre num separador novo). */
  to?: string;
  id?: string;
  label?: RichContent | string;
  /** Ícone só deste item; cai no `itemIcon` da lista quando ausente. */
  icon?: ElementType;
  meta?: ReactNode;
  iconClassName?: string;
  className?: string;
  /** Substitui o estilo por defeito do título (ex.: subsecção indentada). */
  titleClassName?: string;
  contentAfter?: ReactNode;
};

const isExternalUrl = (value?: string) =>
  Boolean(value && /^https?:\/\//i.test(value));

type TableOfContentsProps = {
  title?: ReactNode | string;
  subtitle?: ReactNode;
  items?: TableOfContentsItem[];
  headerIcon?: ElementType;
  itemIcon?: ElementType;
  headerIconClassName?: string;
  itemIconClassName?: string;
  className?: string;
};

export const TableOfContents = ({
  title = "Table of Contents",
  subtitle,
  items = [],
  headerIcon: HeaderIcon,
  itemIcon: DefaultItemIcon,
  headerIconClassName = "text-gray-400",
  itemIconClassName = "text-gray-400",
  className = "mb-4",
}: TableOfContentsProps) => {
  const navigate = useNavigate();
  const toValue = (value: RichContent | string): RichContent =>
    Array.isArray(value) ? value : [value];

  return (
    <Surface className={`${className} bg-(--surface) font-oswald text-lg p-4`}>
      <div className="flex gap-2">
        {HeaderIcon && (
          <HeaderIcon
            aria-hidden="true"
            className={`size-6 shrink-0 ${headerIconClassName}`}
          />
        )}
        <h2 className="mb-4 text-2xl font-bold">{title}</h2>
      </div>
      <nav className="rounded-xl bg-(--white) p-4">
        {subtitle && <div className="mb-2 font-bold">{subtitle}</div>}
        <ul>
          {items.map((item, index) => {
            const key = item.href || item.to || item.id || `item-${index}`;
            const ItemIcon = item.icon ?? DefaultItemIcon;

            return (
              <Fragment key={key}>
                {item.title && (
                  <span
                    className={`block ${item.titleClassName ?? "font-bold uppercase"}`}
                  >
                    <InlineRichContent value={toValue(item.title)} />
                  </span>
                )}

                {item.description && !item.to && (
                  <span className="mb-2 block whitespace-pre-line text-sm uppercase">
                    <InlineRichContent value={toValue(item.description)} />
                  </span>
                )}

                {item.href && (
                  <li
                    className={`flex items-center gap-2 py-1 ${item.className ?? ""}`}
                  >
                    <Button
                      href={`#${item.href}`}
                      ariaLabel={`Go to ${typeof item.label === "string" ? item.label : "section"}`}
                      icon={
                        ItemIcon ? (
                          <ItemIcon
                            aria-hidden="true"
                            className={item.iconClassName ?? itemIconClassName}
                          />
                        ) : (
                          <Link2
                            aria-hidden="true"
                            className={item.iconClassName ?? itemIconClassName}
                          />
                        )
                      }
                      className="focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--text-color)"
                    />
                    {item.label && (
                      <span className="text-(--text-color)">
                        <InlineRichContent value={toValue(item.label)} />
                      </span>
                    )}
                    {item.meta && (
                      <span className="ml-auto rounded-lg border border-gray-300 bg-white px-2 py-0.5 text-xs text-black dark:bg-(--white) dark:text-(--text-color)">
                        {item.meta}
                      </span>
                    )}
                  </li>
                )}

                {item.to && (
                  <li
                    className={`flex items-center gap-2 py-1 ${item.className ?? ""}`}
                  >
                    {isExternalUrl(item.to) ? (
                      <Button
                        href={item.to}
                        target="_blank"
                        rel="noreferrer"
                        ariaLabel={`Open ${typeof item.label === "string" ? item.label : "page"}`}
                        icon={
                          ItemIcon ? (
                            <ItemIcon
                              aria-hidden="true"
                              className={
                                item.iconClassName ?? itemIconClassName
                              }
                            />
                          ) : (
                            <ArrowUpRight
                              aria-hidden="true"
                              className={
                                item.iconClassName ?? itemIconClassName
                              }
                            />
                          )
                        }
                        className="focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--text-color)"
                      />
                    ) : (
                      <Button
                        ariaLabel={`Open ${typeof item.label === "string" ? item.label : "page"}`}
                        icon={
                          ItemIcon ? (
                            <ItemIcon
                              aria-hidden="true"
                              className={
                                item.iconClassName ?? itemIconClassName
                              }
                            />
                          ) : (
                            <BookOpenText
                              aria-hidden="true"
                              className={
                                item.iconClassName ?? itemIconClassName
                              }
                            />
                          )
                        }
                        className="focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--text-color)"
                        onClick={() => navigate(item.to!)}
                      />
                    )}
                    <div>
                      {item.label && (
                        <span className="block text-(--text-color)">
                          <InlineRichContent value={toValue(item.label)} />
                        </span>
                      )}
                      {item.description && (
                        <span className="block text-sm uppercase text-slate-500">
                          <InlineRichContent
                            value={toValue(item.description)}
                          />
                        </span>
                      )}
                    </div>
                  </li>
                )}

                {item.contentAfter}
              </Fragment>
            );
          })}
        </ul>
      </nav>
    </Surface>
  );
};
