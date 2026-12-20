import { useSession } from "@/hooks/useSession";
import { useCallback, useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { GraduationCap, LoaderCircle, LogIn, X } from "lucide-react";
import { useLocation } from "react-router";

import { Button } from "@/components/ui/Button";
import { Surface } from "@/components/ui/Surface";
import { ActionTextRow } from "@/components/content/ActionTextRow";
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

type StudentOption = {
  studentId: string;
  name: string;
  schedule: string;
  time: string;
};

const emptyNotes: Notes = { teacher: "", student: "" };

// O aluno aberto na URL (/teacher/dashboard/:id ou /dashboard/:id) tem
// prioridade sobre a última seleção guardada: o painel sempre mostra o aluno
// que está na tela, mesmo quando ele foi aberto sem passar pelo dashboard.
const studentIdFromPath = (pathname: string) => {
  const match = pathname.match(/^\/(?:teacher\/)?dashboard\/([^/]+)/);
  return match ? decodeURIComponent(match[1]) : "";
};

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
  const [students, setStudents] = useState<StudentOption[]>([]);
  const [areStudentsLoading, setAreStudentsLoading] = useState(false);
  const isNotesOpen = activePanel === "notes";
  const isDashboardPanel = activePanel === "dashboard";
  const routeStudentId = useMemo(
    () => studentIdFromPath(location.pathname),
    [location.pathname],
  );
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
          ? (routeStudentId ||
              localStorage.getItem(SELECTED_STUDENT_STORAGE_KEY) ||
              "")
          : "",
    );
  }, [routeStudentId, session?.role, session?.studentId]);

  // Sem aluno escolhido, o painel lista os alunos do professor para que ele
  // abra uma nota dali mesmo, sem precisar ir até o dashboard do aluno.
  const needsStudent = isNotesOpen && session?.role === "teacher" && !studentId;

  useEffect(() => {
    if (!needsStudent) return;

    let isCurrent = true;
    setAreStudentsLoading(true);
    setError("");

    fetch("/api/students", { headers: { Accept: "application/json" } })
      .then(async (response) => {
        if (!response.ok) {
          throw new Error("Não foi possível carregar os alunos.");
        }
        return (await response.json()) as { students?: StudentOption[] };
      })
      .then((result) => {
        if (isCurrent) setStudents(result.students ?? []);
      })
      .catch((requestError) => {
        if (isCurrent) {
          setError(
            requestError instanceof Error
              ? requestError.message
              : "Não foi possível carregar os alunos.",
          );
        }
      })
      .finally(() => {
        if (isCurrent) setAreStudentsLoading(false);
      });

    return () => {
      isCurrent = false;
    };
  }, [needsStudent]);

  const selectStudent = (nextStudentId: string) => {
    localStorage.setItem(SELECTED_STUDENT_STORAGE_KEY, nextStudentId);
    setNotes(emptyNotes);
    setStudentName("");
    setError("");
    setStudentId(nextStudentId);
  };

  const loadNotes = useCallback(async () => {
    if (!studentId) return;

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
          {isNotesOpen && session && studentId && (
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
          <Surface className="flex min-h-0 flex-1 flex-col overflow-hidden bg-(--white)">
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
          </Surface>
        ) : session.role === "teacher" ? (
          <div className="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto">
            <p className="text-sm text-slate-500">
              Choose a student to read and write their notes.
            </p>
            {areStudentsLoading ? (
              <LoaderCircle className="animate-spin text-slate-400" />
            ) : students.length > 0 ? (
              <ol className="grid gap-3">
                {students.map((student) => (
                  <li
                    key={student.studentId}
                    className="rounded-xl bg-(--white) p-4"
                  >
                    <ActionTextRow
                      as="div"
                      textAtTop
                      action={
                        <Button
                          ariaLabel={`Open notes for ${student.name}`}
                          icon={<GraduationCap aria-hidden="true" />}
                          onClick={() => selectStudent(student.studentId)}
                        />
                      }
                    >
                      <span
                        className="block truncate text-sm font-semibold"
                        title={student.name}
                      >
                        {student.name}
                      </span>
                      {student.schedule || student.time ? (
                        <span className="block truncate text-xs text-slate-500">
                          {[student.schedule, student.time]
                            .filter(Boolean)
                            .join(" · ")}
                        </span>
                      ) : null}
                    </ActionTextRow>
                  </li>
                ))}
              </ol>
            ) : (
              !error && (
                <p className="text-sm text-slate-500">
                  No students in your list yet.
                </p>
              )
            )}
          </div>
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
