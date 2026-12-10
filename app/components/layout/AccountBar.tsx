import { useEffect, useState } from "react";
import { useLocation } from "react-router";
import { GraduationCap } from "lucide-react";

import { AccountSummary } from "./AccountSummary";
import { TeacherAvatarIcon } from "@/components/ui/TeacherAvatarIcon";
import { useSession } from "@/hooks/useSession";
import { offlineAvatarClasses, onlineAvatarClasses, type AvatarRole } from "@/utils/avatar-theme";
import { SELECTED_STUDENT_STORAGE_KEY } from "@/utils/session-storage";

type SelectedStudent = {
  studentId: string;
  name: string;
  schedule: string;
  time: string;
  lastSeenMs?: number;
};

// Faixa da conta no topo: botão do dashboard, professores e alunos conectados.
export const AccountBar = ({ className }: { className?: string }) => {
  const session = useSession();
  const location = useLocation();
  const [selectedStudent, setSelectedStudent] =
    useState<SelectedStudent | null>(null);
  const [connectedStudentCount, setConnectedStudentCount] = useState(0);
  const [connectedTeacherCount, setConnectedTeacherCount] = useState(0);

  useEffect(() => {
    let isCurrent = true;

    if (session?.role !== "teacher") {
      setSelectedStudent(null);
      setConnectedStudentCount(0);
      setConnectedTeacherCount(0);
      return;
    }

    const selectedStudentId = localStorage.getItem(
      SELECTED_STUDENT_STORAGE_KEY,
    );
    if (!selectedStudentId) setSelectedStudent(null);

    const loadStudents = () =>
      fetch("/api/students", { headers: { Accept: "application/json" } })
        .then(async (response) => {
          if (!response.ok) return null;
          const result = (await response.json()) as {
            students?: SelectedStudent[];
          };
          return result.students ?? [];
        })
        .then((students) => {
          if (!isCurrent || !students) return;
          const now = Date.now();
          setConnectedStudentCount(
            students.filter(
              (student) =>
                student.lastSeenMs && now - student.lastSeenMs < 90_000,
            ).length,
          );
          setSelectedStudent(
            students.find(
              (student) => student.studentId === selectedStudentId,
            ) ?? null,
          );
        })
        .catch(() => {});

    const loadTeachers = () =>
      fetch("/api/teachers", { headers: { Accept: "application/json" } })
        .then(async (response) => {
          if (!response.ok) return null;
          const result = (await response.json()) as {
            teachers?: { id?: number; lastSeenMs?: number }[];
          };
          return result.teachers ?? [];
        })
        .then((teachers) => {
          if (!isCurrent || !teachers) return;
          const now = Date.now();
          // O próprio professor não conta: o número mostra só os outros online.
          setConnectedTeacherCount(
            teachers.filter(
              (teacher) =>
                teacher.id !== session?.userId &&
                teacher.lastSeenMs &&
                now - teacher.lastSeenMs < 90_000,
            ).length,
          );
        })
        .catch(() => {});

    const loadPresence = () => {
      void loadStudents();
      void loadTeachers();
    };

    void loadPresence();
    const intervalId = window.setInterval(() => void loadPresence(), 30_000);
    const refreshWhenVisible = () => {
      if (document.visibilityState === "visible") void loadPresence();
    };
    document.addEventListener("visibilitychange", refreshWhenVisible);

    return () => {
      isCurrent = false;
      window.clearInterval(intervalId);
      document.removeEventListener("visibilitychange", refreshWhenVisible);
    };
  }, [session?.role, location.pathname]);

  // Aluno vê os próprios dias e horário de aula; professor vê as contagens de professores e alunos logados. Nunca a data/hora atual.
  const studentSchedule = session
    ? [session.schedule, session.time].filter(Boolean).join(" · ")
    : "";

  return (
    <div
      className={`flex min-w-0 items-center gap-3 overflow-x-auto overflow-y-hidden pb-px max-[480px]:flex-col ${className ?? ""}`}
    >
      {/* Avatar e nome da conta conectada. O atalho do dashboard fica na navbar. */}
      <div
        className={`flex min-w-0 items-center gap-2.5 ${
          selectedStudent
            ? "border-r border-gray-300 pr-4 dark:border-gray-600"
            : ""
        }`}
      >
        {session ? (
          <>
            <span
              className={`flex size-10 shrink-0 items-center justify-center rounded-full ${onlineAvatarClasses[session.role].container} ${onlineAvatarClasses[session.role].icon}`}
              aria-hidden="true"
            >
              {session.role === "teacher" ? <TeacherAvatarIcon /> : <GraduationCap className="size-5" />}
            </span>
            
            <div className="leading-tight whitespace-nowrap">
              <div className="flex items-center gap-2">
                <p className="text-sm font-semibold text-gray-800 dark:text-gray-100">
                  {session.displayName}
                </p>
                <div className="w-[0.1rem] h-8 mx-2 bg-gray-400"></div>
                {session.role === "teacher" && (
                  <span className="inline-flex items-center gap-1.5">
                    <PresenceAvatar role="teacher" count={connectedTeacherCount} />
                    <PresenceAvatar role="student" count={connectedStudentCount} />
                  </span>
                )}
              </div>
              {session.role === "student" && studentSchedule && (
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  {studentSchedule}
                </p>
              )}
            </div>
          </>
        ) : (
          <>
            <span
              className="translate-y-[0.1rem] size-10 shrink-0 animate-pulse rounded-full bg-slate-200 dark:bg-slate-700"
              aria-hidden="true"
            />
            <div className="space-y-2 translate-y-[0.1rem]" aria-hidden="true">
              <span className="block h-3.5 w-32 animate-pulse rounded bg-slate-200 dark:bg-slate-700" />
              <span className="block h-2.5 w-24 animate-pulse rounded bg-slate-200 dark:bg-slate-700" />
            </div>
            <span className="sr-only">Log in to see your account.</span>
          </>
        )}
      </div>
      {selectedStudent && (
        <AccountSummary
          name={selectedStudent.name}
          role="student"
          online={Boolean(
            selectedStudent.lastSeenMs &&
            Date.now() - selectedStudent.lastSeenMs < 90_000,
          )}
          subtitle={`${selectedStudent.schedule} · ${selectedStudent.time}`}
        />
      )}
    </div>
  );
};

// Contagem de quem está logado, com o avatar do papel: azul para professores e verde para alunos quando há alguém; cinza quando a contagem é zero.
const PresenceAvatar = ({
  role,
  count,
}: {
  role: AvatarRole;
  count: number;
}) => {
  const online = count > 0;
  const colors = online ? onlineAvatarClasses[role] : offlineAvatarClasses;
  const label =
    role === "teacher"
      ? `${count} teacher${count === 1 ? "" : "s"} online`
      : `${count} student${count === 1 ? "" : "s"} online`;

  return (
    <span className="inline-flex items-center" title={label}>
      <span
        className={`relative flex size-10 items-center justify-center rounded-full ${colors.container} ${colors.icon}`}
        aria-hidden="true"
      >
        {/* Ícone ao fundo, bem apagado, para o número continuar legível. */}
        <span className="absolute inset-0 flex items-center justify-center opacity-30">
          {role === "teacher" ? (
            <TeacherAvatarIcon className="size-5" />
          ) : (
            <GraduationCap className="size-5" />
          )}
        </span>
        <span className="relative text-xs font-bold tabular-nums">{count}</span>
      </span>
      <span className="sr-only">{label}</span>
    </span>
  );
};
