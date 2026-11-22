export type SignFamilyStyle = {
  /** Primary MTQ sign color (hex). */
  bg: string;
  /** Accessible text color on `bg`. */
  fg: string;
  /** Border color for subtle accents. */
  border: string;
  /** Geometric shape matching the sign family. */
  shape: "diamond" | "rect" | "plaque" | "octagon";
};

const FAMILIES: Record<string, SignFamilyStyle> = {
  DANGR: {
    bg: "#f2c100",
    fg: "#14171a",
    border: "#d4a800",
    shape: "diamond",
  },
  INDCT: {
    bg: "#006847",
    fg: "#ffffff",
    border: "#004f35",
    shape: "rect",
  },
  PANCX: {
    bg: "#004b8d",
    fg: "#ffffff",
    border: "#00396b",
    shape: "plaque",
  },
  PRESC: {
    bg: "#c8102e",
    fg: "#ffffff",
    border: "#9e0c24",
    shape: "octagon",
  },
  TRAVX: {
    bg: "#e85d04",
    fg: "#ffffff",
    border: "#c24b00",
    shape: "diamond",
  },
};

const FALLBACK: SignFamilyStyle = {
  bg: "#14171a",
  fg: "#ffffff",
  border: "#14171a",
  shape: "rect",
};

/** Returns the MTQ visual palette for a category code or `che` path. */
export function signFamilyStyle(catOrChe?: string): SignFamilyStyle {
  if (!catOrChe) return FALLBACK;
  const top = catOrChe.split("-")[0] ?? catOrChe;
  return FAMILIES[top] ?? FALLBACK;
}
