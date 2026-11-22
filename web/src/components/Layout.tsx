import { Link, NavLink, Outlet } from "react-router-dom";
import { catalog } from "../lib/catalog";
import { Logo } from "./Logo";

const navClass = ({ isActive }: { isActive: boolean }) =>
  [
    "rounded-[3px] px-3.5 py-1.5 text-sm font-semibold tracking-wide transition-colors",
    isActive
      ? "bg-white text-mtq-blue"
      : "text-white/90 hover:bg-mtq-blue-dark hover:text-white",
  ].join(" ");

export function Layout() {
  return (
    <div className="flex min-h-dvh flex-col bg-paper text-ink">
      <header className="sticky top-0 z-40 border-b-2 border-mtq-blue-dark bg-mtq-blue text-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <Link to="/" className="group flex items-center gap-3">
            <Logo className="h-9 w-9 shrink-0 transition-transform group-hover:scale-[1.03]" />
            <div className="flex flex-col leading-none">
              <span className="font-display text-2xl font-bold tracking-wide uppercase">
                Panneaux <span className="text-sky-200">QC</span>
              </span>
              <span className="hidden font-mono text-[10px] tracking-[0.14em] text-sky-100/85 uppercase sm:block">
                Signalisation du Québec
              </span>
            </div>
          </Link>

          <div className="flex items-center gap-4">
            <nav className="flex items-center gap-1.5" aria-label="Navigation principale">
              <NavLink to="/" end className={navClass}>
                Explorer
              </NavLink>
              <NavLink to="/categories" className={navClass}>
                Catégories
              </NavLink>
            </nav>
            <span className="hidden border-l border-white/25 pl-4 font-mono text-xs tabular-nums text-sky-100 md:inline">
              {catalog.count.toLocaleString("fr-CA")} dispositifs
            </span>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 sm:py-8">
        <Outlet />
      </main>

      <footer className="mt-8 border-t-2 border-ink bg-specimen">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-6 text-sm text-muted sm:flex-row sm:items-end sm:justify-between sm:px-6">
          <p className="max-w-2xl leading-relaxed">
            <strong className="font-semibold text-ink">Répertoire non officiel.</strong>{" "}
            Données issues du{" "}
            <a
              className="font-medium text-mtq-blue underline decoration-mtq-blue/40 underline-offset-2 hover:decoration-mtq-blue"
              href="https://www.rsr.transports.gouv.qc.ca/"
              rel="noopener noreferrer"
              target="_blank"
            >
              Répertoire des dispositifs de signalisation routière
            </a>{" "}
            (MTMD). Pour toute référence réglementaire, consultez le site officiel et le
            Tome V.
          </p>
          <p className="shrink-0 font-mono text-xs tabular-nums text-muted">
            {catalog.count.toLocaleString("fr-CA")} panneaux · MAJ{" "}
            {new Date(catalog.scrapedAt).toLocaleDateString("fr-CA")}
          </p>
        </div>
      </footer>
    </div>
  );
}
