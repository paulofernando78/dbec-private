import { useEffect, useState } from "react";

interface DateTimeCardProps {
  className?: string
}

export const DateTimeCard = ({ className }: DateTimeCardProps) => {
  const [now, setNow] = useState<Date | null>(null);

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

  if (!now) return null;

  const fullDate = new Intl.DateTimeFormat("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  }).format(now);
  const fullTime = new Intl.DateTimeFormat("en-US", {
    timeStyle: "short",
  }).format(now);

  return (
    <div
      className={`flex flex-col items-end justify-end text-end text-sm ${className ?? ""}`}
    >
      <time dateTime={now.toISOString()} className="font-bold">{fullDate}</time>
      <time dateTime={now.toISOString()} className="tabular-nums font-bold">{fullTime}</time>
    </div>
  );
};
