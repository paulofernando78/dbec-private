import { useEffect, useRef, useState } from "react";

import type { ScrabbleRoomView } from "./types";

/**
 * Relógio do turno compartilhado pelo HUD (barra no desktop) e pelo contador
 * numérico do rack (mobile). Usa o horário do servidor (`room.now`) para a
 * contagem ser igual em todos os navegadores, mesmo com relógios locais
 * adiantados ou atrasados.
 */
export function useTurnTimer(room: ScrabbleRoomView) {
  const turnEndsAt = room.game?.turnEndsAt ?? null;
  const isTimedTurn = turnEndsAt !== null && room.game?.status === "playing";
  const [clock, setClock] = useState(() => Date.now());
  const serverOffsetRef = useRef(0);

  useEffect(() => {
    if (typeof room.now === "number") {
      serverOffsetRef.current = room.now - Date.now();
    }
  }, [room.now]);

  useEffect(() => {
    if (!isTimedTurn) return;
    setClock(Date.now());
    const interval = window.setInterval(() => setClock(Date.now()), 250);
    return () => window.clearInterval(interval);
  }, [isTimedTurn]);

  const remainingMs =
    turnEndsAt !== null
      ? Math.max(0, turnEndsAt - (clock + serverOffsetRef.current))
      : 0;
  const secondsLeft = Math.ceil(remainingMs / 1000);
  const turnProgress = room.turnSeconds
    ? Math.max(
        0,
        Math.min(100, (remainingMs / (room.turnSeconds * 1000)) * 100),
      )
    : 0;

  return { isTimedTurn, secondsLeft, turnProgress };
}
