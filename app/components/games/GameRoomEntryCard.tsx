import type { ReactNode } from "react";

import { Card } from "@/components/ui/Card";

export function GameRoomEntryCard({ children }: { children: ReactNode }) {
  return (
    <Card title="Online classroom game" className="mx-auto max-w-sm bg-(--surface) shadow-sm">
      {children}
    </Card>
  );
}
