import express from "express";
import db from "../config/db.js";

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const { limit } = req.query;
    let sql = "SELECT * FROM products";
    const params = [];

    if (limit) {
      sql += " ORDER BY RAND() LIMIT ?";
      params.push(Number(limit));
    }

    const [rows] = await db.query(sql, params);
    res.json(rows);
  } catch (err) {
    console.error("Error fetching products:", err);
    res.status(500).json({ error: "Failed to fetch products" });
  }
});

export default router;
