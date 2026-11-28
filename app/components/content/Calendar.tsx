import { Card } from "@/components/ui/Card";
import { useDraggableScroll } from "@/utils/useDraggableScroll";
import { useState } from "react";
import { Checkbox } from "@/components/ui/Checkbox";
import { CalendarNotes } from "@/components/content/CalendarNotes";
import { isHoliday } from "../../../shared/school-calendar.mjs";

const statusOptions = [
  {
    value: "...",
    label: "...",
    color: "bg-gray-300 border border-gray-400 text-gray-500",
  },
  {
    value: "P",
    label: "P",
    description: "Pending",
    color: "bg-gray-400 border border-gray-500 text-white",
  },
  {
    value: "OK",
    label: "OK",
    description: "Okay",
    color: "bg-green-400 border border-green-600 text-white",
  },
  {
    value: "SC",
    label: "SC",
    description: "Student canceled",
    color: "bg-red-400 border border-red-600 text-white",
  },
  {
    value: "TC",
    label: "TC",
    description: "Teacher canceled",
    color: "bg-red-400 border border-red-600 text-white",
  },
  {
    value: "R",
    label: "R",
    description: "Replacement",
    color: "bg-yellow-400 border border-yellow-600 text-white",
  },
  {
    value: "ROK",
    label: "ROK",
    description: "Replacement OK",
    color: "bg-green-400 border border-green-700 text-white",
  },
  {
    value: "H",
    label: "H",
    description: "Holiday",
    color: "bg-purple-400 border border-purple-600 text-white",
  },
];

const getStatusColor = (status: string) =>
  statusOptions.find((option) => option.value === status)?.color ??
  "bg-gray-100 text-gray-700";

const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const getDateKey = (year: number, monthIndex: number, day: number) =>
  `${year}-${String(monthIndex + 1).padStart(2, "0")}-${String(day).padStart(
    2,
    "0",
  )}`;

const getDatesInMonth = (year: number, monthIndex: number) => {
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();

  return Array.from({ length: daysInMonth }, (_, index) => {
    const day = index + 1;
    const date = new Date(year, monthIndex, day);
    const weekday = date.getDay();

    return {
      day,
      weekday: weekdays[weekday],
      status: isHoliday(getDateKey(year, monthIndex, day)) ? "H" : "...",
    };
  });
};

const calendarMonths = months.map((month, index) => ({
  month,
  dates: getDatesInMonth(2026, index),
}));

type CalendarStatusMap = Record<string, string>;

