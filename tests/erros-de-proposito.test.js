import { describe, expect, test, vi } from "vitest";

// Arquivo temporário: prova que os checks do PR bloqueiam estes erros.
const variavelNaoUsada = "erro de propósito";

describe("Erros de propósito", () => {
  test("usa um mock", () => {
    const mock = vi.fn(() => 200);

    expect(mock()).toBe(200);
  });

  test("tem um expect que nunca é executado", () => {
    [].forEach((item) => {
      expect(item).toBe(200);
    });
  });
});
