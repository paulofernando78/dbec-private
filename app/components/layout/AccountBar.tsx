import { useEffect, useState } from "react";
import { useLocation } from "react-router";
import { Presentation } from "lucide-react";

import { AccountSummary } from "./AccountSummary";
import { Button } from "@/components/ui/Button";
//! Arrumar depois
import { Student } from "../icons/Student";
import { useSession } from "@/hooks/useSession";
import { onlineAvatarClasses } from "@/utils/avatar-theme";
import { SELECTED_STUDENT_STORAGE_KEY } from "@/utils/session-storage";

type SelectedStudent = {
  studentId: string;
  name: string;
  schedule: string;
  time: string;
  lastSeenMs?: number;
};

// O botão do dashboard segue o tema do avatar: azul para professor e verde para aluno. As variáveis repintam o relevo do Button (gradientes, borda e sombra) sem trocar o componente padrão.
const dashboardToneClasses: Record<"teacher" | "student", string> = {
  teacher:
    "[--button-outer-start:#dbeafe] [--button-outer-end:#bfdbfe] [--button-border:#93c5fd] [--button-inner-start:#eff6ff] [--button-inner-end:#dbeafe] [--button-icon:#2563eb] [--button-text:#2563eb] dark:[--button-outer-start:#1e3a8a] dark:[--button-outer-end:#172554] dark:[--button-border:#1d4ed8] dark:[--button-inner-start:#1e40af] dark:[--button-inner-end:#172554] dark:[--button-icon:#93c5fd] dark:[--button-text:#93c5fd]",
  student:
    "[--button-outer-start:#dcfce7] [--button-outer-end:#bbf7d0] [--button-border:#86efac] [--button-inner-start:#f0fdf4] [--button-inner-end:#dcfce7] [--button-icon:#16a34a] [--button-text:#16a34a] dark:[--button-outer-start:#14532d] dark:[--button-outer-end:#052e16] dark:[--button-border:#15803d] dark:[--button-inner-start:#166534] dark:[--button-inner-end:#052e16] dark:[--button-icon:#86efac] dark:[--button-text:#86efac]",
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

  if (!session) return null;

  const dashboardPath = session.dashboardPath ?? "/dashboard";
  // Aluno vê os próprios dias e horário de aula; professor vê quantos alunos
  // estão logados. Nunca a data/hora atual.
  const studentSchedule = [session.schedule, session.time]
    .filter(Boolean)
    .join(" · ");

  return (
    <div
      className={`flex min-w-0 items-center gap-3 overflow-x-auto overflow-y-hidden pb-0.25 max-[480px]:flex-col ${className ?? ""}`}
    >
      {/* Avatar, nome e botão do dashboard da conta conectada. */}
      <div
        className={`flex min-w-0 items-center gap-2.5 ${
          selectedStudent
            ? "border-r border-gray-300 pr-4 dark:border-gray-600"
            : ""
        }`}
      >
        <span
          className={`flex size-10 shrink-0 items-center justify-center rounded-full ${onlineAvatarClasses[session.role].container} ${onlineAvatarClasses[session.role].icon}`}
          aria-hidden="true"
        >
          {session.role === "teacher" ? <Presentation className="size-5" /> : <Student className="size-5" />}
        </span>
        <div className="leading-tight whitespace-nowrap">
          <p className="text-sm font-semibold text-gray-800 dark:text-gray-100">
            {session.displayName}
          </p>
          {session.role === "student" ? (
            studentSchedule && (
              <p className="text-xs text-gray-500 dark:text-gray-400">
                {studentSchedule}
              </p>
            )
          ) : (
            <p className="text-xs text-gray-500 dark:text-gray-400">
              students logged:{" "}
              <span className="font-bold tabular-nums">
                {connectedStudentCount}
              </span>
            </p>
          )}
        </div>
        <Button
          ariaLabel="Dashboard"
          icon={session.role === "teacher" ? <Presentation /> : <Student />}
          pressed={location.pathname.startsWith(dashboardPath)}
          href={dashboardPath}
          className={dashboardToneClasses[session.role]}
        />
      </div>
      {session.role === "teacher" && (
        <>
          <span
            className={`flex size-8 shrink-0 items-center justify-center rounded-full text-sm font-bold ${connectedTeacherCount > 0 ? "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-200" : "bg-gray-200 text-gray-600 dark:bg-gray-700 dark:text-gray-200"}`}
            aria-label={`${connectedTeacherCount} professores logados`}
            title={`${connectedTeacherCount} professores logados`}
          >
            {connectedTeacherCount}
          </span>
          <span
            className={`flex size-8 shrink-0 items-center justify-center rounded-full text-sm font-bold ${connectedStudentCount > 0 ? "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-200" : "bg-gray-200 text-gray-600 dark:bg-gray-700 dark:text-gray-200"}`}
            aria-label={`${connectedStudentCount} alunos conectados`}
            title={`${connectedStudentCount} alunos conectados`}
          >
            {connectedStudentCount}
          </span>
        </>
      )}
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
