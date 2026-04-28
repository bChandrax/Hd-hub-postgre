import { Router } from "express";
import bcrypt from "bcryptjs";
import db from "../db/database.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();
router.use(requireAuth);

function safeUser(user) {
  const { password, ...safe } = user;
  return safe;
}

// ─── GET /api/users/me ────────────────────────────────────────────────────────

router.get("/me", async (req, res) => {
  const result = await db.query("SELECT * FROM users WHERE id = $1", [req.userId]);
  const user = result.rows[0];
  if (!user) return res.status(404).json({ error: "User not found" });
  res.json({ user: safeUser(user) });
});

// ─── PATCH /api/users/me ──────────────────────────────────────────────────────

router.patch("/me", async (req, res) => {
  try {
    const { name, password } = req.body;
    const current = await db.query("SELECT * FROM users WHERE id = $1", [req.userId]);
    const user = current.rows[0];
    if (!user) return res.status(404).json({ error: "User not found" });

    const newName = name ? name.trim() : user.name;
    const newHash = password ? await bcrypt.hash(password, 12) : user.password;

    const result = await db.query(
      "UPDATE users SET name = $1, password = $2 WHERE id = $3 RETURNING *",
      [newName, newHash, req.userId]
    );
    res.json({ user: safeUser(result.rows[0]) });
  } catch (err) {
    console.error("Update user error:", err);
    res.status(500).json({ error: "Internal server error" });
  }
});

// ─── GET /api/users/watchlist ─────────────────────────────────────────────────

router.get("/watchlist", async (req, res) => {
  const result = await db.query(
    "SELECT * FROM watchlist WHERE user_id = $1 ORDER BY added_at DESC",
    [req.userId]
  );
  res.json({ watchlist: result.rows });
});

// ─── POST /api/users/watchlist ────────────────────────────────────────────────

router.post("/watchlist", async (req, res) => {
  const { movie_id, title, poster_path } = req.body;
  if (!movie_id || !title)
    return res.status(400).json({ error: "movie_id and title are required" });
  try {
    await db.query(
      "INSERT INTO watchlist (user_id, movie_id, title, poster_path) VALUES ($1, $2, $3, $4) ON CONFLICT (user_id, movie_id) DO NOTHING",
      [req.userId, movie_id, title, poster_path || null]
    );
    res.status(201).json({ message: "Added to watchlist" });
  } catch (err) {
    console.error("Watchlist add error:", err);
    res.status(500).json({ error: "Internal server error" });
  }
});

// ─── DELETE /api/users/watchlist/:movieId ─────────────────────────────────────

router.delete("/watchlist/:movieId", async (req, res) => {
  await db.query(
    "DELETE FROM watchlist WHERE user_id = $1 AND movie_id = $2",
    [req.userId, req.params.movieId]
  );
  res.json({ message: "Removed from watchlist" });
});

// ─── GET /api/users/history ───────────────────────────────────────────────────

router.get("/history", async (req, res) => {
  const result = await db.query(
    "SELECT * FROM watch_history WHERE user_id = $1 ORDER BY watched_at DESC LIMIT 50",
    [req.userId]
  );
  res.json({ history: result.rows });
});

// ─── POST /api/users/history ──────────────────────────────────────────────────

router.post("/history", async (req, res) => {
  const { movie_id, title, poster_path } = req.body;
  if (!movie_id || !title)
    return res.status(400).json({ error: "movie_id and title are required" });
  try {
    await db.query(
      "INSERT INTO watch_history (user_id, movie_id, title, poster_path) VALUES ($1, $2, $3, $4)",
      [req.userId, movie_id, title, poster_path || null]
    );
    res.status(201).json({ message: "Added to history" });
  } catch (err) {
    console.error("History add error:", err);
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
