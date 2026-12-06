import type { Metadata } from "next";
import Link from "next/link";
import { asset, siteUrl } from "@/lib/catalog";
import { SiteNav } from "@/components/site-nav";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Sessão Aberta | Filmes e séries", template: "%s | Sessão Aberta" },
  description: "Explore um catálogo fictício de filmes e séries e monte sua própria lista para assistir.",
  icons: { icon: asset("/mark.svg") },
  twitter: { card: "summary_large_image" },
  openGraph: {
    title: "Sessão Aberta | Filmes e séries",
    description: "Descubra filmes e séries em um catálogo fictício e monte sua lista.",
    url: siteUrl,
    siteName: "Sessão Aberta",
    type: "website",
    locale: "pt_BR",
    images: [siteUrl + "art/farol.webp"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>
        <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
        <SiteNav />
        <main id="conteudo" tabIndex={-1}>{children}</main>
        <footer className="footer">
          <div className="frame footer-row">
            <Link className="wordmark" href="/">Sessão<span>Aberta.</span></Link>
            <p>Catálogo demonstrativo com títulos fictícios.</p>
            <Link href="/sobre/">Sobre o projeto</Link>
          </div>
        </footer>
      </body>
    </html>
  );
}
