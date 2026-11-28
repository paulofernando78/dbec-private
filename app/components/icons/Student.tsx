import type { SVGProps } from "react";

export function Student(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width="24"
      height="24"
      fill="currentColor"
      stroke="currentColor"
      strokeWidth="0.4"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M12,21L5,17.2v-6L1,9L12,3L23,9v8H21V10.1l-2,1.1v6L12,21Zm0-8.3L18.85,9L12,5.3L5.15,9L12,12.7Zm0,6.03l5-2.7V12.25L12,15L7,12.25v3.77l5,2.7Zm0-6.03Zm0,2.25Zm0,0Z" />
    </svg>
  );
}
