import Link from "next/link";
export default function NotFound() {
  return <div className="frame inner-page"><section className="empty"><h1>Página não encontrada</h1><p>Escolha um título no catálogo para continuar.</p><Link className="button primary" href="/catalogo/">Ir ao catálogo</Link></section></div>;
}
