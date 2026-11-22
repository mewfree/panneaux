import { useId } from "react";

/** Écusson inspiré des panneaux d'autoroute du Québec. */
export function Logo({ className = "h-8 w-8" }: { className?: string }) {
  const clipId = useId();
  return (
    <svg
      className={className}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <defs>
        <clipPath id={clipId}>
          <path d="M5.5 4.5h21a1 1 0 0 1 1 1v10.8c0 6.2-4.6 10.6-11.5 12.7C9.1 26.9 4.5 22.5 4.5 16.3V5.5a1 1 0 0 1 1-1Z" />
        </clipPath>
      </defs>
      <path
        d="M5.5 3h21A2.5 2.5 0 0 1 29 5.5v10.8c0 7-5.2 12-13 14.3-7.8-2.3-13-7.3-13-14.3V5.5A2.5 2.5 0 0 1 5.5 3Z"
        fill="#ffffff"
      />
      <g clipPath={`url(#${clipId})`}>
        <rect x="4" y="4" width="24" height="7" fill="#c8102e" />
        <rect x="4" y="11" width="24" height="1.5" fill="#ffffff" />
        <rect x="4" y="12.5" width="24" height="17" fill="#004b8d" />
      </g>
      <path
        d="M16 15.2v9.2M11.8 19.2 16 15l4.2 4.2"
        stroke="#ffffff"
        strokeWidth="2.2"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
    </svg>
  );
}
