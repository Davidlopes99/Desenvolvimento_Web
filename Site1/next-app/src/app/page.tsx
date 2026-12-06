import Link from "next/link";
import { Highlights } from "@/components/highlights";
import { TitleGrid } from "@/components/title-card";
import { titles } from "@/lib/catalog";

export default function Home() {
  return (
    <div className="frame home">
      <Highlights />
      <section className="discover" aria-labelledby="discover-heading">
        <div className="section-head">
          <h2 id="discover-heading">Para sua próxima sessão</h2>
          <Link href="/catalogo/">Ver todos os títulos <span aria-hidden="true">↗</span></Link>
        </div>
        <TitleGrid items={titles.slice(1, 4)} heading="h3" />
      </section>
    </div>
  );
}
