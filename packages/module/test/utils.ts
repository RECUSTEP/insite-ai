import { readFileSync, readdirSync } from "node:fs";
import { createClient } from "@libsql/client";
import * as schema from "@repo/db/schema";
import { drizzle } from "drizzle-orm/libsql";

export async function initDb() {
  const client = createClient({
    url: ":memory:",
  });
  const db = drizzle(client, { schema });
  // Some Drizzle breakpoints contain comments only. Give SQLite complete SQL files.
  const dir = new URL("../../../apps/api/migrations/", import.meta.url);
  for (const name of readdirSync(dir).filter((file) => file.endsWith(".sql")).sort()) {
    await client.executeMultiple(readFileSync(new URL(name, dir), "utf8"));
  }
  // The SQL for 0005 adds project_id without the cascade declared in @repo/db.
  // Model that relationship for unit tests on a fresh in-memory database only.
  await client.executeMultiple(`
    DROP TABLE session;
    CREATE TABLE session (
      id text PRIMARY KEY NOT NULL,
      auth_id text NOT NULL REFERENCES auth(id) ON DELETE CASCADE,
      project_id text REFERENCES project(project_id) ON DELETE CASCADE,
      expires_at integer NOT NULL
    );
    CREATE UNIQUE INDEX session_id_idx ON session(id);
  `);
  return [client, db] as const;
}

export async function initProjectDb() {
  const [client, db] = await initDb();
  await db.insert(schema.auth).values({ id: "test", password: "test" });
  return [client, db] as const;
}
