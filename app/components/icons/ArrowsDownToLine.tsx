import type { SVGProps } from "react";

/**
 * Ícone customizado do Lucide Studio (variação de `arrows-up-from-line` com as
 * setas apontando para baixo). Segue a API dos ícones do `lucide-react` para
 * herdar tamanho e traço quando usado dentro do `Button`.
 */
export function ArrowsDownToLine(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M14 14 17 17" />
      <path d="M17 17 20 14" />
      <path d="M17 17V3" />
      <path d="M4 14 7 17" />
      <path d="M4 21h16" />
      <path d="M7 17 10 14" />
      <path d="M7 17V3" />
    </svg>
  );
}
