import { useEffect, useId, useRef } from "react";

type Props = {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  autoFocus?: boolean;
  size?: "lg" | "md";
};

export function SearchBox({
  value,
  onChange,
  placeholder = "Code, nom ou mot-clé…",
  autoFocus,
  size = "md",
}: Props) {
  const id = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const pad = size === "lg" ? "py-3.5 text-base sm:text-lg" : "py-2.5 text-base";

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key !== "/" || e.metaKey || e.ctrlKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable)
      ) {
        return;
      }
      e.preventDefault();
      inputRef.current?.focus();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <div className="relative w-full">
      <label htmlFor={id} className="sr-only">
        Rechercher un panneau
      </label>
      <span
        className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-muted"
        aria-hidden
      >
        <svg
          width="19"
          height="19"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="M20 20l-3.5-3.5" />
        </svg>
      </span>
      <input
        ref={inputRef}
        id={id}
        type="text"
        inputMode="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        autoFocus={autoFocus}
        autoComplete="off"
        spellCheck={false}
        className={[
          "w-full rounded-[4px] border-2 border-ink bg-white text-ink",
          "placeholder:text-muted/70",
          "focus:border-mtq-blue focus:shadow-[3px_3px_0_0_#004b8d] focus:outline-none focus-visible:outline-none",
          "pl-11 pr-12 transition-shadow",
          pad,
        ].join(" ")}
      />
      {value ? (
        <button
          type="button"
          onClick={() => {
            onChange("");
            inputRef.current?.focus();
          }}
          aria-label="Effacer la recherche"
          className="absolute inset-y-0 right-0 flex cursor-pointer items-center px-3.5 text-muted hover:text-ink"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
          >
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      ) : (
        <kbd
          aria-hidden
          className="pointer-events-none absolute top-1/2 right-3.5 hidden -translate-y-1/2 rounded-[3px] border border-rule bg-paper px-1.5 py-0.5 font-mono text-xs text-muted sm:inline-block"
        >
          /
        </kbd>
      )}
    </div>
  );
}
