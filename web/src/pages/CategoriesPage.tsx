import { Link } from "react-router-dom";
import { Seo } from "../components/Seo";
import { countForCategory, topCategories } from "../lib/catalog";
import { panneauxCount } from "../lib/format";
import { signFamilyStyle } from "../lib/signColors";
import type { CategoryNode } from "../lib/types";

export function CategoriesPage() {
  return (
    <div className="space-y-6">
      <Seo
        title="Catégories de panneaux de signalisation du Québec"
        description="Parcourez les catégories de signalisation routière du Québec : danger, prescription, travaux, indication et panonceaux selon la hiérarchie du répertoire RSR."
        path="/categories"
      />

      <header className="space-y-1.5 border-b border-rule pb-5">
        <p className="font-mono text-xs font-medium tracking-[0.14em] text-mtq-blue uppercase">
          Index du répertoire RSR
        </p>
        <h1 className="font-display text-3xl font-bold tracking-tight text-ink uppercase sm:text-4xl">
          Catégories de signalisation routière
        </h1>
        <p className="text-muted">
          Hiérarchie officielle des familles de panneaux du Québec (MTMD).
        </p>
      </header>

      <div className="space-y-4">
        {topCategories.map((cat) => (
          <TopCategoryCard key={cat.cat} node={cat} />
        ))}
      </div>
    </div>
  );
}

function TopCategoryCard({ node }: { node: CategoryNode }) {
  const count = countForCategory(node);
  const family = signFamilyStyle(node.cat);
  const flatChildren = node.children.filter((c) => c.children.length === 0);
  const nestedChildren = node.children.filter((c) => c.children.length > 0);

  return (
    <section
      className="rounded-[4px] border border-rule border-l-4 bg-white p-5"
      style={{ borderLeftColor: family.bg }}
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div className="flex flex-wrap items-baseline gap-2.5">
          <Link
            to={`/categorie/${node.slug}`}
            className="font-display text-2xl font-bold tracking-tight text-ink uppercase hover:text-mtq-blue"
          >
            {node.nameFr}
          </Link>
          <span className="font-mono text-xs tabular-nums text-muted">
            {panneauxCount(count)}
          </span>
        </div>
        <span className="rounded-[2px] border border-rule bg-paper px-2 py-0.5 font-mono text-[11px] font-semibold text-muted">
          {node.cat}
        </span>
      </div>

      {node.descriptionFr && (
        <p className="mt-1.5 max-w-3xl text-sm text-muted">{node.descriptionFr}</p>
      )}

      {node.children.length > 0 && (
        <div className="mt-4 space-y-3 border-t border-rule pt-4">
          {flatChildren.length > 0 && (
            <div className="grid gap-2.5 sm:grid-cols-3">
              {flatChildren.map((child) => (
                <Link
                  key={child.cat}
                  to={`/categorie/${child.slug}`}
                  className="flex items-baseline justify-between gap-2 rounded-[3px] border border-rule bg-paper/60 px-3 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-ink hover:bg-paper"
                >
                  <span>{child.nameFr}</span>
                  <span className="shrink-0 font-mono text-[11px] tabular-nums text-muted">
                    {countForCategory(child).toLocaleString("fr-CA")}
                  </span>
                </Link>
              ))}
            </div>
          )}

          {nestedChildren.length > 0 && (
            <div className="grid items-start gap-3 sm:grid-cols-2">
              {nestedChildren.map((child) => (
                <SubCategoryGroup key={child.cat} node={child} />
              ))}
            </div>
          )}
        </div>
      )}
    </section>
  );
}

function SubCategoryGroup({ node }: { node: CategoryNode }) {
  const count = countForCategory(node);

  return (
    <div className="rounded-[3px] border border-rule bg-paper/60 p-3">
      <div className="flex items-baseline justify-between gap-2">
        <Link
          to={`/categorie/${node.slug}`}
          className="text-sm font-semibold text-ink hover:text-mtq-blue hover:underline"
        >
          {node.nameFr}
        </Link>
        <span className="shrink-0 font-mono text-[11px] tabular-nums text-muted">
          {count.toLocaleString("fr-CA")}
        </span>
      </div>

      {node.children.length > 0 && (
        <ul className="mt-2 space-y-1 border-t border-rule/80 pt-2">
          {node.children.map((leaf) => {
            const leafCount = countForCategory(leaf);
            return (
              <li
                key={leaf.cat}
                className="flex items-baseline justify-between gap-2 text-xs"
              >
                <Link
                  to={`/categorie/${leaf.slug}`}
                  className="text-muted hover:text-ink hover:underline"
                >
                  {leaf.nameFr}
                </Link>
                <span className="shrink-0 font-mono text-[11px] tabular-nums text-muted">
                  {leafCount.toLocaleString("fr-CA")}
                </span>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
