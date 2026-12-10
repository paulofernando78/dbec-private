import { BookOpenText, Check } from "lucide-react";
import { Link } from "react-router";

import { ActionTextRow } from "./ActionTextRow";

export type CollectionLinkItem = {
  href: string;
  title: string;
  description?: string;
  completed?: boolean;
};

export function CollectionLinkList({
  items,
}: {
  items: readonly CollectionLinkItem[];
}) {
  return (
    <ul role="list" className="grid gap-2">
      {items.map((item) => (
        <li key={item.href}>
          <Link
            className="group block rounded-xl font-semibold hover:bg-(--surface) focus-visible:outline-2 focus-visible:outline-offset-2"
            to={item.href}
          >
            <ActionTextRow
              as="div"
              action={
                <span
                  aria-hidden="true"
                  className="grid size-10 shrink-0 place-items-center rounded-xl border border-(--button-border) bg-linear-to-b from-(--button-outer-start) to-(--button-outer-end) p-1 shadow-sm"
                >
                  <span className="grid size-full place-items-center rounded-lg bg-linear-to-b from-(--button-inner-start) to-(--button-inner-end)">
                    {item.completed ? (
                      <Check className="size-4.5 text-(--button-icon)" />
                    ) : (
                      <BookOpenText className="size-4.5 text-(--button-icon)" />
                    )}
                  </span>
                </span>
              }
            >
              <span>{item.title}</span>
              {item.description && (
                <span className="block text-sm font-normal text-slate-500">
                  {item.description}
                </span>
              )}
              {item.completed && <span className="sr-only"> — Completed</span>}
            </ActionTextRow>
          </Link>
        </li>
      ))}
    </ul>
  );
}
