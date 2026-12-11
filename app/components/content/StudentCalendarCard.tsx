import { useEffect, useState } from "react";
import { useNavigate } from "react-router";

import { Button } from "@/components/ui/Button";
import { DateTimeCard } from "@/components/content/DateTimeCard";
import { IconAction } from "@/components/ui/IconAction";
import { useSession } from "@/hooks/useSession";
import { useDraggableScroll } from "@/utils/useDraggableScroll";
import { CALENDAR_CARD_OPEN_STORAGE_KEY } from "@/utils/session-storage";
import { subscribeCalendarChanged } from "@/utils/calendar-events";
import { getCalendarStatusOption } from "@/utils/calendar-status";
import { prefetchDashboard } from "@/utils/dashboard-cache";
import {
  CalendarDays,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Eye,
  GraduationCap,
} from "lucide-react";
import {
  offlineAvatarClasses,
  onlineAvatarClasses,
} from "@/utils/avatar-theme";
import {
  addDaysToKey,
  lessonPhase,
  nowMinutesInBrazil,
  weekdayOfKey,
  weekStartKey,
} from "../../../shared/school-calendar.mjs";

type PendingLesson = {
  studentId: string;
  name: string;
  time: string | null;
  lessonDate: string;
  status: string;
  lastSeenMs?: number;
};

type DayLesson = {
  key: string;
  studentId: string;
  name: string;
  time: string | null;
  statusLabel: string;
  statusColor: string;
  statusTitle: string;
  isPast: boolean;
  online: boolean;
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

// "15:00 - 16:00" → "15:00". O mini calendário já diz o dia; na coluna basta o
// horário de início.
const formatLessonTime = (time: string | null) =>
  time?.match(/\d{1,2}:\d{2}/)?.[0] ?? null;

// "2026-11-30" + "2026-12-04" → "Nov 30 – Dec 4".
const formatWeekRange = (startKey: string, endKey: string) => {
  const formatter = new Intl.DateTimeFormat("en-US", {
    timeZone: "UTC",
    month: "short",
    day: "numeric",
  });
  const start = new Date(`${startKey}T00:00:00Z`);
  const end = new Date(`${endKey}T00:00:00Z`);

  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) {
    return `${startKey} – ${endKey}`;
  }

  return `${formatter.format(start)} – ${formatter.format(end)}`;
};

// A segunda-feira da semana atual: sábado e domingo olham para a segunda
// seguinte, igual à API.
const currentWeekStart = () => {
  const today = getDateKey(new Date());

  return weekStartKey(today) ?? today;
};

// O cartão abre no primeiro login. Depois disso, o que o professor escolher
// (aberto ou fechado) fica gravado e vale nos próximos reloads. O logout limpa
// a preferência, então um novo login sempre começa aberto.
const readCalendarOpen = () => {
  if (typeof window === "undefined") return true;
  try {
    return (
      window.localStorage.getItem(CALENDAR_CARD_OPEN_STORAGE_KEY) !== "false"
    );
  } catch {
    return true;
  }
};

