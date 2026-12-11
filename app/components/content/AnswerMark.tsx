import type { ReactNode } from "react";

type AnswerMarkedProps = {
  children: ReactNode;
  /** Número da pergunta, no mesmo marcador numerado da barra do player. */
  number?: number;
};

export const AnswerMark = ({ children, number }: AnswerMarkedProps) => {
  return (
    <mark className="my-[.1rem] rounded-lg bg-blue-300 px-[.3rem]">
      {number !== undefined && (
        <>
          <span className="sr-only">Question {number}: </span>
          <span
            aria-hidden="true"
            className="mr-1.5 inline-grid size-4 -translate-y-px place-items-center rounded-full bg-(--surface) align-middle text-[10px] font-bold leading-none text-slate-700 shadow-sm ring-1 ring-slate-300"
          >
            {number}
          </span>
        </>
      )}
      {children}
    </mark>
  );
};
