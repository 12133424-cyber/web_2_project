const express = require("express");
const router = express.Router();
const db = require("../db");
const { requireAuth } = require("../middleware/auth");

// ✅ PUBLIC: list customers
router.get("/", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM customers ORDER BY id ASC");
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 🔒 Logged-in (user or manager): add customer
router.post("/", requireAuth, async (req, res) => {
  try {
    const { name, phone, email, location, joinDate } = req.body;

    if (!name) return res.status(400).json({ error: "name is required" });

    const [result] = await db.query(
      "INSERT INTO customers (name, phone, email, location, joinDate) VALUES (?, ?, ?, ?, ?)",
      [name, phone || "", email || "", location || "", joinDate || null]
    );

    res.status(201).json({
      id: result.insertId,
      name,
      phone: phone || "",
      email: email || "",
      location: location || "",
      joinDate: joinDate || null,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 🔒 Logged-in (user or manager): delete customer
router.delete("/:id", requireAuth, async (req, res) => {
  try {
    const id = Number(req.params.id);
    await db.query("DELETE FROM customers WHERE id = ?", [id]);
    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
