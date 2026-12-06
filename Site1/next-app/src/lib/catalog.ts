export type Kind = "filme" | "serie";

export interface Title {
  slug: string;
  title: string;
  kind: Kind;
  genre: string;
  year: number;
  duration: string;
  art: string;
  description: string;
}

export const titles = [
  { slug: "o-farol-de-novembro", title: "O Farol de Novembro", kind: "filme", genre: "Suspense", year: 2025, duration: "1h 42min", art: "farol", description: "Uma técnica de rádio chega ao litoral para reativar um farol isolado. Na primeira noite, uma transmissão antiga começa a responder às suas chamadas." },
  { slug: "a-cidade-entre-nos", title: "A Cidade Entre Nós", kind: "serie", genre: "Drama", year: 2024, duration: "6 episódios", art: "cidade", description: "Os vizinhos de um cinema de rua organizam sua última sessão. A cada noite, a cabine de projeção devolve uma história que o bairro havia esquecido." },
  { slug: "ultima-estacao", title: "Última Estação", kind: "filme", genre: "Documentário", year: 2025, duration: "1h 18min", art: "estacao", description: "Um diário de viagem acompanha os trabalhadores e passageiros de uma pequena ferrovia que cruza a Mata Atlântica antes do amanhecer." },
  { slug: "orbita-baixa", title: "Órbita Baixa", kind: "serie", genre: "Ficção científica", year: 2026, duration: "8 episódios", art: "orbita", description: "Um observatório no sertão recebe um sinal regular que ninguém consegue localizar no céu. Duas pesquisadoras seguem as pistas a partir de um caderno de campo." },
  { slug: "mesa-para-dois", title: "Mesa Para Dois", kind: "filme", genre: "Drama", year: 2023, duration: "1h 31min", art: "mesa", description: "Dois irmãos reabrem o restaurante da família por uma única noite para descobrir o que fazer com o lugar que os manteve juntos." },
  { slug: "linha-de-fuga", title: "Linha de Fuga", kind: "serie", genre: "Suspense", year: 2025, duration: "5 episódios", art: "linha", description: "Em uma estrada quase abandonada, uma cabine telefônica toca todos os dias à mesma hora. Uma entregadora decide atender." },
] as const satisfies readonly Title[];

export const labels = { filme: "Filme", serie: "Série" };

export const siteUrl = "https://davidlopes99.github.io/Desenvolvimento_Web/";

export function asset(path: string) {
  return (process.env.NEXT_PUBLIC_BASE_PATH ?? "") + path;
}
