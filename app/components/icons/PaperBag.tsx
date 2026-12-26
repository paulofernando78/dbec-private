import type { SVGProps } from "react";

/**
 * Ícone customizado do Lucide Studio (variação de `paper-bag`): sacola alta de
 * ombros arredondados, usada como bag / trocar peças. Segue a API dos ícones do
 * `lucide-react` para herdar tamanho e traço dentro do `Button`.
 */
export function PaperBag(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M19 21A2 2 0 0 0 21 19" />
      <path d="M21 19V14" />
      <path d="M3 19A2 2 0 0 0 5 21" />
      <path d="M5 21H19" />
      <path d="M21 14C21 7 18.364 4.152 17 3" />
      <path d="M7 3C5.636 4.152 3 7 3 14" />
      <path d="M7 3H17" />
    </svg>
  );
}
