import { Link, Navigate, Route, Routes, useSearchParams } from "react-router-dom";
import { Layout } from "./components/Layout";
import { Seo } from "./components/Seo";
import { CategoriesPage } from "./pages/CategoriesPage";
import { CategoryPage } from "./pages/CategoryPage";
import { HomePage } from "./pages/HomePage";
import { PanneauPage } from "./pages/PanneauPage";

export function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="recherche" element={<RechercheRedirect />} />
        <Route path="categories" element={<CategoriesPage />} />
        <Route path="categorie/:slug" element={<CategoryPage />} />
        <Route path="panneau/:codeSlug" element={<PanneauPage />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

function RechercheRedirect() {
  const [params] = useSearchParams();
  const qs = params.toString();
  return <Navigate to={qs ? `/?${qs}` : "/"} replace />;
}

function NotFound() {
  return (
    <div className="space-y-3 py-16 text-center">
      <Seo title="Page introuvable" path="/404" noindex />
      <p className="font-mono text-xs font-semibold tracking-widest text-mtq-red uppercase">
        Erreur 404
      </p>
      <h1 className="font-display text-3xl font-bold uppercase">Page introuvable</h1>
      <p className="text-muted">Cette adresse ne correspond à aucune page.</p>
      <Link
        to="/"
        className="inline-block font-mono text-sm font-semibold text-mtq-blue underline decoration-mtq-blue/40 underline-offset-2 hover:decoration-mtq-blue"
      >
        ← Retour à l’exploration
      </Link>
    </div>
  );
}
