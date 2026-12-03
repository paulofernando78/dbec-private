import type { ReactNode } from "react";

type PhoneticsProps = {
  children: ReactNode;
  className?: string;
};

export const Phonetics = ({
  children,
  className = "",
}: PhoneticsProps) => {
  return (
    <span
      className={`text-xl text-blue-500 ${className}`}
      style={{ fontFamily: '"Times New Roman", Times, serif' }}
    >
      {children}
    </span>
  );
};
