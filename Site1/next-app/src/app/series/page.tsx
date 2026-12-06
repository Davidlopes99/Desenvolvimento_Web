import { CatalogPage } from "@/components/catalog-page";
export const metadata = { title: "Séries" };
export default function Page() {
  return <CatalogPage heading="Séries" description="Histórias para acompanhar episódio a episódio." kind="serie" />;
}
