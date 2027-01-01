import { useState } from "react";
import { BookOpenText } from "lucide-react";
import { Link, useNavigate } from "react-router";
import { ActionTextRow } from "@/components/content/ActionTextRow";
import { PageHeader } from "@/components/content/PageHeader";
import { SequenceNavigation } from "@/components/content/SequenceNavigation";
import { LanguageVariantControls } from "@/components/ui/LanguageVariantControls";
import { Surface } from "@/components/ui/Surface";
import {
  greekPhilosophers,
  romanPhilosophers,
} from "@/data/content/culture/history/philosophers";
import type { Philosopher } from "@/data/content/culture/history/philosophers/types";

const icon = (
  <span
    aria-hidden="true"
    className="grid size-10 shrink-0 place-items-center rounded-xl border border-(--button-border) bg-linear-to-b from-(--button-outer-start) to-(--button-outer-end) p-1 shadow-sm"
  >
    <span className="grid size-full place-items-center rounded-lg bg-linear-to-b from-(--button-inner-start) to-(--button-inner-end)">
      <BookOpenText className="size-4.5 text-(--button-icon)" />
    </span>
  </span>
);

function PhilosopherList({
  entries,
  showPortuguese,
}: {
  entries: readonly Philosopher[];
  showPortuguese: boolean;
}) {
  return (
    <ul role="list" className="grid gap-2">
      {entries.map((entry) => (
        <li key={entry.href}>
          <Link
            to={entry.href}
            className="block rounded-xl font-semibold focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            <ActionTextRow as="div" action={icon}>
              <span className="block">
                {entry.name}{" "}
                <span className="font-normal text-slate-500">({entry.years})</span>
              </span>
              <span lang="en" className="block font-normal text-slate-600">
                {entry.description.en}
              </span>
              {showPortuguese && (
                <span
                  lang="pt-BR"
                  className="block font-normal text-slate-500"
                >
                  {entry.description.pt}
                </span>
              )}
            </ActionTextRow>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function Philosophers() {
  const navigate = useNavigate();
  const [showPortuguese, setShowPortuguese] = useState(true);

  return (
    <article className="space-y-6" lang="en">
      <PageHeader eyebrow="Content • Culture • History" title="Philosophers" />

      <LanguageVariantControls
        showPortuguese={showPortuguese}
        onPortugueseChange={setShowPortuguese}
      />

      <div className="space-y-2">
        <p className="leading-7">
          Greek and Roman philosophers who helped to shape the way we think about life, death,
          politics and happiness. Each page summarises what the person said, in English and in
          Portuguese, with the work the quote comes from and sources to consult.
        </p>
        {showPortuguese && (
          <p lang="pt-BR" className="leading-7 text-slate-600">
            Filósofos gregos e romanos que ajudaram a formar a maneira como pensamos sobre a vida, a
            morte, a política e a felicidade. Cada página traz um resumo do que a pessoa disse, em
            inglês e em português, com a obra de onde a frase foi tirada e fontes para consultar.
          </p>
        )}
      </div>

      <Surface as="section" className="space-y-3">
        <h2 className="text-xl font-bold">
          Greek philosophers
          {showPortuguese && (
            <span lang="pt-BR" className="block text-base font-normal text-slate-600">
              Filósofos gregos
            </span>
          )}
        </h2>
        <PhilosopherList entries={greekPhilosophers} showPortuguese={showPortuguese} />
      </Surface>

      <Surface as="section" className="space-y-3">
        <h2 className="text-xl font-bold">
          Roman philosophers
          {showPortuguese && (
            <span lang="pt-BR" className="block text-base font-normal text-slate-600">
              Filósofos romanos
            </span>
          )}
        </h2>
        <PhilosopherList entries={romanPhilosophers} showPortuguese={showPortuguese} />
      </Surface>

      <SequenceNavigation
        previousLabel="History"
        onPrevious={() => navigate("/culture/history")}
        ariaLabel="History"
      />
    </article>
  );
}
