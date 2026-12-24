import { useNavigate } from "react-router";
import { PageHeader } from "@/components/content/PageHeader";
import { SequenceNavigation } from "@/components/content/SequenceNavigation";
import { warsOfTheRoses } from "@/data/content/culture/history/wars-of-the-roses";
import { Surface } from "@/components/ui/Surface";

export default function WarsOfTheRoses() {
  const navigate = useNavigate();

  return (
    <article className="space-y-6" lang="pt-BR">
      <PageHeader eyebrow="Culture • History" title={warsOfTheRoses.title} />

      <p className="leading-7">{warsOfTheRoses.introduction}</p>

      <Surface as="section" className="space-y-3">
        <h2 className="text-xl font-bold">Como tudo começou</h2>
        <p className="leading-7">{warsOfTheRoses.causes}</p>
      </Surface>

      <Surface as="section" className="space-y-3">
        <h2 className="text-xl font-bold">Linha do tempo</h2>
        <ol className="grid gap-3">
          {warsOfTheRoses.timeline.map((event) => (
            <li key={event.year} className="leading-7">
              <strong>{event.year}.</strong> {event.text}
            </li>
          ))}
        </ol>
      </Surface>

      <Surface as="section" className="space-y-3">
        <h2 className="text-xl font-bold">A rosa Tudor</h2>
        <p className="leading-7">{warsOfTheRoses.result}</p>
      </Surface>

      <p className="text-sm">
        Fonte: <a href={warsOfTheRoses.sourceUrl} className="underline underline-offset-4 focus-visible:outline-2" target="_blank" rel="noopener noreferrer">The Royal Family</a>.
      </p>

      <SequenceNavigation
        previousLabel="History"
        onPrevious={() => navigate("/culture/history")}
        ariaLabel="History"
      />
    </article>
  );
}
