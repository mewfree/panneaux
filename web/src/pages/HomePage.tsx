import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { FilterChip } from "../components/FilterChip";
import { PanneauGrid } from "../components/PanneauGrid";
import { SearchBox } from "../components/SearchBox";
import { Seo } from "../components/Seo";
import { catalog, countForCategory, topCategories } from "../lib/catalog";
import { panneauxCount } from "../lib/format";
import { searchPanneaux } from "../lib/search";
import { DEFAULT_DESCRIPTION, websiteJsonLd } from "../lib/seo";
import { newShuffleSeed, shuffle } from "../lib/shuffle";
import { signFamilyStyle } from "../lib/signColors";

const PAGE_SIZE = 48;
const PREFIXES = ["P-", "D-", "T-", "I-", "Rte-", "Auto-"];
const WEBSITE_JSON_LD = websiteJsonLd();

export function HomePage() {
  const [params, setParams] = useSearchParams();
  const q = params.get("q") ?? "";
  const trimmedQ = q.trim();
  const catFilter = params.get("cat") ?? "";
  const prefix = params.get("prefix") ?? "";
  const randomOn = params.get("random") === "1";
  const seedParam = params.get("seed");
  const seed = seedParam ? Number(seedParam) : null;
  const [localQ, setLocalQ] = useState(q);
  const [visible, setVisible] = useState(PAGE_SIZE);
  const loadMoreRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setLocalQ(q);
  }, [q]);

  useEffect(() => {
    setVisible(PAGE_SIZE);
  }, [q, catFilter, prefix, randomOn, seed]);

  const results = useMemo(() => {
    const base = searchPanneaux(
      q,
      {
        cats: catFilter ? [catFilter] : undefined,
        codePrefix: prefix || undefined,
      },
      5000,
    );
    if (!randomOn) return base;
    return shuffle(base, seed != null && Number.isFinite(seed) ? seed : undefined);
  }, [q, catFilter, prefix, randomOn, seed]);

  const shown = results.slice(0, visible);
  const hasMore = visible < results.length;

  useEffect(() => {
    if (!hasMore) return;
    const el = loadMoreRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible((n) => Math.min(n + PAGE_SIZE, results.length));
        }
      },
      { rootMargin: "400px 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [hasMore, results.length, visible]);

  function update(next: Record<string, string | null>) {
    const p = new URLSearchParams(params);
    for (const [k, v] of Object.entries(next)) {
      if (v == null || v === "") p.delete(k);
      else p.set(k, v);
    }
    setParams(p, { replace: true });
  }

  function reshuffle() {
    update({ random: "1", seed: String(newShuffleSeed()) });
  }

  function disableRandom() {
    update({ random: null, seed: null });
  }

  const filtering = Boolean(trimmedQ || catFilter || prefix || randomOn);

  const seoTitle = trimmedQ
    ? `Recherche « ${trimmedQ} »`
    : catFilter
      ? `Panneaux · ${topCategories.find((c) => c.cat === catFilter)?.nameFr ?? catFilter}`
      : undefined;
  const seoDesc = trimmedQ
    ? `${results.length} panneau(x) pour « ${trimmedQ} » dans le répertoire de signalisation routière du Québec.`
    : DEFAULT_DESCRIPTION;

  return (
    <div className="space-y-6">
      <Seo
        title={seoTitle}
        description={seoDesc}
        path={q || catFilter || prefix || randomOn ? `/?${params.toString()}` : "/"}
        jsonLd={WEBSITE_JSON_LD}
      />

      <header className="space-y-5 border-b border-rule pb-6">
        <div className="space-y-1.5">
          <p className="font-mono text-xs font-medium tracking-[0.14em] text-mtq-blue uppercase">
            Répertoire visuel · Tome V
          </p>
          <h1 className="font-display text-3xl font-bold tracking-tight text-ink uppercase sm:text-4xl">
            Panneaux de signalisation du Québec
          </h1>
          <p className="max-w-2xl text-base text-muted">
            {catalog.count.toLocaleString("fr-CA")} dispositifs recensés : cherchez par
            code ou par nom (ex. P-70, arrêt, danger) ou filtrez par famille.
          </p>
        </div>

        <SearchBox
          value={localQ}
          onChange={(v) => {
            setLocalQ(v);
            update({ q: v });
          }}
          size="lg"
          autoFocus
          placeholder="Code, nom ou mot-clé (ex. P-70, vitesse, arrêt)…"
        />

        <div className="space-y-3">
          <div className="flex flex-wrap gap-2">
            <FilterChip
              active={!catFilter}
              onClick={() => update({ cat: null })}
              label="Tous"
              count={catalog.count}
            />
            {topCategories.map((c) => (
              <FilterChip
                key={c.cat}
                active={catFilter === c.cat}
                onClick={() => update({ cat: catFilter === c.cat ? null : c.cat })}
                label={c.nameFr}
                count={countForCategory(c)}
                family={signFamilyStyle(c.cat)}
              />
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2 border-t border-rule/80 pt-3">
            <span className="font-mono text-[11px] font-semibold tracking-wider text-muted uppercase">
              Préfixe
            </span>
            {PREFIXES.map((p) => (
              <FilterChip
                key={p}
                active={prefix === p}
                onClick={() => update({ prefix: prefix === p ? null : p })}
                label={p}
                mono
              />
            ))}
            <span className="mx-1 hidden h-4 w-px bg-rule sm:inline" aria-hidden />
            <FilterChip
              active={randomOn}
              onClick={() => (randomOn ? disableRandom() : reshuffle())}
              label="Aléatoire"
            />
            {randomOn && (
              <button
                type="button"
                onClick={reshuffle}
                className="cursor-pointer font-mono text-xs font-semibold text-mtq-blue underline decoration-mtq-blue/40 underline-offset-2 hover:decoration-mtq-blue"
              >
                Mélanger
              </button>
            )}
            {filtering && (
              <button
                type="button"
                className="ml-auto cursor-pointer font-mono text-xs font-semibold text-mtq-red underline decoration-mtq-red/40 underline-offset-2 hover:decoration-mtq-red"
                onClick={() => {
                  setLocalQ("");
                  setParams({}, { replace: true });
                }}
              >
                Réinitialiser
              </button>
            )}
          </div>
        </div>
      </header>

      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <p className="font-mono text-xs tabular-nums text-muted">
          <span className="font-semibold text-ink">{panneauxCount(results.length)}</span>
          {randomOn ? <span> · ordre aléatoire</span> : null}
          {trimmedQ ? (
            <>
              {" "}
              pour « <span className="font-semibold text-ink">{trimmedQ}</span> »
            </>
          ) : null}
          {shown.length < results.length ? (
            <span> · affichage de {shown.length.toLocaleString("fr-CA")}</span>
          ) : null}
        </p>
        <Link
          to="/categories"
          className="font-mono text-xs font-semibold text-mtq-blue underline decoration-mtq-blue/40 underline-offset-2 hover:decoration-mtq-blue"
        >
          Arborescence des catégories →
        </Link>
      </div>

      <PanneauGrid
        items={shown}
        emptyMessage="Aucun panneau ne correspond. Essayez un autre code ou mot-clé."
      />

      {hasMore && (
        <div ref={loadMoreRef} className="flex justify-center py-6" aria-hidden>
          <span className="font-mono text-xs text-muted">Chargement…</span>
        </div>
      )}
    </div>
  );
}
