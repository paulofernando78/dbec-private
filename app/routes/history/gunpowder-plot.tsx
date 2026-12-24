import { useNavigate } from "react-router";
import { PageHeader } from "@/components/content/PageHeader";
import { SequenceNavigation } from "@/components/content/SequenceNavigation";
import { Surface } from "@/components/ui/Surface";
import { gunpowderPlot } from "@/data/content/culture/history/gunpowder-plot";

export default function GunpowderPlot() {
  const navigate = useNavigate();

  return (
    <article className="space-y-6" lang="pt-BR">
      <PageHeader eyebrow="Culture • History" title={gunpowderPlot.title} />

      <p className="leading-7">{gunpowderPlot.introduction}</p>

      <Surface as="section" className="space-y-3">
        <h2 className="text-xl font-bold">Contexto</h2>
        <p className="leading-7">{gunpowderPlot.context}</p>
      </Surface>

      <Surface as="section" className="space-y-3">
        <h2 className="text-xl font-bold">Linha do tempo</h2>
        <ol className="grid gap-3">
          {gunpowderPlot.timeline.map((event) => (
            <li key={event.year} className="leading-7">
              <strong>{event.year}.</strong> {event.text}
            </li>
          ))}
        </ol>
      </Surface>

      <Surface as="section" className="space-y-3">
        <h2 className="text-xl font-bold">Legado</h2>
        <p className="leading-7">{gunpowderPlot.outcome}</p>
      </Surface>

      <p className="text-sm">
        Fonte:{" "}
        <a
          href={gunpowderPlot.sourceUrl}
          className="underline underline-offset-4 focus-visible:outline-2"
          target="_blank"
          rel="noopener noreferrer"
        >
          {gunpowderPlot.sourceLabel}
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
