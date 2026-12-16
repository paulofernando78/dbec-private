import { PageHeader } from "@/components/content/PageHeader";
import Emojis from "@/features/Emojis/Emojis";

export default function Welcome() {
  return (
    <>
      <PageHeader title="Welcome!" showNavigationTrail={false} />
      <div className="grid gap-4">
        <Emojis />
      </div>
    </>
  );
}
