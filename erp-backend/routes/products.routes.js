const express = require("express");
const router = express.Router();
const db = require("../db");
const { requireAuth, requireRole } = require("../middleware/auth");

// ✅ PUBLIC: anyone can view products (including logged-in user)
router.get("/", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT id, description, qty FROM products ORDER BY id ASC");
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 🔒 MANAGER ONLY: add product
router.post("/", requireAuth, requireRole("manager"), async (req, res) => {
  try {
    const { description, qty } = req.body;
    if (!description || qty === undefined) {
      return res.status(400).json({ error: "description and qty are required" });
    }

    const qtyNum = Number(qty);
    if (isNaN(qtyNum) || qtyNum < 0) {
      return res.status(400).json({ error: "qty must be 0 or more" });
    }

    const [result] = await db.query(
      "INSERT INTO products (description, qty) VALUES (?, ?)",
      [description, qtyNum]
    );

    res.status(201).json({ id: result.insertId, description, qty: qtyNum });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
