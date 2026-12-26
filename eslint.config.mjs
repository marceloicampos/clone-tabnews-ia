import js from "@eslint/js";
import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import prettier from "eslint-config-prettier/flat";
import vitest from "@vitest/eslint-plugin";

const semMocks =
  "Não use mocks: os testes acessam o servidor e o banco de verdade (veja o AGENTS.md).";

const eslintConfig = defineConfig([
  {
    files: ["**/*.{js,jsx,mjs,cjs}"],
    plugins: { js },
    extends: ["js/recommended"],
  },
  ...nextVitals,
  {
    files: ["tests/**/*.test.js"],
    ...vitest.configs.recommended,
  },
  {
    // Vale também para os arquivos de apoio, não só para os *.test.js.
    files: ["tests/**/*.{js,jsx,mjs,cjs}"],
    plugins: { vitest },
    rules: {
      "vitest/no-mocks-import": "error",
      "vitest/no-restricted-vi-methods": [
        "error",
        {
          mock: semMocks,
          doMock: semMocks,
          mockObject: semMocks,
          importMock: semMocks,
          fn: semMocks,
          spyOn: semMocks,
          stubGlobal: semMocks,
        },
      ],
    },
  },
  prettier,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
