import type { ReactNode } from "react";
import type {
  HistoryText,
  HistoryTimelineEvent,
} from "@/data/content/culture/history/types";

export function HistoryHeading({
  en,
  pt,
  showPortuguese,
}: {
  en: ReactNode;
  pt: ReactNode;
  showPortuguese: boolean;
}) {
  return (
    <h2 className="text-xl font-bold">
      {en}
      {showPortuguese && (
        <span lang="pt-BR" className="block text-base font-normal text-slate-600">
          {pt}
        </span>
      )}
    </h2>
  );
}

export function HistoryParagraph({
  text,
  showPortuguese,
}: {
  text: HistoryText;
  showPortuguese: boolean;
}) {
  return (
    <div className="space-y-2">
      <p lang="en" className="leading-7">
        {text.en}
      </p>
      {showPortuguese && (
        <p lang="pt-BR" className="leading-7 text-slate-600">
          {text.pt}
        </p>
      )}
    </div>
  );
}

export function HistoryTimeline({
  events,
  showPortuguese,
}: {
  events: readonly HistoryTimelineEvent[];
  showPortuguese: boolean;
}) {
  return (
    <ol className="grid gap-3">
      {events.map((event) => (
        <li key={event.year.en} className="leading-7">
          <p lang="en">
            <strong>{event.year.en}.</strong> {event.text.en}
          </p>
          {showPortuguese && (
            <p lang="pt-BR" className="text-slate-600">
              <strong>{event.year.pt}.</strong> {event.text.pt}
            </p>
          )}
        </li>
      ))}
    </ol>
  );
}
