"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const destinations = [
  ["/catalogo/", "Catálogo"],
  ["/filmes/", "Filmes"],
  ["/series/", "Séries"],
  ["/lista/", "Minha lista"],
] as const;

export function SiteNav() {
  const pathname = usePathname();
  return (
    <header className="site-header">
      <div className="frame header-row">
        <Link className="wordmark" href="/" aria-label="Sessão Aberta, início">Sessão<span>Aberta.</span></Link>
        <nav aria-label="Navegação principal">
          {destinations.map(([href, label]) => {
            const active = pathname.replace(/\/$/, "") === href.replace(/\/$/, "");
            return <Link href={href} key={href} aria-current={active ? "page" : undefined}>{label}</Link>;
          })}
        </nav>
      </div>
    </header>
  );
}
