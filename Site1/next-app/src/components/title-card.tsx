import Image from "next/image";
import Link from "next/link";
import { asset, labels, type Title } from "@/lib/catalog";
import { WatchButton } from "./watch-button";

function TitleCard({ item, heading: Heading }: { item: Title; heading: "h2" | "h3" }) {
  return (
    <article className="title-card">
      <Link href={`/titulo/${item.slug}/`} className="card-link">
        <div className="card-image">
          <Image src={asset(`/art/${item.art}.webp`)} alt="" fill sizes="(max-width: 650px) 95vw, (max-width: 950px) 46vw, 32vw" />
        </div>
        <div className="card-meta">{labels[item.kind]} <span aria-hidden="true">·</span> {item.genre}</div>
        <Heading>{item.title}</Heading>
        <p>{item.year} <span aria-hidden="true">·</span> {item.duration}</p>
      </Link>
      <WatchButton compact slug={item.slug} title={item.title} />
    </article>
  );
}

export function TitleGrid({ items, heading = "h2" }: { items: readonly Title[]; heading?: "h2" | "h3" }) {
  return <div className="title-grid">{items.map((item) => <TitleCard key={item.slug} item={item} heading={heading} />)}</div>;
}
