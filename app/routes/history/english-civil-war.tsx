import { useState } from "react";
import { useNavigate } from "react-router";
import { PageHeader } from "@/components/content/PageHeader";
import { SequenceNavigation } from "@/components/content/SequenceNavigation";
import {
  HistoryHeading,
  HistoryParagraph,
  HistoryTimeline,
} from "@/components/content/HistoryArticleParts";
import { LanguageVariantControls } from "@/components/ui/LanguageVariantControls";
import { Surface } from "@/components/ui/Surface";
import { englishCivilWar } from "@/data/content/culture/history/english-civil-war";

export default function EnglishCivilWar() {
  const navigate = useNavigate();
  const [showPortuguese, setShowPortuguese] = useState(true);

  return (
    <article className="space-y-6" lang="en">
      <PageHeader eyebrow="Culture • History" title={englishCivilWar.title} />

      <LanguageVariantControls
        showPortuguese={showPortuguese}
        onPortugueseChange={setShowPortuguese}
      />

      <HistoryParagraph
        text={englishCivilWar.introduction}
        showPortuguese={showPortuguese}
      />

      <Surface as="section" className="space-y-3">
        <HistoryHeading
          en="Context"
          pt="Contexto"
          showPortuguese={showPortuguese}
        />
        <HistoryParagraph
          text={englishCivilWar.context}
          showPortuguese={showPortuguese}
        />
      </Surface>

      <Surface as="section" className="space-y-3">
        <HistoryHeading
          en="Timeline"
          pt="Linha do tempo"
          showPortuguese={showPortuguese}
        />
        <HistoryTimeline
          events={englishCivilWar.timeline}
          showPortuguese={showPortuguese}
        />
      </Surface>

      <Surface as="section" className="space-y-3">
        <HistoryHeading
          en="Consequences"
          pt="Consequências"
          showPortuguese={showPortuguese}
        />
        <HistoryParagraph
          text={englishCivilWar.outcome}
          showPortuguese={showPortuguese}
        />
      </Surface>

      <p className="text-sm">
        {showPortuguese ? "Fonte" : "Source"}:{" "}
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
