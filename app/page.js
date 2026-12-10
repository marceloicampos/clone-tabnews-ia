import Confetti from "./confetti";

// Regenera a página em segundo plano no máximo a cada 30s (ISR):
// o visitante recebe HTML pronto, sem esperar a API do TabNews.
export const revalidate = 30;

const API_URL =
  "https://www.tabnews.com.br/api/v1/contents?strategy=new&per_page=1";

async function getTotalConteudos() {
  try {
    const res = await fetch(API_URL, {
      next: { revalidate },
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) return null;
    const total = Number(res.headers.get("x-pagination-total-rows"));
    return Number.isFinite(total) && total > 0 ? total : null;
  } catch {
    return null;
  }
}

export default async function Home() {
  const total = await getTotalConteudos();

  return (
    <main className="construcao">
      <Confetti />
      <span className="selo">🚧 Em Construção</span>
      <p className="frase">
        Estamos nesse momento reconstruindo o TabNews, um lugar na Internet para
        quem trabalha com Tecnologia e precisa consumir conteúdos com valor
        concreto.
      </p>
      <div className="total">
        <strong>
          {total === null ? "—" : total.toLocaleString("pt-BR")}
        </strong>
        <span>conteúdos publicados no TabNews</span>
      </div>
      <a
        className="link"
        href="https://www.tabnews.com.br"
        target="_blank"
        rel="noopener noreferrer"
      >
        Visitar o Site Oficial →
      </a>
    </main>
  );
}
