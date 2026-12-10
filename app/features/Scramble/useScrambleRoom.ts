import { useCallback, useEffect, useRef, useState } from "react";

import { notifySessionActivity } from "@/hooks/useSession";

import type {
  ScrambleConnection,
  ScrambleRoomView,
  ScrambleSession,
} from "./types";

export function useScrambleRoom(
  session: ScrambleSession | null | undefined,
) {
  const socketRef = useRef<WebSocket | null>(null);
  const autoConnectRef = useRef(false);
  // Uma tela pode ser fechada enquanto o POST de criação está no ar. Sem estas
  // guardas, a resposta atrasada abria um WebSocket já sem montagem (sala
  // fantasma) e trocava a URL do dashboard para /games/scramble?room=…
  const activeRef = useRef(true);
  const creatingRef = useRef(false);
  const createTokenRef = useRef(0);
  const [isCreating, setIsCreating] = useState(false);
  const [roomCode, setRoomCode] = useState("");
  const [room, setRoom] = useState<ScrambleRoomView | null>(null);
  const [connection, setConnection] =
    useState<ScrambleConnection>("idle");
  const [error, setError] = useState("");
  const [isRoomClosed, setIsRoomClosed] = useState(false);
  const [closedBy, setClosedBy] = useState("");
  const [wasRemoved, setWasRemoved] = useState(false);

  const myId = session
    ? session.role === "teacher"
      ? `teacher:${session.username}`
      : `student:${session.studentId}`
    : "";

  useEffect(() => {
    return () => {
      activeRef.current = false;
      // Invalida qualquer criação em andamento antes de fechar o socket.
      createTokenRef.current += 1;
      const socket = socketRef.current;
      socketRef.current = null;
      socket?.close();
    };
  }, []);

  useEffect(() => {
    if (connection !== "connected") return;

    const heartbeat = window.setInterval(() => {
      if (document.visibilityState === "visible") notifySessionActivity();
    }, 180_000);

    return () => window.clearInterval(heartbeat);
  }, [connection]);

  const connect = useCallback(
    (code: string) => {
      if (!activeRef.current) return;
      // Entrar em outra sala cancela uma criação pendente, para a resposta
      // atrasada não substituir a sala escolhida agora.
      createTokenRef.current += 1;
      const normalizedCode = code.trim().toUpperCase();

      if (!/^\d{5}$/.test(normalizedCode)) {
        setError("Enter a valid five-digit room code.");
        return;
      }
      if (!myId) {
        setError("Sign in to play Scramble.");
        return;
      }

      // Toda conexão resolve a sala da URL; sem esta marca, a renovação da
      // sessão abria uma segunda conexão e o servidor entendia que o host
      // havia saído (fechando a sala ou jogando turnos por ele).
      autoConnectRef.current = true;

      socketRef.current?.close();
      setError("");
      setRoom(null);
      setIsRoomClosed(false);
      setClosedBy("");
      setWasRemoved(false);
      setRoomCode(normalizedCode);
      setConnection("connecting");

      if (typeof window !== "undefined") {
        history.replaceState(
          null,
          "",
          `/games/scramble?room=${normalizedCode}`,
        );
      }

      const protocol =
        location.protocol === "https:" ? "wss:" : "ws:";
      const socket = new WebSocket(
        `${protocol}//${location.host}/api/scramble-live?room=${normalizedCode}`,
      );
      socketRef.current = socket;

      socket.addEventListener("open", () => setConnection("connected"));
      socket.addEventListener("message", (event) => {
        notifySessionActivity();
        const message = JSON.parse(event.data);

        if (message.type === "room:state") {
          setRoom(message as ScrambleRoomView);
          setError("");
        }
        if (message.type === "error") {
          setError(message.error ?? "Invalid action.");
        }
        if (message.type === "room:closed") {
          setClosedBy(
            typeof message.hostName === "string" ? message.hostName : "",
          );
          setIsRoomClosed(true);
          setRoom(null);
          setConnection("idle");
        }
        if (message.type === "player:removed") {
          setWasRemoved(true);
          setRoom(null);
          setConnection("idle");
        }
      });
      socket.addEventListener("close", (event) => {
        if (socketRef.current !== socket) return;
        setConnection("idle");
        setRoom(null);
        setRoomCode("");
        if (typeof window !== "undefined") {
          history.replaceState(null, "", "/games/scramble");
        }
        if (!event.wasClean) {
          setError(
            "Unable to join the room. Check the code and try again.",
          );
        }
      });
      socket.addEventListener("error", () => socket.close());
    },
    [myId],
  );

  // A identidade do objeto de sessão muda a cada renovação (a cada ~45s e ao
  // voltar para a aba). Só o fato de haver sessão deve disparar o autoconnect.
  const hasSession = Boolean(session);

  useEffect(() => {
    if (autoConnectRef.current || !hasSession) return;
    if (typeof window === "undefined") return;

    const code = new URLSearchParams(window.location.search).get("room");
    if (code && /^\d{5}$/.test(code)) {
      autoConnectRef.current = true;
      connect(code);
    }
  }, [connect, hasSession]);

  const createRoom = useCallback(async () => {
    if (!myId) {
      setError("Sign in to play Scramble.");
      return;
    }
    if (!activeRef.current || creatingRef.current) return;

    const token = createTokenRef.current + 1;
    createTokenRef.current = token;
    creatingRef.current = true;
    setIsCreating(true);
    setError("");

    try {
      const response = await fetch("/api/scramble", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ botCount: 0, botLevel: "medium" }),
      });
      const result = await response.json();
      if (!response.ok) {
        throw new Error(
          result.error ?? "The room could not be created.",
        );
      }
      if (!activeRef.current || createTokenRef.current !== token) return;
      connect(result.code);
    } catch (cause) {
      if (!activeRef.current || createTokenRef.current !== token) return;
      setError(
        cause instanceof Error
          ? cause.message
          : "The room could not be created.",
      );
    } finally {
      creatingRef.current = false;
      if (activeRef.current) setIsCreating(false);
    }
  }, [connect, myId]);

  const send = useCallback((message: object) => {
    if (socketRef.current?.readyState === WebSocket.OPEN) {
      socketRef.current.send(JSON.stringify(message));
    }
  }, []);

  const leave = useCallback(() => {
    // Abandonar a sala também cancela uma criação pendente.
    createTokenRef.current += 1;
    creatingRef.current = false;
    setIsCreating(false);
    const socket = socketRef.current;
    socketRef.current = null;
    socket?.close(1000, "Left room");
    setRoom(null);
    setRoomCode("");
    setConnection("idle");
    setError("");
    setIsRoomClosed(false);
    setClosedBy("");
    setWasRemoved(false);
    if (typeof window !== "undefined") {
      history.replaceState(null, "", "/games/scramble");
    }
  }, []);

  return {
    myId,
    room,
    roomCode,
    connection,
    error,
    isRoomClosed,
    closedBy,
    wasRemoved,
    isCreating,
    connect,
    createRoom,
    send,
    leave,
  };
}