// Mini calendário da semana (MON–FRI) com as aulas de cada dia e o status
// marcado no calendário do aluno. Só o professor enxerga outros alunos; para o
// aluno o cartão não faz sentido.
export const StudentCalendarCard = ({
  className = "",
}: {
  className?: string;
}) => {
  const session = useSession();
  const navigate = useNavigate();
  const {
    ref: weekScrollRef,
    isDragging,
    events: dragEvents,
  } = useDraggableScroll();
  const isTeacher = session?.role === "teacher";
  const teacherId = session?.userId;
  const [now, setNow] = useState<Date | null>(null);
  const [weekOffset, setWeekOffset] = useState(0);
  const [weekStart, setWeekStart] = useState<string | null>(null);
  const [lessons, setLessons] = useState<PendingLesson[]>([]);
  const [isLessonLoading, setIsLessonLoading] = useState(true);
  const [lessonError, setLessonError] = useState(false);
  const [isCalendarOpen, setIsCalendarOpen] = useState(readCalendarOpen);

  // A cor muda sozinha quando o horário da aula chega; um tique por minuto
  // basta para o amarelo/vermelho acompanharem o relógio.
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
      setWeekStart(null);
      setLessons([]);
      setIsLessonLoading(false);
      setLessonError(false);
      return;
    }

    let cancelled = false;

    const loadWeek = async () => {
      try {
        const today = getDateKey(new Date());
        const targetWeek = addDaysToKey(currentWeekStart(), weekOffset * 7);
        const response = await fetch(
          `/api/next-lesson?today=${today}&weekStart=${targetWeek}`,
          { headers: { Accept: "application/json" }, cache: "no-store" },
        );

        if (cancelled) return;

        if (!response.ok) {
          setLessonError(true);
          return;
        }

        const result = (await response.json()) as {
          weekStart?: string | null;
          lessons?: PendingLesson[];
        };

        if (!cancelled) {
          setWeekStart(result.weekStart ?? null);
          setLessons(result.lessons ?? []);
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
    void loadWeek();

    // O calendário muda enquanto a página está aberta; confere a cada minuto e na volta para a aba.
    const intervalId = window.setInterval(() => {
      if (document.visibilityState === "visible") void loadWeek();
    }, 60_000);

    const refreshWhenVisible = () => {
      if (document.visibilityState === "visible") void loadWeek();
    };

    // Mudou o status para "P" no calendário? Atualiza na hora, sem reload.
    const unsubscribe = subscribeCalendarChanged(() => {
      if (document.visibilityState === "visible") void loadWeek();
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
  }, [isTeacher, teacherId, weekOffset]);

  if (!isTeacher || lessonError || !now) return null;

  // Abre o mesmo dashboard do aluno que o olho da lista de alunos abre.
  const openStudentDashboard = (studentId: string) => {
    prefetchDashboard(studentId);
    navigate(`/teacher/dashboard/${encodeURIComponent(studentId)}`);
  };

  const today = getDateKey(now);
  const nowMinutes = nowMinutesInBrazil(now);
  const nowMs = now.getTime();
  const days = weekStart
    ? Array.from({ length: 5 }, (_, index) => {
        const key = addDaysToKey(weekStart, index);

        return {
          key,
          label: weekdayOfKey(key),
          number: Number(key.slice(8, 10)),
          full: formatLessonDate(key),
        };
      })
    : [];

  // Agrupa por dia uma vez só. Aula já terminada continua na lista, só que
  // mais apagada.
  const lessonsByDay = new Map<string, DayLesson[]>();

  for (const lesson of lessons) {
    const status = getCalendarStatusOption(lesson.status);

    // Status fora da legenda (linhas antigas) não aparece.
    if (!status) continue;

    const phase = lessonPhase(
      lesson.lessonDate,
      lesson.time,
      today,
      nowMinutes,
    );

    const dayLessons = lessonsByDay.get(lesson.lessonDate) ?? [];
    dayLessons.push({
      key: `${lesson.studentId}-${lesson.lessonDate}`,
      studentId: lesson.studentId,
      name: lesson.name,
      time: formatLessonTime(lesson.time),
      statusLabel: status.label,
      statusColor: status.color,
      statusTitle: status.description ?? status.label,
      isPast: phase === "past",
      // Aluno online: mesma janela de 90s usada na lista de alunos.
      online: Boolean(lesson.lastSeenMs && nowMs - lesson.lastSeenMs < 90_000),
    });
    lessonsByDay.set(lesson.lessonDate, dayLessons);
  }

  const weekLabel = weekStart
    ? formatWeekRange(weekStart, addDaysToKey(weekStart, 4))
    : "";

  return (
    <details
      open={isCalendarOpen}
      onToggle={(event) => {
        const open = event.currentTarget.open;
        setIsCalendarOpen(open);
        try {
          window.localStorage.setItem(
            CALENDAR_CARD_OPEN_STORAGE_KEY,
            String(open),
          );
        } catch {
          // Sem storage o cartão apenas volta ao padrão aberto no próximo reload.
        }
      }}
      className={`group min-w-0 flex-1 ${className}`}
    >
      <summary className="flex cursor-pointer list-none flex-wrap items-center justify-between gap-2 marker:content-none max-[550px]:flex-col">
        {/* Date Time Card */}
        <div className="flex w-full items-center gap-2">
          <ChevronDown
            aria-hidden="true"
            className="size-4 shrink-0 text-gray-500 transition-transform group-open:rotate-180"
          />
          <DateTimeCard className="ml-auto max-[550px]:mt-2 mb-px" />
        </div>
      </summary>

      {/* Altura mínima fixa: semana vazia (ou carregando) não muda o tamanho do cartão e não empurra o conteúdo da página. */}
      <div className="flex flex-col mt-2 min-h-[333px]" aria-live="polite">
        <hr className="m-2 mb-4 text-gray-300" />

        {/* Navigation */}
        <div className="flex items-center gap-2 mb-4">
          <Button
            ariaLabel="Today"
            icon={<CalendarDays />}
            onClick={() => setWeekOffset(0)}
            disabled={weekOffset === 0}
          />
          <Button
            ariaLabel="Previous week"
            icon={<ChevronLeft />}
            onClick={() => setWeekOffset((offset) => offset - 1)}
          />
          <span className="min-w-30 text-center text-sm font-semibold whitespace-nowrap text-gray-600 tabular-nums dark:text-gray-300">
            {weekLabel}
          </span>
          <Button
            ariaLabel="Next week"
            icon={<ChevronRight />}
            onClick={() => setWeekOffset((offset) => offset + 1)}
          />
        </div>

        {isLessonLoading ? (
          <p className="text-center text-gray-500">…</p>
        ) : (
          <>
            <div
              ref={weekScrollRef}
              {...dragEvents}
              // Um clique no olho do aluno não deve virar arrasto da semana.
              onMouseDown={(event) => {
                if (
                  (event.target as HTMLElement).closest(
                    "button, a, input, select",
                  )
                ) {
                  return;
                }

                dragEvents.onMouseDown(event);
              }}
              className={`overflow-x-auto pb-1 ${
                isDragging ? "cursor-grabbing select-none" : "cursor-grab"
              }`}
            >
              <ul className="grid min-w-277 grid-cols-5 gap-2">
                {days.map((day) => {
                  const dayLessons = lessonsByDay.get(day.key) ?? [];
                  const isToday = day.key === today;

                  return (
                    <li
                      key={day.key}
                      className={`min-w-0 rounded-lg border bg-(--background) px-1.5 py-1 ${
                        isToday
                          ? "border-2 border-red-300 shadow-sm shadow-amber-600"
                          : "border-transparent"
                      }`}
                    >
                      <span
                        className={`mt-2 block text-center text-[.65rem] font-bold uppercase tracking-wide mb-4 ${
                          isToday
                            ? "text-gray-700 dark:text-gray-100"
                            : "text-gray-500"
                        }`}
                        title={day.full}
                      >
                        {day.label}
                        <span className="ml-1 font-normal tabular-nums opacity-70">
                          {day.number}
                        </span>
                      </span>

                      <ul className="grid gap-3">
                        {dayLessons.map((lesson) => (
                          <li
                            key={lesson.key}
                            className={`flex min-w-0 flex-col leading-tight mx-2 border-b border-gray-400 last:border-0 ${
                              lesson.isPast ? "opacity-60" : ""
                            }`}
                          >
                            <div className="flex items-center gap-2">
                              {/* eye button */}
                              <span
                                className="inline-flex shrink-0 self-start"
                                onMouseEnter={() =>
                                  prefetchDashboard(lesson.studentId)
                                }
                                onFocus={() =>
                                  prefetchDashboard(lesson.studentId)
                                }
                              >
                                <IconAction
                                  icon={<Eye />}
                                  label={`View ${lesson.name}`}
                                  onClick={() =>
                                    openStudentDashboard(lesson.studentId)
                                  }
                                />
                              </span>
                              <div className="min-w-0 flex-1">
                                {/* legend + time */}
                                <span className="flex items-center gap-1 mb-1">
                                  {/* legend */}
                                  <span
                                    className={`inline-flex h-4 w-7 shrink-0 items-center justify-center rounded-md text-[.6rem] font-bold leading-none ${lesson.statusColor}`}
                                    title={lesson.statusTitle}
                                  >
                                    {lesson.statusLabel}
                                  </span>

                                  {/* time */}
                                  <span className="text-[.7rem] font-semibold tabular-nums">
                                    {lesson.time ?? "—"}
                                  </span>
                                </span>

                                {/* cap + student  */}
                                <span
                                  className="flex w-full items-center gap-1 mb-3"
                                  title={lesson.name}
                                >
                                  {/* cap */}
                                  <span
                                    className={`flex size-5 shrink-0 items-center justify-center rounded-full ${
                                      lesson.online
                                        ? `${onlineAvatarClasses.student.container} ${onlineAvatarClasses.student.icon}`
                                        : `${offlineAvatarClasses.container} ${offlineAvatarClasses.icon}`
                                    }`}
                                    title={lesson.online ? "Online" : "Offline"}
                                    aria-label={
                                      lesson.online ? "Online" : "Offline"
                                    }
                                  >
                                    <GraduationCap
                                      className="size-3"
                                      aria-hidden="true"
                                    />
                                  </span>

                                  {/* student */}
                                  <span className="min-w-0 break-words text-center text-[.7rem] text-gray-600 dark:text-gray-300">
                                    {lesson.name}
                                  </span>
                                </span>
                              </div>
                            </div>
                          </li>
                        ))}
                      </ul>
                    </li>
                  );
                })}
              </ul>
            </div>

            {lessonsByDay.size === 0 && (
              <p className="mt-2 text-center text-sm text-gray-500">
                no lessons this week
              </p>
            )}
          </>
        )}
      </div>
    </details>
  );
};
