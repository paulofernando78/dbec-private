import { useSession } from "@/hooks/useSession";
import { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { LoaderCircle, LogIn, X } from "lucide-react";
import { useLocation } from "react-router";

import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { AiTutor } from "@/components/content/AiTutor";
import { NoteAuthorLegend } from "@/components/content/NoteAuthorLegend";
import { RichTextArea } from "@/components/ui/RichTextArea";
import { useNotesRealtime } from "@/hooks/useNotesRealtime";
import { combineNotes } from "@/utils/shared-notes";
import { SELECTED_STUDENT_STORAGE_KEY } from "@/utils/session-storage";
import type { SidePanel } from "@/utils/side-panel";

type Notes = {
  teacher: string;
  student: string;
};

const emptyNotes: Notes = { teacher: "", student: "" };

type StudentNotesPanelProps = {
  activePanel: SidePanel | null;
  onClose: () => void;
};

export function StudentNotesPanel({
  activePanel,
  onClose,
}: StudentNotesPanelProps) {
  const location = useLocation();
  const session = useSession();
  const [studentId, setStudentId] = useState("");
  const [studentName, setStudentName] = useState("");
  const [notes, setNotes] = useState<Notes>(emptyNotes);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [panelHost, setPanelHost] = useState<HTMLElement | null>(null);
  const isNotesOpen = activePanel === "notes";
  const isDashboardPanel = activePanel === "dashboard";
  const panelTitle = isDashboardPanel
    ? "Dashboard"
    : isNotesOpen
      ? "Notes"
      : "AI Tutor";

  useEffect(() => {
    setPanelHost(document.getElementById("student-notes-panel-host"));
  }, []);

  const { connectionState, sendNote } = useNotesRealtime(
    isNotesOpen ? studentId : undefined,
    session?.role,
    (noteType, content) => {
      setNotes((current) =>
        current[noteType] === content
          ? current
          : { ...current, [noteType]: content },
      );
    },
  );

  useEffect(() => {
    setStudentId(
      session?.role === "student"
        ? (session.studentId ?? "")
        : session?.role === "teacher"
          ? (localStorage.getItem(SELECTED_STUDENT_STORAGE_KEY) ?? "")
          : "",
    );
  }, [location.pathname, session?.role, session?.studentId]);

  const loadNotes = useCallback(async () => {
    if (!studentId) {
      setError("Select a student in the Teacher's Dashboard first.");
      return;
    }

    setIsLoading(true);
    setError("");

    try {
      const response = await fetch(
        `/api/dashboard?studentId=${encodeURIComponent(studentId)}`,
        { headers: { Accept: "application/json" } },
      );
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error ?? "Não foi possível carregar as notas.");
      }

      setNotes({
        teacher: "",
        student: combineNotes(result.notes ?? {}, {
          id: studentId,
          name: result.student?.name ?? studentName,
        }),
      });
      setStudentName(result.student?.name ?? "");
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "Não foi possível carregar as notas.",
      );
    } finally {
      setIsLoading(false);
    }
  }, [studentId]);

  useEffect(() => {
    if (isNotesOpen && session) void loadNotes();
  }, [isNotesOpen, loadNotes, session]);

  const saveNote = async () => {
    if (!studentId || !session) return;

    const response = await fetch("/api/notes", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        studentId,
        noteType: "student",
        content: notes.student,
        shared: true,
      }),
    });

    if (!response.ok) {
      const result = await response.json().catch(() => null);
      setError(result?.error ?? "Não foi possível salvar a nota.");
    }
  };

  const currentAuthor = session
    ? {
        id: session.role === "teacher" ? "teacher" : studentId,
        name:
          session.displayName ??
          (session.role === "teacher" ? "Professor" : studentName),
        role: session.role,
      }
    : undefined;
  const noteParticipants =
    currentAuthor && session
      ? [
          currentAuthor,
          session.role === "teacher"
            ? {
                id: studentId,
                name: studentName || "Aluno",
                role: "student" as const,
              }
            : { id: "teacher", name: "Professor", role: "teacher" as const },
        ]
      : [];

  if (!panelHost || !activePanel || session === undefined) return null;

  return createPortal(
    <div className="pointer-events-auto flex h-full max-h-full w-full translate-y-[0.05rem] touch-pan-y flex-col overflow-x-hidden overflow-y-auto overscroll-contain rounded-xl bg-(--surface) p-3 shadow-2xl ring-1 ring-slate-300 [-webkit-overflow-scrolling:touch]">
      <div className="mb-3 flex items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-black">{panelTitle}</h2>
          {isNotesOpen && session && studentName && (
            <p className="text-sm text-slate-500">{studentName}</p>
          )}
          {isNotesOpen && session && (
            <p className="text-xs text-slate-400">
              {connectionState === "connected"
                ? "Live"
                : connectionState === "polling"
                  ? "Live sync"
                  : "Reconnecting…"}
            </p>
          )}
        </div>
        {isLoading && isNotesOpen && (
          <LoaderCircle className="animate-spin text-slate-400" />
        )}
        <Button
          ariaLabel="Close notes"
          onClick={onClose}
          icon={<X />}
          className="size-10! p-0.75!"
        />
      </div>

      {isNotesOpen && error && (
        <p className="mb-3 text-sm font-semibold text-red-600">{error}</p>
      )}

      {!session ? (
        <div className="flex flex-1 flex-col items-center justify-center gap-4 px-4 pb-8 text-center">
          <p className="max-w-sm text-slate-500">
            Log in to use your{" "}
            {isDashboardPanel
              ? "dashboard"
              : isNotesOpen
                ? "notes"
                : "AI Tutor"}
            .
          </p>
          <Button
            icon={<LogIn />}
            onClick={() => {
              onClose();
              window.dispatchEvent(new Event("dbec:open-login"));
            }}
          >
            Log in
          </Button>
        </div>
      ) : isNotesOpen ? (
        studentId ? (
          <Card className="flex min-h-0 flex-1 flex-col overflow-hidden bg-(--background)">
            <NoteAuthorLegend
              value={notes.student}
              currentAuthor={currentAuthor}
              participants={noteParticipants}
            />
            <RichTextArea
              value={notes.student}
              author={currentAuthor}
              participants={noteParticipants}
              onChange={(content) => {
                setNotes((current) => ({ ...current, student: content }));
                sendNote("student", content, true);
              }}
              onBlur={() => void saveNote()}
              className="min-h-0 max-h-none flex-1"
            />
          </Card>
        ) : null
      ) : isDashboardPanel ? null : (
        <AiTutor
          key={`${session.role}:${studentId}`}
          className="mt-0 h-full min-h-0 flex-1"
          fill
          visible
        />
      )}
    </div>,
    panelHost,
  );
}
