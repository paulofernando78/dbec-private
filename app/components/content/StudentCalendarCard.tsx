import { useEffect, useState } from "react";

import { useSession } from "@/hooks/useSession";
import { subscribeCalendarChanged } from "@/utils/calendar-events";
import { ClockAlertIcon } from "lucide-react";
import {
  lessonPhase,
  nowMinutesInBrazil,
  type LessonPhase,
} from "../../../shared/school-calendar.mjs";

type PendingLesson = {
  studentId: string;
  name: string;
  time: string | null;
  lessonDate: string;
  status: string;
};

// Verde: a aula ainda vai acontecer. Amarelo: começa em até 10 minutos.
// Vermelho: começou e ainda não terminou. Cinza: já terminou (o nome também
// fica cinza para o professor ver o que passou sem marcar).
const phaseStyles: Record<
  LessonPhase,
  { icon: string; name: string; details: string }
> = {
  future: { icon: "text-green-600", name: "", details: "" },
  soon: { icon: "text-yellow-500", name: "", details: "" },
  now: { icon: "text-red-500", name: "", details: "" },
  past: {
    icon: "text-gray-400",
    name: "text-gray-400",
    details: "text-gray-400",
  },
};

const getDateKey = (date: Date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(
    date.getDate(),
  ).padStart(2, "0")}`;

const formatLessonDate = (lessonDate: string) => {
  const [year, month, day] = lessonDate.split("-").map(Number);

  if (!year || !month || !day) return lessonDate;

  return new Intl.DateTimeFormat("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  }).format(new Date(year, month - 1, day));
};

// "15:00 - 16:00" → "15:00". O cartão já mostra a hora atual por extenso; ao
// lado da data da aula basta o horário de início.
const formatLessonTime = (time: string | null) =>
  time?.match(/\d{1,2}:\d{2}/)?.[0] ?? null;

// Lista das próximas aulas pendentes dos alunos do professor, com a cor de
// urgência de cada uma. Só o professor enxerga outros alunos; para o aluno a
// lista não faz sentido.
export const StudentCalendarCard = ({
  className = "",
}: {
  className?: string;
}) => {
  const session = useSession();
  const isTeacher = session?.role === "teacher";
  const teacherId = session?.userId;
  const [now, setNow] = useState<Date | null>(null);
  const [lessons, setLessons] = useState<PendingLesson[]>([]);
  const [isLessonLoading, setIsLessonLoading] = useState(true);
  const [lessonError, setLessonError] = useState(false);

  // A cor muda sozinha quando o horário da aula chega; um tique por minuto
  // basta para o amarelo/vermelho/cinza acompanharem o relógio.
  useEffect(() => {
    let intervalId: number | undefined;
    const currentTime = new Date();
    setNow(currentTime);
    const millisecondsUntilNextMinute =
      (60 - currentTime.getSeconds()) * 1_000 - currentTime.getMilliseconds();
    const timeoutId = window.setTimeout(() => {
      setNow(new Date());
      intervalId = window.setInterval(() => setNow(new Date()), 60_000);
    }, millisecondsUntilNextMinute);

    return () => {
      window.clearTimeout(timeoutId);
      if (intervalId) window.clearInterval(intervalId);
    };
  }, []);

  useEffect(() => {
    if (!isTeacher) {
      setLessons([]);
      setIsLessonLoading(false);
      setLessonError(false);
      return;
    }

    let cancelled = false;

    const loadNextLessons = async () => {
      try {
        const response = await fetch(
          `/api/next-lesson?today=${getDateKey(new Date())}`,
          { headers: { Accept: "application/json" }, cache: "no-store" },
        );

        if (cancelled) return;

        if (!response.ok) {
          setLessonError(true);
          return;
        }

        const result = (await response.json()) as {
          lesson?: PendingLesson | null;
          lessons?: PendingLesson[];
        };

        if (!cancelled) {
          setLessons(result.lessons ?? (result.lesson ? [result.lesson] : []));
          setLessonError(false);
        }
      } catch {
        // Mantém o último valor conhecido em vez de piscar vazio.
        if (!cancelled) setLessonError(true);
      } finally {
        if (!cancelled) setIsLessonLoading(false);
      }
    };

    setIsLessonLoading(true);
    void loadNextLessons();

    // O calendário muda enquanto a página está aberta; confere a cada minuto e
    // na volta para a aba.
    const intervalId = window.setInterval(() => {
      if (document.visibilityState === "visible") void loadNextLessons();
    }, 60_000);

    const refreshWhenVisible = () => {
      if (document.visibilityState === "visible") void loadNextLessons();
    };

    // Mudou o status para "P" no calendário? Atualiza na hora, sem reload.
    const unsubscribe = subscribeCalendarChanged(() => {
      if (document.visibilityState === "visible") void loadNextLessons();
    });

    window.addEventListener("focus", refreshWhenVisible);
    document.addEventListener("visibilitychange", refreshWhenVisible);

    return () => {
      cancelled = true;
      window.clearInterval(intervalId);
      unsubscribe();
      window.removeEventListener("focus", refreshWhenVisible);
      document.removeEventListener("visibilitychange", refreshWhenVisible);
    };
  }, [isTeacher, teacherId]);

  if (!isTeacher || lessonError || !now) return null;

  const today = getDateKey(now);
  const nowMinutes = nowMinutesInBrazil(now);

  return (
    <ul className={`grid gap-0.5 ${className}`} aria-live="polite">
      {isLessonLoading ? (
        <li className="text-gray-500">…</li>
      ) : lessons.length > 0 ? (
        lessons.map((lesson) => {
          const phase = lessonPhase(
            lesson.lessonDate,
            lesson.time,
            today,
            nowMinutes,
          );
          const styles = phaseStyles[phase] ?? phaseStyles.future;
          const lessonTime = formatLessonTime(lesson.time);
          const lessonDate =
            lesson.lessonDate !== today
              ? formatLessonDate(lesson.lessonDate)
              : null;
          const lessonDetails = [lessonDate, lessonTime].filter(Boolean);

          return (
            <li
              key={`${lesson.studentId}-${lesson.lessonDate}`}
              className="flex flex-wrap items-center justify-center gap-x-1.5"
            >
              <ClockAlertIcon
                aria-hidden="true"
                className={`size-4 shrink-0 ${styles.icon}`}
              />
              <span className={`font-semibold ${styles.name}`}>
                {lesson.name}
              </span>
              {lessonDetails.length > 0 && (
                <span
                  className={`whitespace-nowrap tabular-nums ${styles.details}`}
                >
                  ({lessonDetails.join(" · ")})
                </span>
              )}
            </li>
          );
        })
      ) : (
        <li className="text-gray-500">no pending lessons</li>
      )}
    </ul>
  );
};
