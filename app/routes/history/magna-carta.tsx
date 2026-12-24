import { useNavigate } from "react-router";
import { PageHeader } from "@/components/content/PageHeader";
import { SequenceNavigation } from "@/components/content/SequenceNavigation";
import { Surface } from "@/components/ui/Surface";
import { magnaCarta } from "@/data/content/culture/history/magna-carta";

export default function MagnaCarta() {
  const navigate = useNavigate();

  return (
    <article className="space-y-6" lang="pt-BR">
      <PageHeader eyebrow="Culture • History" title={magnaCarta.title} />

      <p className="leading-7">{magnaCarta.introduction}</p>

      <Surface as="section" className="space-y-3">
        <h2 className="text-xl font-bold">Contexto</h2>
        <p className="leading-7">{magnaCarta.context}</p>
      </Surface>

      <Surface as="section" className="space-y-3">
        <h2 className="text-xl font-bold">Linha do tempo</h2>
        <ol className="grid gap-3">
          {magnaCarta.timeline.map((event) => (
            <li key={event.year} className="leading-7">
              <strong>{event.year}.</strong> {event.text}
            </li>
          ))}
        </ol>
      </Surface>

      <Surface as="section" className="space-y-3">
        <h2 className="text-xl font-bold">Legado</h2>
        <p className="leading-7">{magnaCarta.outcome}</p>
      </Surface>

      <p className="text-sm">
        Fonte:{" "}
        <a
          href={magnaCarta.sourceUrl}
          className="underline underline-offset-4 focus-visible:outline-2"
          target="_blank"
          rel="noopener noreferrer"
        >
          {magnaCarta.sourceLabel}
        </a>
        .
      </p>

      <SequenceNavigation
        previousLabel="History"
        onPrevious={() => navigate("/culture/history")}
        ariaLabel="History"
      />
    </article>
  );
}
