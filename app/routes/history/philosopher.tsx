import { Fragment, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { PageHeader } from "@/components/content/PageHeader";
import { SequenceNavigation } from "@/components/content/SequenceNavigation";
import { LanguageVariantControls } from "@/components/ui/LanguageVariantControls";
import { Surface } from "@/components/ui/Surface";
import { findPhilosopher } from "@/data/content/culture/history/philosophers";

function SectionHeading({
  en,
  pt,
  showPortuguese,
}: {
  en: string;
  pt: string;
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

export default function Philosopher() {
  const navigate = useNavigate();
  const { slug } = useParams();
  const philosopher = findPhilosopher(slug);
  const [showPortuguese, setShowPortuguese] = useState(true);

  if (!philosopher) {
    return (
      <Surface inset title="Philosopher not found">
        <Link className="font-bold underline" to="/culture/history/philosophers">
          Back to philosophers
        </Link>
      </Surface>
    );
  }

  return (
    <article className="space-y-6" lang="en">
      <PageHeader
        eyebrow="Culture • History • Philosophers"
        title={philosopher.name}
        subtitle={`${philosopher.era === "Greek" ? "Greek" : "Roman"} philosopher · ${philosopher.years}`}
      />

      <LanguageVariantControls
        showPortuguese={showPortuguese}
        onPortugueseChange={setShowPortuguese}
      />

      <div className="space-y-2">
        <p className="leading-7">{philosopher.introduction.en}</p>
        {showPortuguese && (
          <p lang="pt-BR" className="leading-7 text-slate-600">
            {philosopher.introduction.pt}
          </p>
        )}
      </div>

      <Surface as="section" className="space-y-3">
        <SectionHeading en="What he said" pt="O que disse" showPortuguese={showPortuguese} />
        <div className="grid gap-4">
          {philosopher.quotes.map((quote) => (
            <blockquote
              key={quote.text}
              className="space-y-2 border-l-4 border-slate-300 pl-4"
            >
              <p lang="en" className="text-lg leading-7 font-semibold">
                “{quote.text}”
              </p>
              {showPortuguese && (
                <p lang="pt-BR" className="leading-7 text-slate-600">
                  “{quote.translation}”
                </p>
              )}
              <footer className="text-sm text-slate-500">{quote.source}</footer>
            </blockquote>
          ))}
        </div>
      </Surface>

      <Surface as="section" className="space-y-3">
        <SectionHeading en="Who he was" pt="Quem foi" showPortuguese={showPortuguese} />
        <div className="space-y-2">
          <p className="leading-7">{philosopher.life.en}</p>
          {showPortuguese && (
            <p lang="pt-BR" className="leading-7 text-slate-600">
              {philosopher.life.pt}
            </p>
          )}
        </div>
      </Surface>

      <Surface as="section" className="space-y-3">
        <SectionHeading en="Main ideas" pt="Ideias principais" showPortuguese={showPortuguese} />
        <ul className="grid gap-3">
          {philosopher.ideas.map((idea) => (
            <li key={idea.title.en} className="leading-7">
              <p>
                <strong>{idea.title.en}.</strong> {idea.text.en}
              </p>
              {showPortuguese && (
                <p lang="pt-BR" className="text-slate-600">
                  <strong>{idea.title.pt}.</strong> {idea.text.pt}
                </p>
              )}
            </li>
          ))}
        </ul>
      </Surface>

      <p className="text-sm">
        {showPortuguese ? "Fontes" : "Sources"}:{" "}
        {philosopher.sources.map((source, index) => (
          <Fragment key={source.url}>
            {index > 0 && "; "}
            <a
              href={source.url}
              className="underline underline-offset-4 focus-visible:outline-2"
              target="_blank"
              rel="noopener noreferrer"
            >
              {source.label}
            </a>
          </Fragment>
        ))}
        .
      </p>

      <SequenceNavigation
        previousLabel="Philosophers"
        onPrevious={() => navigate("/culture/history/philosophers")}
        ariaLabel="Philosophers"
      />
    </article>
  );
}
