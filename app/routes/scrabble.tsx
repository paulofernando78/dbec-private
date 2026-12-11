import { ScrabblePage } from "@/features/Scrabble/ScrabblePage";
import { useSession } from "@/hooks/useSession";

export default function ScrabbleRoute() {
  const session = useSession();

  return <ScrabblePage session={session} />;
}
