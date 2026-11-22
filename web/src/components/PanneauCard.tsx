import { memo } from "react";
import { Link } from "react-router-dom";
import { imageUrl, officialImageFallback, panneauPath } from "../lib/catalog";
import { signFamilyStyle } from "../lib/signColors";
import type { Panneau } from "../lib/types";
import { PanneauImage } from "./PanneauImage";

type Props = {
  panneau: Panneau;
};

export const PanneauCard = memo(function PanneauCard({ panneau }: Props) {
  const family = signFamilyStyle(panneau.category.che);

  return (
    <Link
      to={panneauPath(panneau)}
      className="group flex h-full flex-col overflow-hidden rounded-[4px] border border-rule bg-white transition-[border-color,box-shadow,transform] duration-150 hover:-translate-x-px hover:-translate-y-px hover:border-ink hover:shadow-[3px_3px_0_0_#14171a]"
    >
      <div
        className="h-1 w-full shrink-0"
        style={{ backgroundColor: family.bg }}
        aria-hidden
      />
      <div className="specimen-grid flex aspect-square items-center justify-center p-4">
        <PanneauImage
          src={imageUrl(panneau)}
          fallbackSrc={officialImageFallback(panneau)}
          alt={panneau.nameFr}
          className="max-h-full max-w-full object-contain transition-transform duration-150 group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex flex-1 flex-col gap-1 border-t border-rule p-3">
        <span className="font-mono text-xs font-semibold tracking-tight text-mtq-blue">
          {panneau.code}
        </span>
        <span className="line-clamp-2 text-sm font-semibold leading-snug text-ink">
          {panneau.nameFr}
        </span>
        <span className="mt-auto pt-1.5 text-xs text-muted">
          {panneau.category.pathFr.join(" / ")}
        </span>
      </div>
    </Link>
  );
});
