import { PageHeader } from "@/components/content/PageHeader";
import { ScramblePage } from "@/features/Scramble/ScramblePage";
import { useSession } from "@/hooks/useSession";

export default function ScrambleRoute() {
  const session = useSession();

  return (
    <div className="mx-auto w-full max-w-7xl p-4 sm:p-6">
      <PageHeader
        eyebrow="Games"
        title="Scramble"
        description="A competitive word game for the classroom. Create a room, choose the bots and invite your students."
      />
      <div className="mt-4">
        <ScramblePage session={session} />
      </div>
    </div>
  );
}
