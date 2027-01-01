import { useState } from "react";
import { PageHeader } from "@/components/content/PageHeader";
import { BookOpenText } from "lucide-react";
import { Link } from "react-router";
import { ukGreatBritainAndIreland } from "@/data/content/culture/history/uk-great-britain-and-ireland";
import { bluetoothHistory } from "@/data/content/culture/history/bluetooth";
import { warsOfTheRoses } from "@/data/content/culture/history/wars-of-the-roses";
import { normanConquest } from "@/data/content/culture/history/norman-conquest";
import { magnaCarta } from "@/data/content/culture/history/magna-carta";
import { hundredYearsWar } from "@/data/content/culture/history/hundred-years-war";
import { gunpowderPlot } from "@/data/content/culture/history/gunpowder-plot";
import { englishCivilWar } from "@/data/content/culture/history/english-civil-war";
import { philosophersIndex } from "@/data/content/culture/history/philosophers";
import { Surface } from "@/components/ui/Surface";
import { ActionTextRow } from "@/components/content/ActionTextRow";
import { LanguageVariantControls } from "@/components/ui/LanguageVariantControls";

export default function History() {
  const [showPortuguese, setShowPortuguese] = useState(true);

  return (
    <article className="space-y-4" lang="en">
      <PageHeader eyebrow="Content • Culture" title="History" />

      <LanguageVariantControls
        showPortuguese={showPortuguese}
        onPortugueseChange={setShowPortuguese}
      />

      <Surface>
        <ul role="list" className="grid gap-2">
          {[
            philosophersIndex,
            ukGreatBritainAndIreland,
            bluetoothHistory,
            warsOfTheRoses,
            normanConquest,
            magnaCarta,
            hundredYearsWar,
            gunpowderPlot,
            englishCivilWar,
          ].map((entry) => (
            <li key={entry.href}>
              <Link
                to={entry.href}
                className="block rounded-xl font-semibold focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                <ActionTextRow
                  as="div"
                  action={
                    <span
                      aria-hidden="true"
                      className="grid size-10 shrink-0 place-items-center rounded-xl border border-(--button-border) bg-linear-to-b from-(--button-outer-start) to-(--button-outer-end) p-1 shadow-sm"
                    >
                      <span className="grid size-full place-items-center rounded-lg bg-linear-to-b from-(--button-inner-start) to-(--button-inner-end)">
                        <BookOpenText className="size-4.5 text-(--button-icon)" />
                      </span>
                    </span>
                  }
                >
                  <span className="block">{entry.title}</span>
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
      </Surface>
    </article>
  );
}
