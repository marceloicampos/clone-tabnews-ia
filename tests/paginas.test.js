import { describe, expect, inject, test } from "vitest";

const baseUrl = inject("baseUrl");

describe("GET /", () => {
  test('responde 200 e mostra "Em Construção"', async () => {
    const response = await fetch(`${baseUrl}/`);
    const html = await response.text();

    expect(response.status).toBe(200);
    expect(html).toContain("Em Construção");
  });
});

describe("GET em um endereço que não existe", () => {
  test("responde 404", async () => {
    const response = await fetch(`${baseUrl}/pagina-que-nao-existe`);

    expect(response.status).toBe(404);
  });
});
