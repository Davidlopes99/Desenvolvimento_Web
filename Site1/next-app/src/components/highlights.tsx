"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { asset, labels, titles } from "@/lib/catalog";

const featured = [titles[0], titles[1], titles[2]];

export function Highlights() {
  const [index, setIndex] = useState(0);
  const item = featured[index];
  const move = (step: number) => setIndex((current) => (current + step + featured.length) % featured.length);
  return (
    <section className="hero" aria-label="Títulos em destaque">
      <div className="hero-copy">
        <p className="overline">Catálogo de filmes e séries</p>
        <h1>O que vamos<br />assistir?</h1>
        <p className="hero-intro">Explore histórias, escolha a próxima sessão e guarde seus títulos para depois.</p>
        <Link className="button primary" href="/catalogo/">Explorar catálogo <span aria-hidden="true">↗</span></Link>
      </div>
      <div className="hero-show">
        <Link className="hero-image" href={`/titulo/${item.slug}/`} aria-label={`Ver detalhes de ${item.title}`}>
          <Image src={asset(`/art/${item.art}.webp`)} alt="" fill priority={index === 0} sizes="(max-width: 720px) 95vw, 53vw" />
          <div className="hero-caption">
            <span>{labels[item.kind]} · {item.year}</span>
            <strong>{item.title}</strong>
          </div>
        </Link>
        <div className="carousel-controls">
          <p aria-live="polite"><span className="sr-only">Destaque </span>{index + 1} de {featured.length}<span className="sr-only">{`: ${item.title}`}</span></p>
          <button type="button" onClick={() => move(-1)} aria-label="Destaque anterior">←</button>
          <button type="button" onClick={() => move(1)} aria-label="Próximo destaque">→</button>
        </div>
      </div>
    </section>
  );
}
