import { useState } from "react";
import { useNavigate } from "react-router";
import { PageHeader } from "@/components/content/PageHeader";
import { SequenceNavigation } from "@/components/content/SequenceNavigation";
import {
  HistoryHeading,
  HistoryParagraph,
} from "@/components/content/HistoryArticleParts";
import { LanguageVariantControls } from "@/components/ui/LanguageVariantControls";
import { bluetoothHistory } from "@/data/content/culture/history/bluetooth";
import { Surface } from "@/components/ui/Surface";

export default function BluetoothHistory() {
  const navigate = useNavigate();
  const [showPortuguese, setShowPortuguese] = useState(true);

  return (
    <article className="space-y-6" lang="en">
      <PageHeader eyebrow="Culture • History" title={bluetoothHistory.title} />

      <LanguageVariantControls
        showPortuguese={showPortuguese}
        onPortugueseChange={setShowPortuguese}
      />

      <HistoryParagraph
        text={bluetoothHistory.introduction}
        showPortuguese={showPortuguese}
      />

      <Surface as="section" className="space-y-3">
        <HistoryHeading
          en="A tenth-century king"
          pt="Um rei do século X"
          showPortuguese={showPortuguese}
        />
        <HistoryParagraph
          text={bluetoothHistory.king}
          showPortuguese={showPortuguese}
        />
      </Surface>

      <Surface as="section" className="space-y-3">
        <HistoryHeading
          en="Why was the technology given this name?"
          pt="Por que deram esse nome à tecnologia?"
          showPortuguese={showPortuguese}
        />
        <HistoryParagraph
          text={bluetoothHistory.naming}
          showPortuguese={showPortuguese}
        />
      </Surface>

      <Surface as="section" className="space-y-3">
        <HistoryHeading
          en="What does the symbol mean?"
          pt="O que significa o símbolo?"
          showPortuguese={showPortuguese}
        />
        <div
          className="flex flex-wrap items-center gap-3 rounded-lg bg-(--white) p-4 text-3xl font-bold"
          aria-label="Hagall rune plus Bjarkan rune"
        >
          <span aria-label="Hagall">ᚼ</span>
          <span aria-hidden="true">+</span>
          <span aria-label="Bjarkan">ᛒ</span>
          <span aria-hidden="true">=</span>
          <span className="text-base">
            initials of Harald Bluetooth
            {showPortuguese && (
              <span
                lang="pt-BR"
                className="block text-sm font-normal text-slate-600"
              >
                iniciais de Harald Bluetooth
              </span>
            )}
          </span>
        </div>
        <HistoryParagraph
          text={bluetoothHistory.symbol}
          showPortuguese={showPortuguese}
        />
      </Surface>

      <p className="text-sm">
        {showPortuguese ? "Fonte" : "Source"}:{" "}
        <a
          href={bluetoothHistory.sourceUrl}
          className="underline underline-offset-4 focus-visible:outline-2"
          target="_blank"
          rel="noopener noreferrer"
        >
          Bluetooth SIG — Origin of the name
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
