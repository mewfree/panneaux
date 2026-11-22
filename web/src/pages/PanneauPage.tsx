import { Link, useParams } from "react-router-dom";
import { PanneauImage } from "../components/PanneauImage";
import { Seo } from "../components/Seo";
import {
  getBySlug,
  imageUrl,
  officialImageFallback,
  ogImageUrl,
  panneauPath,
  topCategoryOf,
} from "../lib/catalog";
import { panneauJsonLd } from "../lib/seo";
import { signFamilyStyle } from "../lib/signColors";
import { devisUrl } from "../lib/types";

export function PanneauPage() {
  const { codeSlug = "" } = useParams();
  const p = getBySlug(codeSlug);

  if (!p) {
    return (
      <div className="space-y-4 py-8">
        <Seo title="Panneau introuvable" path={`/panneau/${codeSlug}`} noindex />
        <h1 className="font-display text-3xl font-bold uppercase">
          Panneau introuvable
        </h1>
        <Link
          to="/"
          className="inline-block font-mono text-sm font-semibold text-mtq-blue underline decoration-mtq-blue/40 underline-offset-2 hover:decoration-mtq-blue"
        >
          ← Retour à l’exploration
        </Link>
      </div>
    );
  }

  const topCat = topCategoryOf(p);
  const topSlug = topCat?.slug;
  const family = signFamilyStyle(p.category.che);

  const facts: { label: string; value: string | number; mono?: boolean }[] = [
    { label: "Code", value: p.code, mono: true },
    { label: "Identifiant RSR", value: p.cid, mono: true },
    { label: "Devis technique", value: p.hasDevis ? "Disponible" : "Non disponible" },
    ...(p.tomeV ? [{ label: "Tome V", value: p.tomeV, mono: true }] : []),
    ...(p.usage ? [{ label: "Usage", value: p.usage }] : []),
    ...(p.couleur ? [{ label: "Couleur", value: p.couleur }] : []),
    ...(p.pellicule ? [{ label: "Pellicule", value: p.pellicule }] : []),
  ];

  const path = panneauPath(p);
  const og = ogImageUrl(p);
  const description =
    p.descriptionFr ||
    `Panneau de signalisation ${p.code} (${p.nameFr}). Signalisation routière du Québec (${p.category.pathFr.join(", ")}).`;

  return (
    <article className="space-y-6">
      <Seo
        title={`${p.code} · ${p.nameFr}`}
        description={description.slice(0, 300)}
        path={path}
        image={og}
        type="article"
        jsonLd={panneauJsonLd({
          code: p.code,
          nameFr: p.nameFr,
          descriptionFr: p.descriptionFr,
          path,
          image: og,
          categoryPath: p.category.pathFr,
        })}
      />

      <nav className="flex flex-wrap items-center gap-1.5 font-mono text-xs text-muted" aria-label="Fil d'Ariane">
        <Link to="/" className="hover:text-ink hover:underline">
          Accueil
        </Link>
        <span>/</span>
        {topSlug && (
          <>
            <Link to={`/categorie/${topSlug}`} className="hover:text-ink hover:underline">
              {p.category.pathFr[0]}
            </Link>
            <span>/</span>
          </>
        )}
        <span className="font-semibold text-ink">{p.code}</span>
      </nav>

      <div className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="overflow-hidden rounded-[4px] border-2 border-ink bg-white">
            <div
              className="h-1.5 w-full"
              style={{ backgroundColor: family.bg }}
              aria-hidden
            />
            <div className="specimen-grid relative flex aspect-square items-center justify-center p-8 sm:p-10">
              <span
                aria-hidden
                className="pointer-events-none absolute top-3 left-3 h-3 w-3 border-t-2 border-l-2 border-ink/25"
              />
              <span
                aria-hidden
                className="pointer-events-none absolute top-3 right-3 h-3 w-3 border-t-2 border-r-2 border-ink/25"
              />
              <span
                aria-hidden
                className="pointer-events-none absolute bottom-3 left-3 h-3 w-3 border-b-2 border-l-2 border-ink/25"
              />
              <span
                aria-hidden
                className="pointer-events-none absolute right-3 bottom-3 h-3 w-3 border-r-2 border-b-2 border-ink/25"
              />
              <PanneauImage
                src={imageUrl(p)}
                fallbackSrc={officialImageFallback(p)}
                alt={`${p.code} : ${p.nameFr}`}
                className="max-h-72 max-w-full object-contain"
              />
            </div>
            <div className="flex items-center justify-between border-t border-rule bg-paper px-4 py-2 font-mono text-[11px] text-muted">
              <span>RSR #{p.cid}</span>
              <span>{p.tomeV ? `Tome V · ${p.tomeV}` : p.category.cat}</span>
            </div>
          </div>
        </div>

        <div className="space-y-6 lg:col-span-7">
          <div className="space-y-2.5 border-b border-rule pb-5">
            <div className="flex flex-wrap items-center gap-2">
              <span
                style={{ backgroundColor: family.bg, color: family.fg }}
                className="inline-block rounded-[2px] px-2 py-0.5 font-mono text-[11px] font-semibold tracking-wider uppercase"
              >
                {p.category.pathFr[0] ?? p.category.cat}
              </span>
              <span className="font-mono text-sm font-semibold text-mtq-blue">
                {p.code}
              </span>
            </div>
            <h1 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              {p.nameFr}
            </h1>
            <p className="font-mono text-xs text-muted">
              {p.category.pathFr.join(" / ")}
            </p>
          </div>

          {p.descriptionFr && (
            <div className="space-y-1.5 border-l-2 border-mtq-blue pl-4">
              <h2 className="font-mono text-xs font-semibold tracking-wider text-muted uppercase">
                Description
              </h2>
              <p className="leading-relaxed text-ink">{p.descriptionFr}</p>
            </div>
          )}

          <div className="space-y-2">
            <h2 className="font-mono text-xs font-semibold tracking-wider text-muted uppercase">
              Fiche technique
            </h2>
            <dl className="grid grid-cols-1 gap-px border border-rule bg-rule sm:grid-cols-2">
              {facts.map((f, i) => {
                const spanFull = facts.length % 2 === 1 && i === facts.length - 1;
                return (
                  <div
                    key={f.label}
                    className={[
                      "bg-white px-4 py-3",
                      spanFull ? "sm:col-span-2" : "",
                    ].join(" ")}
                  >
                    <dt className="font-mono text-[11px] tracking-wider text-muted uppercase">
                      {f.label}
                    </dt>
                    <dd
                      className={[
                        "mt-0.5 text-sm font-semibold text-ink",
                        f.mono ? "font-mono tabular-nums" : "",
                      ].join(" ")}
                    >
                      {f.value}
                    </dd>
                  </div>
                );
              })}
            </dl>
          </div>

          {p.hasDevis && (
            <div className="pt-1">
              <a
                href={devisUrl(p.cid)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-[4px] border-2 border-ink bg-ink px-5 py-2.5 font-mono text-xs font-semibold tracking-wide text-white uppercase transition-[background-color,box-shadow,transform] hover:-translate-x-px hover:-translate-y-px hover:bg-mtq-blue hover:border-mtq-blue hover:shadow-[3px_3px_0_0_#14171a]"
              >
                <span>Devis technique (PDF)</span>
                <span aria-hidden>↗</span>
              </a>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
