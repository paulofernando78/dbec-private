import { useEffect, useState } from "react";
import { useLocation } from "react-router";
import { GraduationCap } from "lucide-react";

import { AccountSummary } from "./AccountSummary";
import { TeacherAvatarIcon } from "@/components/ui/TeacherAvatarIcon";
import { Modal } from "@/components/ui/Modal";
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

type ConnectedTeacher = {
  id?: number;
  username?: string;
  displayName?: string;
  lastSeenMs?: number;
};

// Faixa da conta no topo: botão do dashboard, professores e alunos conectados.
export const AccountBar = ({ className }: { className?: string }) => {
  const session = useSession();
  const location = useLocation();
  const [selectedStudent, setSelectedStudent] =
    useState<SelectedStudent | null>(null);
  const [connectedStudents, setConnectedStudents] = useState<
    SelectedStudent[]
  >([]);
  const [connectedTeachers, setConnectedTeachers] = useState<
    ConnectedTeacher[]
  >([]);
  const [presenceModal, setPresenceModal] = useState<AvatarRole | null>(null);

  useEffect(() => {
    let isCurrent = true;

    if (session?.role !== "teacher") {
      setSelectedStudent(null);
      setConnectedStudents([]);
      setConnectedTeachers([]);
      setPresenceModal(null);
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
          setConnectedStudents(
            students.filter(
              (student) =>
                student.lastSeenMs && now - student.lastSeenMs < 90_000,
            ),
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
            teachers?: ConnectedTeacher[];
          };
          return result.teachers ?? [];
        })
        .then((teachers) => {
          if (!isCurrent || !teachers) return;
          const now = Date.now();
          // O próprio professor não conta: o número mostra só os outros online.
          setConnectedTeachers(
            teachers.filter(
              (teacher) =>
                teacher.id !== session?.userId &&
                teacher.lastSeenMs &&
                now - teacher.lastSeenMs < 90_000,
            ),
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
  const connectedStudentCount = connectedStudents.length;
  const connectedTeacherCount = connectedTeachers.length;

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
                    <PresenceAvatar
                      role="teacher"
                      count={connectedTeacherCount}
                      onClick={() => setPresenceModal("teacher")}
                    />
                    <PresenceAvatar
                      role="student"
                      count={connectedStudentCount}
                      onClick={() => setPresenceModal("student")}
                    />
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
      {presenceModal && (
        <Modal
          title={presenceModal === "teacher" ? "Teachers online" : "Students online"}
          subtitle={
            presenceModal === "teacher"
              ? `${connectedTeacherCount} teacher${connectedTeacherCount === 1 ? "" : "s"} online`
              : `${connectedStudentCount} student${connectedStudentCount === 1 ? "" : "s"} online`
          }
          onClose={() => setPresenceModal(null)}
        >
          {presenceModal === "teacher" ? (
            <PresenceList
              role="teacher"
              items={connectedTeachers.map((teacher) => ({
                key: String(teacher.id ?? teacher.username ?? teacher.displayName),
                name:
                  teacher.displayName || teacher.username || "Teacher",
                subtitle: teacher.username ? `@${teacher.username}` : "",
              }))}
            />
          ) : (
            <PresenceList
              role="student"
              items={connectedStudents.map((student) => ({
                key: student.studentId,
                name: student.name,
                subtitle: [student.schedule, student.time]
                  .filter(Boolean)
                  .join(" · "),
              }))}
            />
          )}
        </Modal>
      )}
    </div>
  );
};

// Lista de quem está conectado dentro do modal dos avatares de presença.
const PresenceList = ({
  role,
  items,
}: {
  role: AvatarRole;
  items: { key: string; name: string; subtitle: string }[];
}) => {
  if (items.length === 0) {
    return (
      <p className="text-sm text-gray-500">
        {role === "teacher"
          ? "Nenhum outro professor conectado agora."
          : "Nenhum aluno conectado agora."}
      </p>
    );
  }

  return (
    <ul className="grid gap-1">
      {items.map((item) => (
        <li
          key={item.key}
          className="flex min-w-0 items-center gap-2.5 rounded-lg px-2 py-2 odd:bg-(--background)"
        >
          <span
            className={`flex size-10 shrink-0 items-center justify-center rounded-full ${onlineAvatarClasses[role].container} ${onlineAvatarClasses[role].icon}`}
            aria-hidden="true"
          >
            {role === "teacher" ? (
              <TeacherAvatarIcon />
            ) : (
              <GraduationCap className="size-5" />
            )}
          </span>
          <span className="min-w-0 leading-tight">
            <span className="block truncate text-sm font-semibold text-gray-800 dark:text-gray-100">
              {item.name}
            </span>
            {item.subtitle && (
              <span className="block truncate text-xs text-gray-500 dark:text-gray-400">
                {item.subtitle}
              </span>
            )}
          </span>
        </li>
      ))}
    </ul>
  );
};

// Contagem de quem está logado, com o avatar do papel: azul para professores e verde para alunos quando há alguém; cinza quando a contagem é zero.
const PresenceAvatar = ({
  role,
  count,
  onClick,
}: {
  role: AvatarRole;
  count: number;
  onClick: () => void;
}) => {
  const online = count > 0;
  const colors = online ? onlineAvatarClasses[role] : offlineAvatarClasses;
  const label =
    role === "teacher"
      ? `${count} teacher${count === 1 ? "" : "s"} online`
      : `${count} student${count === 1 ? "" : "s"} online`;

  return (
    <button
      type="button"
      title={label}
      aria-label={`Show ${label}`}
      onClick={onClick}
      className={`relative flex size-10 cursor-pointer items-center justify-center rounded-full transition-transform active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 ${colors.container} ${colors.icon}`}
    >
      {/* Ícone ao fundo, bem apagado, para o número continuar legível. */}
      <span
        className="absolute inset-0 flex items-center justify-center opacity-30"
        aria-hidden="true"
      >
        {role === "teacher" ? (
          <TeacherAvatarIcon className="size-5" />
        ) : (
          <GraduationCap className="size-5" />
        )}
      </span>
      <span className="relative text-xs font-bold tabular-nums">{count}</span>
    </button>
  );
};
