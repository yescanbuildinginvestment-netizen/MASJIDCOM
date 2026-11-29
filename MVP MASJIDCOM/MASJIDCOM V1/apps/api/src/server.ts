import Fastify from "fastify";
import { Pool } from "pg";
import dotenv from "dotenv";
import { resolve } from "node:path";

// En développement, le fichier .env se trouve à la racine du dépôt.
dotenv.config({ path: resolve(process.cwd(), "../../.env") });

const app = Fastify({ logger: true });
const pool = process.env.DATABASE_URL
  ? new Pool({ connectionString: process.env.DATABASE_URL })
  : null;

app.get("/api/v1/healthz", async () => ({
  status: "ok",
  service: "masjidcom-api",
  version: "0.1.0"
}));

app.get("/api/v1/readiness", async (_request, reply) => {
  if (!pool) {
    return reply.code(503).send({
      status: "not_ready",
      reason: "DATABASE_URL is not configured"
    });
  }

  try {
    await pool.query("SELECT 1");
    return { status: "ready", database: "reachable" };
  } catch (error) {
    app.log.error({ err: error }, "Database readiness check failed");
    return reply.code(503).send({
      status: "not_ready",
      reason: "Database is not reachable"
    });
  }
});

app.addHook("onClose", async () => {
  await pool?.end();
});

const host = process.env.API_HOST ?? "127.0.0.1";
const port = Number(process.env.API_PORT ?? 4000);

if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error("API_PORT must be a valid TCP port");
}

try {
  await app.listen({ host, port });
} catch (error) {
  app.log.error(error);
  process.exitCode = 1;
}
