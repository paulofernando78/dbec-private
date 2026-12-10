import { useCallback, useEffect, useRef, useState } from "react";

import { notifySessionActivity } from "@/hooks/useSession";

import type {
  ScrambleConnection,
  ScrambleRoomView,
  ScrambleSession,
} from "./types";

// O servidor guarda a cadeira do humano e espera 30s antes de jogar por ele
// quando o WebSocket cai. O cliente precisa usar essa janela: sem reconectar,
// qualquer perda de rede (trocar de app no celular, dormir o notebook, oscilar
// o Wi-Fi) fechava a partida na tela e devolvia o jogador ao lobby.
const MAX_RECONNECT_ATTEMPTS = 8;
const RECONNECT_BASE_DELAY_MS = 1_000;
const RECONNECT_MAX_DELAY_MS = 8_000;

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
  const reconnectTimerRef = useRef<number | null>(null);
  const reconnectAttemptsRef = useRef(0);
  // `connect` é recriado quando `myId` muda; o timer de reconexão precisa
  // chamar sempre a versão atual.
  const connectRef = useRef<
    (code: string, options?: { resume?: boolean }) => void
  >(() => {});
  const [isCreating, setIsCreating] = useState(false);
  const [roomCode, setRoomCode] = useState("");
  const [room, setRoom] = useState<ScrambleRoomView | null>(null);
  const [connection, setConnection] =
    useState<ScrambleConnection>("idle");
  const [error, setError] = useState("");
  const [isRoomClosed, setIsRoomClosed] = useState(false);
  const [closedBy, setClosedBy] = useState("");
  const [wasRemoved, setWasRemoved] = useState(false);

  const isDevPreview = import.meta.env.DEV;
  const myId = session
    ? session.role === "teacher"
      ? `teacher:${session.username}`
      : `student:${session.studentId}`
    : isDevPreview
      ? "teacher:local"
      : "";

  const clearReconnect = useCallback(() => {
    if (reconnectTimerRef.current !== null) {
      window.clearTimeout(reconnectTimerRef.current);
      reconnectTimerRef.current = null;
    }
  }, []);

  useEffect(() => {
    // O StrictMode monta, desmonta e monta de novo em desenvolvimento. Sem
    // reativar aqui, `activeRef` ficava false para sempre e o Create room
    // retornava antes de abrir a sala.
    activeRef.current = true;
    return () => {
      activeRef.current = false;
      // Invalida qualquer criação em andamento antes de fechar o socket.
      createTokenRef.current += 1;
      clearReconnect();
      const socket = socketRef.current;
      socketRef.current = null;
      socket?.close();
    };
  }, [clearReconnect]);

  useEffect(() => {
    if (connection !== "connected") return;

    const heartbeat = window.setInterval(() => {
      if (document.visibilityState === "visible") notifySessionActivity();
    }, 180_000);

    return () => window.clearInterval(heartbeat);
  }, [connection]);

  const scheduleReconnect = useCallback(
    (code: string) => {
      if (!activeRef.current || reconnectTimerRef.current !== null) return;

      if (reconnectAttemptsRef.current >= MAX_RECONNECT_ATTEMPTS) {
        setConnection("idle");
        setRoom(null);
        setError(
          "The connection was lost. Reload the page to rejoin the room.",
        );
        return;
      }

      const delay = Math.min(
        RECONNECT_BASE_DELAY_MS * 2 ** reconnectAttemptsRef.current,
        RECONNECT_MAX_DELAY_MS,
      );
      setConnection("reconnecting");
      reconnectTimerRef.current = window.setTimeout(() => {
        reconnectTimerRef.current = null;
        if (!activeRef.current) return;
        reconnectAttemptsRef.current += 1;
        connectRef.current(code, { resume: true });
      }, delay);
    },
    [],
  );

  const connect = useCallback(
    (code: string, options?: { resume?: boolean; socket?: WebSocket }) => {
      if (!activeRef.current) return;
      // Entrar em outra sala cancela uma criação pendente, para a resposta
      // atrasada não substituir a sala escolhida agora.
      createTokenRef.current += 1;
      const normalizedCode = code.trim().toUpperCase();
      const resume = options?.resume === true;

      if (!/^\d{5}$/.test(normalizedCode)) {
        setError("Enter a valid five-digit room code.");
        return;
      }
      if (!myId) {
        setError("Sign in to play Scramble.");
        return;
      }

      clearReconnect();
      if (!resume) {
        reconnectAttemptsRef.current = 0;
        setError("");
        setRoom(null);
        setIsRoomClosed(false);
        setClosedBy("");
        setWasRemoved(false);
      }

      // Toda conexão resolve a sala da URL; sem esta marca, a renovação da
      // sessão abria uma segunda conexão e o servidor entendia que o host
      // havia saído (fechando a sala ou jogando turnos por ele).
      autoConnectRef.current = true;

      socketRef.current?.close();
      setRoomCode(normalizedCode);
      setConnection(resume ? "reconnecting" : "connecting");

      if (typeof window !== "undefined") {
        history.replaceState(
          null,
          "",
          `/games/scramble?room=${normalizedCode}`,
        );
      }

      const protocol =
        location.protocol === "https:" ? "wss:" : "ws:";
      const socket = options?.socket ?? new WebSocket(
        `${protocol}//${location.host}/api/scramble-live?room=${normalizedCode}`,
      );
      socketRef.current = socket;
      let opened = false;

      socket.addEventListener("open", () => {
        if (socketRef.current !== socket) return;
        opened = true;
        reconnectAttemptsRef.current = 0;
        setConnection("connected");
        setError("");
      });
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
          setRoomCode("");
          setConnection("idle");
          clearReconnect();
          socketRef.current = null;
          if (typeof window !== "undefined") {
            history.replaceState(null, "", "/games/scramble");
          }
          socket.close();
        }
        if (message.type === "player:removed") {
          setWasRemoved(true);
          setRoom(null);
          setRoomCode("");
          setConnection("idle");
          clearReconnect();
          socketRef.current = null;
          if (typeof window !== "undefined") {
            history.replaceState(null, "", "/games/scramble");
          }
          socket.close();
        }
      });
      socket.addEventListener("close", (event) => {
        if (socketRef.current !== socket) return;
        socketRef.current = null;

        // A conexão existia e caiu (ou a retomada não completou): tenta de
        // novo em vez de encerrar a partida na tela.
        if (opened || resume) {
          scheduleReconnect(normalizedCode);
          return;
        }

        // Primeira entrada na sala falhou: aí sim não há o que retomar.
        setConnection("idle");
        setRoom(null);
        setRoomCode("");
        reconnectAttemptsRef.current = 0;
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
    [clearReconnect, myId, scheduleReconnect, session?.displayName],
  );

  // Mantém o timer apontando para a versão atual de `connect`.
  useEffect(() => {
    connectRef.current = connect;
  }, [connect]);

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

  // No celular o timer da reconexão pode ficar congelado enquanto a tela está
  // apagada. Ao voltar para o app, tenta na hora em vez de esperar o atraso.
  useEffect(() => {
    if (connection !== "reconnecting" || !roomCode) return;

    const retryNow = () => {
      if (reconnectTimerRef.current === null) return;
      clearReconnect();
      if (!activeRef.current) return;
      reconnectAttemptsRef.current += 1;
      connectRef.current(roomCode, { resume: true });
    };
    const onVisible = () => {
      if (document.visibilityState === "visible") retryNow();
    };
    const onOnline = () => {
      if (typeof navigator === "undefined" || navigator.onLine) retryNow();
    };

    window.addEventListener("online", onOnline);
    window.addEventListener("focus", onVisible);
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      window.removeEventListener("online", onOnline);
      window.removeEventListener("focus", onVisible);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, [clearReconnect, connection, roomCode]);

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
      if (isDevPreview) {
        const { createScramblePreviewSocket } = await import(
          "@/utils/dev-room-preview"
        );
        connect("12345", {
          socket: createScramblePreviewSocket({
            id: myId,
            name: session?.displayName ?? "me",
            botCount: 1,
            botLevel: "medium",
            turnSeconds: 90,
          }),
        });
        return;
      }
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
    clearReconnect();
    reconnectAttemptsRef.current = 0;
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
  }, [clearReconnect]);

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