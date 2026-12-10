import type { ReactNode } from "react";
import { Card } from "@/components/ui/Card";

interface GameRoomEntryCardProps {
  children: ReactNode;
  className?: string;
}

export function GameRoomEntryCard({ children, className }: GameRoomEntryCardProps) {
  return (
    <Card
      title="Online classroom game"
      className={`max-w-sm bg-(--surface) shadow-sm${className ? ` ${className}` : ""}`}
    >
      {children}
    </Card>
  );
}
