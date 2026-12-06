import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { WatchButton } from "@/components/watch-button";
import { asset, labels, siteUrl, titles } from "@/lib/catalog";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return titles.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = titles.find((entry) => entry.slug === slug);
  if (!item) return {};
  return {
    title: item.title,
    description: item.description,
    openGraph: {
      title: item.title,
      description: item.description,
      url: new URL(`titulo/${item.slug}/`, siteUrl),
      images: [new URL(`art/${item.art}.webp`, siteUrl)],
    },
  };
}

export default async function TitlePage({ params }: Props) {
  const { slug } = await params;
  const item = titles.find((entry) => entry.slug === slug);
  if (!item) notFound();
  return (
    <div className="frame inner-page">
      <Link className="back" href="/catalogo/">← Voltar ao catálogo</Link>
      <article className="detail">
        <div className="detail-image"><Image src={asset(`/art/${item.art}.webp`)} alt="" fill priority sizes="(max-width:720px) 95vw, 45vw" /></div>
        <div className="detail-copy">
          <p className="overline">{labels[item.kind]} · {item.genre}</p>
          <h1>{item.title}</h1>
          <p className="detail-meta">{item.year} · {item.duration}</p>
          <p>{item.description}</p>
          <WatchButton slug={item.slug} title={item.title} />
        </div>
      </article>
    </div>
  );
}
