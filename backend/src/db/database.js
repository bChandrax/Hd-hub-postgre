import pg from "pg";
const { Pool } = pg;

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false }
});

// ─── Create tables if they don't exist ───────────────────────────────────────

await pool.query(`
  CREATE TABLE IF NOT EXISTS users (
    id         SERIAL PRIMARY KEY,
    name       TEXT NOT NULL,
    email      TEXT NOT NULL UNIQUE,
    password   TEXT NOT NULL,
    plan       TEXT NOT NULL DEFAULT 'Free',
    created_at TIMESTAMP DEFAULT NOW()
  );

  CREATE TABLE IF NOT EXISTS watchlist (
    id          SERIAL PRIMARY KEY,
    user_id     INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    movie_id    INTEGER NOT NULL,
    title       TEXT NOT NULL,
    poster_path TEXT,
    added_at    TIMESTAMP DEFAULT NOW(),
    UNIQUE(user_id, movie_id)
  );

  CREATE TABLE IF NOT EXISTS watch_history (
    id          SERIAL PRIMARY KEY,
    user_id     INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    movie_id    INTEGER NOT NULL,
    title       TEXT NOT NULL,
    poster_path TEXT,
    watched_at  TIMESTAMP DEFAULT NOW()
  );
`);

export default pool;
