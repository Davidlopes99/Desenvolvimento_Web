import { Watchlist } from "@/components/catalog";
export const metadata = { title: "Minha lista" };
export default function Page() {
  return <div className="frame inner-page"><header className="page-heading"><h1>Minha lista</h1><p>Os títulos que você guardou neste navegador.</p></header><Watchlist /></div>;
}
