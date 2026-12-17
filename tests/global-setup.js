import { execFileSync, spawn } from "node:child_process";

const PORT = process.env.TEST_PORT || "3100";
const BASE_URL = `http://localhost:${PORT}`;
const TIMEOUT_MS = 30_000;

async function waitForServer(server) {
  const deadline = Date.now() + TIMEOUT_MS;

  while (Date.now() < deadline) {
    if (server.exitCode !== null) {
      throw new Error(`O servidor encerrou com código ${server.exitCode}.`);
    }
    try {
      await fetch(BASE_URL);
      return;
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 250));
    }
  }

  throw new Error(`O servidor não respondeu em ${BASE_URL} a tempo.`);
}

export default async function setup({ provide }) {
  // O "next start" roda em modo produção e não lê o .env.development
  // sozinho; carregando aqui, o servidor herda as variáveis.
  process.loadEnvFile(".env.development");

  // Sobe o Postgres de verdade e espera o healthcheck ficar saudável.
  execFileSync(
    "docker",
    ["compose", "-f", "infra/compose.yaml", "up", "-d", "--wait"],
    { stdio: "inherit" },
  );

  // Roda o "next start" direto, sem o npm no meio, para que matar este
  // processo desligue o servidor de verdade.
  const server = spawn(
    process.execPath,
    ["node_modules/next/dist/bin/next", "start", "--port", PORT],
    { stdio: ["ignore", "inherit", "inherit"] },
  );

  try {
    await waitForServer(server);
  } catch (error) {
    server.kill();
    throw error;
  }

  provide("baseUrl", BASE_URL);

  return async function teardown() {
    if (server.exitCode !== null) return;
    const exited = new Promise((resolve) => server.once("exit", resolve));
    server.kill();
    await exited;
  };
}
