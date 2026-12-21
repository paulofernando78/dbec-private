import { useNavigate } from "react-router";
import { PageHeader } from "@/components/content/PageHeader";
import { SequenceNavigation } from "@/components/content/SequenceNavigation";
import { bluetoothHistory } from "@/data/content/culture/history/bluetooth";
import { Surface } from "@/components/ui/Surface";

export default function BluetoothHistory() {
  const navigate = useNavigate();

  return (
    <article className="space-y-6" lang="pt-BR">
      <PageHeader eyebrow="Culture • History" title={bluetoothHistory.title} />

      <p className="leading-7">{bluetoothHistory.introduction}</p>

      <Surface as="section" className="space-y-3">
        <h2 className="text-xl font-bold">Um rei do século X</h2>
        <p className="leading-7">{bluetoothHistory.king}</p>
      </Surface>

      <Surface as="section" className="space-y-3">
        <h2 className="text-xl font-bold">Por que deram esse nome à tecnologia?</h2>
        <p className="leading-7">{bluetoothHistory.naming}</p>
      </Surface>

      <Surface as="section" className="space-y-3">
        <h2 className="text-xl font-bold">O que significa o símbolo?</h2>
        <div className="flex flex-wrap items-center gap-3 rounded-lg bg-(--white) p-4 text-3xl font-bold" aria-label="Runa Hagall mais runa Bjarkan">
          <span aria-label="Hagall">ᚼ</span>
          <span aria-hidden="true">+</span>
          <span aria-label="Bjarkan">ᛒ</span>
          <span aria-hidden="true">=</span>
          <span className="text-base">iniciais de Harald Bluetooth</span>
        </div>
        <p className="leading-7">{bluetoothHistory.symbol}</p>
      </Surface>

      <p className="text-sm">
        Fonte: <a href={bluetoothHistory.sourceUrl} className="underline underline-offset-4 focus-visible:outline-2" target="_blank" rel="noopener noreferrer">Bluetooth SIG — Origin of the name</a>.
      </p>

      <SequenceNavigation
        previousLabel="History"
        onPrevious={() => navigate("/culture/history")}
        ariaLabel="History"
      />
    </article>
  );
}
