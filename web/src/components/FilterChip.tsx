import type { SignFamilyStyle } from "../lib/signColors";

type Props = {
  label: string;
  count?: number;
  active: boolean;
  onClick: () => void;
  family?: SignFamilyStyle;
  mono?: boolean;
};

export function FilterChip({ label, count, active, onClick, family, mono }: Props) {
  const activeStyle =
    active && family
      ? {
          backgroundColor: family.bg,
          color: family.fg,
          borderColor: family.border,
        }
      : undefined;

  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      style={activeStyle}
      className={[
        "inline-flex cursor-pointer items-center gap-2 rounded-[3px] border px-3 py-1.5 text-xs font-semibold transition-colors",
        mono ? "font-mono" : "",
        active
          ? family
            ? ""
            : "border-ink bg-ink text-white"
          : "border-rule bg-white text-ink hover:border-ink",
      ].join(" ")}
    >
      {family && !active && (
        <span
          aria-hidden
          style={{ backgroundColor: family.bg }}
          className={[
            "inline-block shrink-0",
            family.shape === "diamond"
              ? "h-2.5 w-2.5 rotate-45"
              : family.shape === "plaque"
                ? "h-2 w-3 rounded-[1px]"
                : "h-2.5 w-2.5 rounded-[1px]",
          ].join(" ")}
        />
      )}
      <span>{label}</span>
      {count != null && (
        <span
          className={[
            "font-mono text-[11px] tabular-nums",
            active ? "opacity-80" : "text-muted",
          ].join(" ")}
        >
          {count.toLocaleString("fr-CA")}
        </span>
      )}
    </button>
  );
}
