import { readFile, readdir } from "node:fs/promises";
import path from "node:path";
import { Pool } from "@neondatabase/serverless";

if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is not set.");

const dir = process.argv[2] ?? "database/schema";
const files = (await readdir(dir)).filter((f) => f.endsWith(".sql")).sort();

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
try {
  for (const file of files) {
    const sql = await readFile(path.join(dir, file), "utf8");
    process.stdout.write(`Applying ${file}... `);
    await pool.query(sql);
    console.log("ok");
  }
} finally {
  await pool.end();
}
