import { describe, expect, inject, test } from "vitest";

const baseUrl = inject("baseUrl");

describe("GET /api/v1/status", () => {
  test("responde 200 com a data atual e os dados do banco", async () => {
    const before = Date.now();
    const response = await fetch(`${baseUrl}/api/v1/status`);
    const body = await response.json();

    expect(response.status).toBe(200);

    // A data precisa ser ISO e gerada agora, não em cache do build.
    expect(body.updated_at).toBe(new Date(body.updated_at).toISOString());
    expect(Date.parse(body.updated_at)).toBeGreaterThanOrEqual(before - 1000);

    const { database } = body.dependencies;
    expect(database.version).toBe("19.0");
    expect(database.max_connections).toBe(100);
    // Só a conexão da própria consulta deve estar aberta: se o valor
    // subir, a rota está vazando conexões.
    expect(database.opened_connections).toBe(1);
  });
});

describe("GET /api/v1/status (teste sem expect)", () => {
  test("responde sem verificar nada", async () => {
    await fetch(`${baseUrl}/api/v1/status`);
  });
});
