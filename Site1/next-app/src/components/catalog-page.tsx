import { Catalog } from "@/components/catalog";
import type { Kind } from "@/lib/catalog";

export function CatalogPage({ heading, description, kind }: { heading: string; description: string; kind?: Kind }) {
  return (
    <div className="frame inner-page">
      <header className="page-heading">
        <h1>{heading}</h1>
        <p>{description}</p>
      </header>
      <Catalog kind={kind} />
    </div>
  );
}
