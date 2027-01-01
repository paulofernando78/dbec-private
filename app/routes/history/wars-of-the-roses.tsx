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
import { warsOfTheRoses } from "@/data/content/culture/history/wars-of-the-roses";

export default function WarsOfTheRoses() {
  const navigate = useNavigate();
  const [showPortuguese, setShowPortuguese] = useState(true);

  return (
    <article className="space-y-6" lang="en">
      <PageHeader eyebrow="Culture • History" title={warsOfTheRoses.title} />

      <LanguageVariantControls
        showPortuguese={showPortuguese}
        onPortugueseChange={setShowPortuguese}
      />

      <HistoryParagraph
        text={warsOfTheRoses.introduction}
        showPortuguese={showPortuguese}
      />

      <Surface as="section" className="space-y-3">
        <HistoryHeading
          en="How it all began"
          pt="Como tudo começou"
          showPortuguese={showPortuguese}
        />
        <HistoryParagraph
          text={warsOfTheRoses.causes}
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
          events={warsOfTheRoses.timeline}
          showPortuguese={showPortuguese}
        />
      </Surface>

      <Surface as="section" className="space-y-3">
        <HistoryHeading
          en="The Tudor rose"
          pt="A rosa Tudor"
          showPortuguese={showPortuguese}
        />
        <HistoryParagraph
          text={warsOfTheRoses.result}
          showPortuguese={showPortuguese}
        />
      </Surface>

      <p className="text-sm">
        {showPortuguese ? "Fonte" : "Source"}:{" "}
        <a
          href={warsOfTheRoses.sourceUrl}
          className="underline underline-offset-4 focus-visible:outline-2"
          target="_blank"
          rel="noopener noreferrer"
        >
          The Royal Family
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
