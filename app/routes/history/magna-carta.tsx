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
import { magnaCarta } from "@/data/content/culture/history/magna-carta";

export default function MagnaCarta() {
  const navigate = useNavigate();
  const [showPortuguese, setShowPortuguese] = useState(true);

  return (
    <article className="space-y-6" lang="en">
      <PageHeader eyebrow="Culture • History" title={magnaCarta.title} />

      <LanguageVariantControls
        showPortuguese={showPortuguese}
        onPortugueseChange={setShowPortuguese}
      />

      <HistoryParagraph
        text={magnaCarta.introduction}
        showPortuguese={showPortuguese}
      />

      <Surface as="section" className="space-y-3">
        <HistoryHeading
          en="Context"
          pt="Contexto"
          showPortuguese={showPortuguese}
        />
        <HistoryParagraph
          text={magnaCarta.context}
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
          events={magnaCarta.timeline}
          showPortuguese={showPortuguese}
        />
      </Surface>

      <Surface as="section" className="space-y-3">
        <HistoryHeading
          en="Legacy"
          pt="Legado"
          showPortuguese={showPortuguese}
        />
        <HistoryParagraph
          text={magnaCarta.outcome}
          showPortuguese={showPortuguese}
        />
      </Surface>

      <p className="text-sm">
        {showPortuguese ? "Fonte" : "Source"}:{" "}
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
