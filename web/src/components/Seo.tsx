import { useEffect } from "react";
import { applySeo, type SeoInput } from "../lib/seo";

/** Met à jour les balises SEO à chaque changement de page. */
export function Seo(props: SeoInput) {
  useEffect(() => {
    applySeo(props);
  }, [
    props.title,
    props.description,
    props.path,
    props.image,
    props.type,
    props.noindex,
    JSON.stringify(props.jsonLd ?? null),
  ]);

  return null;
}
