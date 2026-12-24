import { useNavigate } from "react-router";
import { PageHeader } from "@/components/content/PageHeader";
import { SequenceNavigation } from "@/components/content/SequenceNavigation";
import { Surface } from "@/components/ui/Surface";
import { hundredYearsWar } from "@/data/content/culture/history/hundred-years-war";

export default function HundredYearsWar() {
  const navigate = useNavigate();

  return (
    <article className="space-y-6" lang="pt-BR">
      <PageHeader eyebrow="Culture • History" title={hundredYearsWar.title} />

      <p className="leading-7">{hundredYearsWar.introduction}</p>

      <Surface as="section" className="space-y-3">
        <h2 className="text-xl font-bold">Contexto</h2>
        <p className="leading-7">{hundredYearsWar.context}</p>
      </Surface>

      <Surface as="section" className="space-y-3">
        <h2 className="text-xl font-bold">Linha do tempo</h2>
        <ol className="grid gap-3">
          {hundredYearsWar.timeline.map((event) => (
            <li key={event.year} className="leading-7">
              <strong>{event.year}.</strong> {event.text}
            </li>
          ))}
        </ol>
      </Surface>

      <Surface as="section" className="space-y-3">
        <h2 className="text-xl font-bold">Consequências</h2>
        <p className="leading-7">{hundredYearsWar.outcome}</p>
      </Surface>

      <p className="text-sm">
        Fonte:{" "}
        <a
          href={hundredYearsWar.sourceUrl}
          className="underline underline-offset-4 focus-visible:outline-2"
          target="_blank"
          rel="noopener noreferrer"
        >
          {hundredYearsWar.sourceLabel}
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
