// Legenda dos status do calendário do aluno. Fica compartilhada para que o
// legend do Calendar e o mini calendário do topo usem exatamente as mesmas
// cores e siglas.

export type CalendarStatus = "P" | "OK" | "SC" | "TC" | "R" | "ROK" | "H";

export type CalendarStatusOption = {
  value: CalendarStatus;
  label: string;
  description?: string;
  color: string;
};

export const calendarStatusOptions: CalendarStatusOption[] = [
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

export const getCalendarStatusOption = (status: string) =>
  calendarStatusOptions.find((option) => option.value === status);

export const getCalendarStatusColor = (status: string) =>
  getCalendarStatusOption(status)?.color ?? "bg-gray-100 text-gray-700";
