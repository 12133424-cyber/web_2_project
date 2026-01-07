// erp-backend/routes/orders.routes.js
const express = require("express");
const router = express.Router();
const db = require("../db");

// ✅ auth middleware
const { requireAuth, requireRole } = require("../middleware/auth");

// GET all orders (manager only)
router.get("/", requireAuth, requireRole("manager"), async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT
        o.id AS id,
        c.name AS customer,
        p.description AS product,
        ol.qty AS qty,
        o.orderDate,
        o.deliveryDate
      FROM orders o
      JOIN customers c ON c.id = o.customerId
      JOIN order_lines ol ON ol.orderId = o.id
      JOIN products p ON p.id = ol.productId
      ORDER BY o.id ASC
    `);

    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST create order + subtract stock (manager only)
router.post("/", requireAuth, requireRole("manager"), async (req, res) => {
  const conn = await db.getConnection();

  try {
    const { customerId, productId, qty, orderDate, deliveryDate } = req.body;

    if (!customerId || !productId || !qty) {
      return res
        .status(400)
        .json({ error: "customerId, productId, qty are required" });
    }

    const qtyNum = Number(qty);

    if (isNaN(qtyNum) || qtyNum <= 0) {
      return res.status(400).json({ error: "qty must be a positive number" });
    }

    await conn.beginTransaction();

    // 1) Check stock
    const [prodRows] = await conn.query(
      "SELECT qty FROM products WHERE id = ?",
      [productId]
    );

    if (prodRows.length === 0) {
      await conn.rollback();
      return res.status(404).json({ error: "Product not found" });
    }

    const currentStock = prodRows[0].qty;

    if (currentStock < qtyNum) {
      await conn.rollback();
      return res
        .status(400)
        .json({ error: `Not enough stock. Available: ${currentStock}` });
    }

    // 2) Create order header
    const [orderResult] = await conn.query(
      "INSERT INTO orders (customerId, orderDate, deliveryDate) VALUES (?, ?, ?)",
      [customerId, orderDate || null, deliveryDate || null]
    );

    const orderId = orderResult.insertId;

    // 3) Create order line
    await conn.query(
      "INSERT INTO order_lines (orderId, productId, qty) VALUES (?, ?, ?)",
      [orderId, productId, qtyNum]
    );

    // 4) Subtract stock
    await conn.query("UPDATE products SET qty = qty - ? WHERE id = ?", [
      qtyNum,
      productId,
    ]);

    await conn.commit();

    res.status(201).json({ message: "Order created", orderId });
  } catch (err) {
    await conn.rollback();
    res.status(500).json({ error: err.message });
  } finally {
    conn.release();
  }
});

module.exports = router;
