"use client";

import { toggleWatchlist, useWatchlist } from "@/lib/watchlist";

export function WatchButton({ slug, title, compact = false }: { slug: string; title: string; compact?: boolean }) {
  const saved = useWatchlist().includes(slug);
  return (
    <button className={compact ? "bookmark" : "button secondary"} type="button"
      aria-pressed={saved} aria-label={`Minha lista · ${title}`}
      onClick={() => toggleWatchlist(slug)}>
      <span aria-hidden="true">{saved ? "✓" : "+"}</span>
      {compact ? "" : (saved ? " Salvo na minha lista" : " Adicionar à minha lista")}
    </button>
  );
}
