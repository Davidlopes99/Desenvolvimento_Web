import { CatalogPage } from "@/components/catalog-page";
export const metadata = { title: "Filmes" };
export default function Page() {
  return <CatalogPage heading="Filmes" description="Histórias completas em uma sessão." kind="filme" />;
}
