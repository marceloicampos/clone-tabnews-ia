import database from "../../../../infra/database";

export async function GET() {
  const updatedAt = new Date().toISOString();

  const versionResult = await database.query("SHOW server_version;");
  const version = versionResult.rows[0].server_version;

  const maxConnectionsResult = await database.query("SHOW max_connections;");
  const maxConnections = Number(maxConnectionsResult.rows[0].max_connections);

  // current_database() em vez de POSTGRES_DB: com DATABASE_URL essa
  // variável não existe.
  const openedConnectionsResult = await database.query(
    "SELECT count(*)::int AS count FROM pg_stat_activity WHERE datname = current_database();",
  );
  const openedConnections = openedConnectionsResult.rows[0].count;

  return Response.json({
    updated_at: updatedAt,
    dependencies: {
      database: {
        version,
        max_connections: maxConnections,
        opened_connections: openedConnections,
      },
    },
  });
}
