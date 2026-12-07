// scripts/seed-lab-challenges.mjs
// Upserts the challenge catalog. Refuses to run unless LAB_MODE=on, so run it only against the lab database.
// Required env: LAB_MODE, DATABASE_URL.
import { Pool } from "@neondatabase/serverless";

if (process.env.LAB_MODE !== "on") throw new Error("LAB_MODE must be on to seed challenges.");
if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is not set.");

const challenges = [
  { id: "api", title: "Peek at Santa's List (API)", points: 200 },
  { id: "xss", title: "Mischievous Elf Name (XSS)", points: 400 },
  { id: "race", title: "Double-Dip the Gift Stash (Race condition)", points: 500 },
  { id: "crypto", title: "Crack the Elf's Code (Cryptography)", points: 600 },
  { id: "file", title: "Wrapped in the Wrong Paper (File injection)", points: 700 },
  { id: "access-control", title: "Sneak Into the North Pole (Access control)", points: 800 },
];

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
try {
  for (const challenge of challenges) {
    await pool.query(
      `INSERT INTO lab_challenges (id, title, points)
       VALUES ($1, $2, $3)
       ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, points = EXCLUDED.points`,
      [challenge.id, challenge.title, challenge.points],
    );
  }
  const { rows } = await pool.query("SELECT id, points FROM lab_challenges ORDER BY points");
  console.log(`Seeded ${rows.length} challenges: ${rows.map((row) => `${row.id}=${row.points}`).join(", ")}`);
} finally {
  await pool.end();
}
