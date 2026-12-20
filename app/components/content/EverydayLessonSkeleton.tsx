import { Surface } from "@/components/ui/Surface";
const pulse = "animate-pulse rounded-md bg-slate-200 dark:bg-slate-700";

/** Placeholder para uma etapa da lesson que ainda não tem conteúdo. */
export function EverydayLessonSkeleton({
  id,
  title,
}: {
  id: string;
  title: string;
}) {
  const headingId = `${id}-heading`;

  return (
    <Surface
      as="section"
      id={id}
      aria-labelledby={headingId}
      className="scroll-mt-4"
    >
      <h2 id={headingId} className="mb-4 text-2xl font-black">
        {title}
      </h2>
      <div
        aria-hidden="true"
        className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
      >
        {[0, 1, 2].map((item) => (
          <div key={item} className="rounded-xl bg-(--white) p-3">
            <div className={`${pulse} mb-3 aspect-video w-full`} />
            <div className={`${pulse} mb-2 h-3 w-4/5`} />
            <div className={`${pulse} h-3 w-3/5`} />
          </div>
        ))}
      </div>
    </Surface>
  );
}

/** Espaço reservado para uma ilustração ainda indisponível. */
export function EverydayImageSkeleton() {
  return (
    <div
      aria-hidden="true"
      className={`${pulse} aspect-square w-full`}
    />
  );
}
