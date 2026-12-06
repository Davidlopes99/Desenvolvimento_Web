"use client";

import Link from "next/link";
import { useState } from "react";
import { titles, type Kind } from "@/lib/catalog";
import { useWatchlist } from "@/lib/watchlist";
import { TitleGrid } from "./title-card";

function normalize(value: string) {
  return value.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLocaleLowerCase("pt-BR").trim();
}

export function Catalog({ kind }: { kind?: Kind }) {
  const [query, setQuery] = useState("");
  const [genre, setGenre] = useState("");
  const items = titles.filter((item) => !kind || item.kind === kind);
  const genres = [...new Set(items.map((item) => item.genre))].sort((a, b) => a.localeCompare(b, "pt-BR"));
  const results = items.filter((item) => normalize(item.title).includes(normalize(query)) && (!genre || item.genre === genre));

  function clearFilters() {
    setQuery("");
    setGenre("");
  }

  return (
    <>
      <form className="filters" role="search" onSubmit={(event) => event.preventDefault()}>
        <label htmlFor="search">Buscar título
          <input id="search" type="search" value={query} maxLength={80} placeholder="Ex.: Farol de Novembro" onChange={(event) => setQuery(event.target.value)} />
        </label>
        <label htmlFor="genre">Gênero
          <select id="genre" value={genre} onChange={(event) => setGenre(event.target.value)}>
            <option value="">Todos os gêneros</option>
            {genres.map((option) => <option key={option}>{option}</option>)}
          </select>
        </label>
        <button className="button secondary" type="button" onClick={clearFilters} disabled={!query && !genre}>Limpar filtros</button>
      </form>
      <p className="result-count" role="status">{results.length} {results.length === 1 ? "título" : "títulos"}</p>
      {results.length ? <TitleGrid items={results} /> : (
        <section className="empty">
          <h2>Nenhum título encontrado</h2>
          <p>Tente outro termo ou ajuste o gênero.</p>
        </section>
      )}
    </>
  );
}

export function Watchlist() {
  const saved = useWatchlist();
  const items = titles.filter((item) => saved.includes(item.slug));
  return items.length ? <TitleGrid items={items} /> : (
    <section className="empty">
      <h2>Sua lista está vazia</h2>
      <p>Use o botão + em um título para salvá-lo neste navegador.</p>
      <Link className="button primary" href="/catalogo/">Explorar catálogo</Link>
    </section>
  );
}
