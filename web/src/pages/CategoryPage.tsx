import { Link, useParams } from "react-router-dom";
import { PanneauGrid } from "../components/PanneauGrid";
import { Seo } from "../components/Seo";
import {
  countForCategory,
  findCategoryBySlug,
  findParentCategory,
  panneauxInCategory,
} from "../lib/catalog";
import { panneauxCount } from "../lib/format";
import { signFamilyStyle } from "../lib/signColors";

export function CategoryPage() {
  const { slug = "" } = useParams();
  const node = findCategoryBySlug(slug);

  if (!node) {
    return (
      <div className="space-y-4 py-8">
        <Seo title="Catégorie introuvable" path={`/categorie/${slug}`} noindex />
        <h1 className="font-display text-3xl font-bold uppercase">
          Catégorie introuvable
        </h1>
        <Link
          to="/categories"
          className="inline-block font-mono text-sm font-semibold text-mtq-blue underline decoration-mtq-blue/40 underline-offset-2 hover:decoration-mtq-blue"
        >
          ← Retour aux catégories
        </Link>
      </div>
    );
  }

  const items = panneauxInCategory(node);
  const parent = findParentCategory(node);
  const family = signFamilyStyle(node.che);
  const desc =
    node.descriptionFr ||
    `Panneaux de signalisation « ${node.nameFr} » au Québec (${items.length} dispositifs).`;

  return (
    <div className="space-y-6">
      <Seo
        title={`${node.nameFr} · Panneaux de signalisation Québec`}
        description={desc}
        path={`/categorie/${node.slug}`}
      />

      <nav
        className="flex flex-wrap items-center gap-1.5 font-mono text-xs text-muted"
        aria-label="Fil d'Ariane"
      >
        <Link to="/categories" className="hover:text-ink hover:underline">
          Catégories
        </Link>
        {parent && (
          <>
            <span>/</span>
            <Link to={`/categorie/${parent.slug}`} className="hover:text-ink hover:underline">
              {parent.nameFr}
            </Link>
          </>
        )}
        <span>/</span>
        <span className="font-semibold text-ink">{node.nameFr}</span>
      </nav>

      <header
        className="space-y-2 rounded-[4px] border border-rule border-l-4 bg-white p-5"
        style={{ borderLeftColor: family.bg }}
      >
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h1 className="font-display text-3xl font-bold tracking-tight text-ink uppercase">
            {node.nameFr}
          </h1>
          <span className="rounded-[2px] border border-rule bg-paper px-2 py-0.5 font-mono text-[11px] font-semibold text-muted">
            {node.cat}
          </span>
        </div>
        {node.descriptionFr && <p className="text-muted">{node.descriptionFr}</p>}
        <p className="font-mono text-xs font-semibold tabular-nums text-mtq-blue">
          {panneauxCount(items.length)}
        </p>
      </header>

      {node.children.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {node.children.map((child) => (
            <Link
              key={child.cat}
              to={`/categorie/${child.slug}`}
              className="inline-flex items-center gap-2 rounded-[3px] border border-rule bg-white px-3 py-1.5 text-xs font-semibold text-ink transition-colors hover:border-ink"
            >
              <span>{child.nameFr}</span>
              <span className="font-mono text-[11px] tabular-nums text-muted">
                {countForCategory(child).toLocaleString("fr-CA")}
              </span>
            </Link>
          ))}
        </div>
      )}

      <PanneauGrid
        items={items}
        emptyMessage="Aucun panneau dans cette catégorie."
      />
    </div>
  );
}
