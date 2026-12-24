import { useNavigate } from "react-router";
import { PageHeader } from "@/components/content/PageHeader";
import { SequenceNavigation } from "@/components/content/SequenceNavigation";
import { Surface } from "@/components/ui/Surface";
import { englishCivilWar } from "@/data/content/culture/history/english-civil-war";

export default function EnglishCivilWar() {
  const navigate = useNavigate();

  return (
    <article className="space-y-6" lang="pt-BR">
      <PageHeader eyebrow="Culture • History" title={englishCivilWar.title} />

      <p className="leading-7">{englishCivilWar.introduction}</p>

      <Surface as="section" className="space-y-3">
        <h2 className="text-xl font-bold">Contexto</h2>
        <p className="leading-7">{englishCivilWar.context}</p>
      </Surface>

      <Surface as="section" className="space-y-3">
        <h2 className="text-xl font-bold">Linha do tempo</h2>
        <ol className="grid gap-3">
          {englishCivilWar.timeline.map((event) => (
            <li key={event.year} className="leading-7">
              <strong>{event.year}.</strong> {event.text}
            </li>
          ))}
        </ol>
      </Surface>

      <Surface as="section" className="space-y-3">
        <h2 className="text-xl font-bold">Consequências</h2>
        <p className="leading-7">{englishCivilWar.outcome}</p>
      </Surface>

      <p className="text-sm">
        Fonte:{" "}
        <a
          href={englishCivilWar.sourceUrl}
          className="underline underline-offset-4 focus-visible:outline-2"
          target="_blank"
          rel="noopener noreferrer"
        >
          {englishCivilWar.sourceLabel}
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
