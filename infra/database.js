import { Client } from "pg";

function getClientConfig() {
  // Em ambientes como o Preview da Vercel (banco no Neon) a conexão vem
  // numa única URL, e o banco exige SSL. Se a URL trouxer um "sslmode",
  // ele tem prioridade sobre o "ssl" daqui.
  if (process.env.DATABASE_URL) {
    return {
      connectionString: process.env.DATABASE_URL,
      ssl: true,
    };
  }

  // Desenvolvimento local e testes: Postgres no Docker, sem SSL.
  return {
    host: process.env.POSTGRES_HOST,
    port: Number(process.env.POSTGRES_PORT),
    user: process.env.POSTGRES_USER,
    password: process.env.POSTGRES_PASSWORD,
    database: process.env.POSTGRES_DB,
  };
}

async function query(queryObject) {
  const client = new Client(getClientConfig());

  await client.connect();
  try {
    return await client.query(queryObject);
  } finally {
    await client.end();
  }
}

const database = { query };

export default database;
