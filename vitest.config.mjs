import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["tests/**/*.test.js"],
    // Sobe o servidor de produção antes dos testes e o desliga no final.
    globalSetup: ["tests/global-setup.js"],
    // Falha o teste que terminar sem executar nenhum expect.
    expect: { requireAssertions: true },
  },
});
