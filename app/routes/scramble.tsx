import { ScramblePage } from "@/features/Scramble/ScramblePage";
import { useSession } from "@/hooks/useSession";

export default function ScrambleRoute() {
  const session = useSession();

  return <ScramblePage session={session} />;
}
