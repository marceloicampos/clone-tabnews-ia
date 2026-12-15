import { describe, expect, inject, test } from "vitest";

const baseUrl = inject("baseUrl");

describe("GET /", () => {
  test('responde 200 e mostra "Em Construção"', async () => {
    const response = await fetch(`${baseUrl}/`);
    const html = await response.text();

    // Procura só no conteúdo visível da página: o <title> também tem
    // "Em Construção" e faria o teste passar mesmo com a home quebrada.
    const main = html.match(/<main[^>]*>([\s\S]*?)<\/main>/)?.[1];

    expect(response.status).toBe(200);
    expect(main).toContain("Em Construção");
  });
});

describe("GET em um endereço que não existe", () => {
  test("responde 404", async () => {
    const response = await fetch(`${baseUrl}/pagina-que-nao-existe`);

    expect(response.status).toBe(404);
  });
});