//! SELECT
const StatusSelect = ({
  status,
  onStatusChange,
  disabled,
}: {
  status: string;
  onStatusChange: (nextStatus: string) => void;
  disabled: boolean;
}) => {
  return (
    <select
      value={status}
      onChange={(event) => onStatusChange(event.target.value)}
      disabled={disabled}
      className={`
        w-full
        h-6
        rounded-lg
        p-[.1rem]
        text-sm
        ${getStatusColor(status)}
      `}
    >
      {statusOptions.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
};

type CalendarProps = {
  studentId?: string;
  schedule?: string | null;
  statuses?: CalendarStatusMap;
  replacementDates?: Record<string, string>;
  readOnly?: boolean;
  onStatusChange?: (lessonDate: string, status: string) => void;
  onReplacementDateChange?: (
    lessonDate: string,
    replacementDate: string,
  ) => void;
};

export const Calendar = ({
  studentId,
  schedule,
  statuses = {},
  replacementDates = {},
  readOnly = false,
  onStatusChange,
  onReplacementDateChange,
}: CalendarProps) => {
  const { ref: scrollRef, isDragging, events } = useDraggableScroll();
  const [showAllDates, setShowAllDates] = useState(false);
  const scheduledWeekdays = new Set(
    schedule?.split("/").map((day) => day.trim()) ?? [],
  );

  return (
    <>
      {studentId && (
        <CalendarNotes
          key={studentId}
          studentId={studentId}
          readOnly={readOnly}
        />
      )}
      <Card title="Legend" className="max-[420px]:[contain:inline-size] p-0!">
        <Card className="bg-(--background) max-[420px]:overflow-x-auto">
          <ul
            className="
            grid
            grid-cols-3
            max-[1020px]:grid-cols-2
            max-[920px]:grid-cols-3
            max-[600px]:grid-cols-2
            max-[420px]:min-w-80
            gap-2
            "
          >
            {statusOptions
              .filter((options) => options.value !== "...")
              .map((option) => (
                <li
                  key={option.value}
                  className="
                  flex
                  items-center
                  gap-2
                  min-w-0 text-[.7rem]
                  "
                >
                  <span
                    className={`
                    inline-flex
                    shrink-0
                    items-center
                    justify-center
                    w-9
                    h-6
                    rounded-lg
                    ${option.color}
                `}
                  >
                    {option.label}
                  </span>
                  <span className="[@media(max-width:420px)]:whitespace-nowrap">
                    {option.description}
                  </span>
                </li>
              ))}
          </ul>
        </Card>
      </Card>

      <Card
        title="Calendar"
        className="mt-4 w-full min-w-0 overflow-hidden [contain:inline-size] p-0!"
      >
        {!showAllDates && scheduledWeekdays.size === 0 && (
          <p className="text-sm text-gray-500">
            Selecione os dias no Schedule para exibir as datas das aulas.
          </p>
        )}
        <div className="mb-4 flex items-center gap-2">
          <Checkbox
            checked={showAllDates}
            onCheckedChange={setShowAllDates}
            ariaLabel="Mostrar todas as datas"
          />
          <span>Show all dates</span>
        </div>
        <div
          ref={scrollRef}
          {...events} // Isso injeta automaticamente o onMouseDown, onMouseUp, etc.
          className={`
            w-full
            min-w-0
            max-w-full
            overflow-x-auto
            pb-2
            ${isDragging ? "cursor-grabbing select-none" : "cursor-grab"}
          `}
        >
          <div
            className="
            flex
            w-max
            min-w-full
            gap-4
            items-stretch"
          >
            {calendarMonths.map(({ month, dates }) => {
              const monthIndex = months.indexOf(month);
              const lessonStatus = (day: number, fallback: string) =>
                statuses[getDateKey(2026, monthIndex, day)] ?? fallback;
              // Mostra os dias do schedule e também qualquer data com status
              // salvo (ex.: uma aula de um schedule anterior ou uma reposição).
              // Assim o Total sempre corresponde às linhas verdes do mês.
              const visibleDates = dates.filter(({ day, weekday }) => {
                if (showAllDates || scheduledWeekdays.has(weekday)) return true;

                const savedStatus = statuses[getDateKey(2026, monthIndex, day)];

                return savedStatus !== undefined && savedStatus !== "...";
              });
              const totalClasses = visibleDates.filter(({ day, status }) => {
                const currentStatus = lessonStatus(day, status);

                return currentStatus === "OK" || currentStatus === "ROK";
              }).length;

              return (
                <Card
                  key={month}
                  title={month}
                  className="w-max! shrink-0 bg-(--background)"
                >
                  <p
                    className="
                  mb-2
                  font-bold"
                    title="OK + ROK lessons shown in this month"
                  >
                    Total: <span className="font-normal">{totalClasses}</span>
                  </p>

                  <ol className="space-y-1">
                    {visibleDates.map(({ day, weekday, status }, index) => {
                      const lessonDate = getDateKey(2026, monthIndex, day);
                      const currentStatus = lessonStatus(day, status);

                      return (
                        <li
                          key={`${month}-${day}`}
                          className="flex items-center gap-1"
                        >
                          <span className="w-[1.35rem] shrink-0">
                            {index + 1}.
                          </span>
                          <div className="w-14 shrink-0">
                            <StatusSelect
                              status={currentStatus}
                              disabled={readOnly}
                              onStatusChange={(nextStatus) =>
                                onStatusChange?.(lessonDate, nextStatus)
                              }
                            />
                          </div>
                          <span className="shrink-0 whitespace-nowrap">
                            &bull; {weekday} {day}
                          </span>
                          {(currentStatus === "R" ||
                            currentStatus === "ROK") && (
                            <input
                              type="text"
                              aria-label={`Replacement date for ${month} ${day}`}
                              maxLength={30}
                              value={replacementDates[lessonDate] ?? ""}
                              disabled={readOnly}
                              onMouseDown={(event) => event.stopPropagation()}
                              onChange={(event) =>
                                onReplacementDateChange?.(
                                  lessonDate,
                                  event.target.value,
                                )
                              }
                              className="ml-1 px-[.4rem] w-[3.8rem] min-w-0 h-6 text-xs rounded-lg border border-gray-300 bg-(--surface) disabled:opacity-100"
                            />
                          )}
                        </li>
                      );
                    })}
                  </ol>
                </Card>
              );
            })}
          </div>
        </div>
      </Card>
    </>
  );
};
