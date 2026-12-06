import Link from "next/link";
export const metadata = { title: "Sobre o projeto" };
export default function Page() {
  return (
    <div className="frame inner-page">
      <article className="prose">
        <h1>Sobre o projeto</h1>
        <p>Sessão Aberta nasceu de um exercício de desenvolvimento web com vitrines de filmes e séries. A versão atual completa a navegação e reúne os títulos em um catálogo pesquisável.</p>
        <h2>Como funciona</h2>
        <p>Os seis títulos, as sinopses e as imagens são fictícios. O catálogo é para descoberta. Você pode organizar sua lista sem cadastro, e os títulos salvos ficam neste navegador.</p>
        <Link className="button primary" href="/catalogo/">Explorar catálogo</Link>
      </article>
    </div>
  );
}
