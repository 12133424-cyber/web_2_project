// erp-backend/routes/purchaseOrders.routes.js
const express = require("express");
const router = express.Router();
const db = require("../db");

// ✅ auth middleware
const { requireAuth, requireRole } = require("../middleware/auth");

// GET all purchase orders (manager only)
router.get("/", requireAuth, requireRole("manager"), async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT
        po.id AS id,
        s.name AS supplier,
        p.description AS product,
        pol.qty AS qty,
        po.orderDate,
        po.deliveryDate
      FROM purchase_orders po
      JOIN suppliers s ON s.id = po.supplierId
      JOIN purchase_order_lines pol ON pol.purchaseOrderId = po.id
      JOIN products p ON p.id = pol.productId
      ORDER BY po.id ASC
    `);

    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST create purchase order + add stock (manager only)
router.post("/", requireAuth, requireRole("manager"), async (req, res) => {
  const conn = await db.getConnection();

  try {
    const { supplierId, productId, qty, orderDate, deliveryDate } = req.body;

    if (!supplierId || !productId || !qty) {
      return res
        .status(400)
        .json({ error: "supplierId, productId, qty are required" });
    }

    const qtyNum = Number(qty);

    if (isNaN(qtyNum) || qtyNum <= 0) {
      return res.status(400).json({ error: "qty must be a positive number" });
    }

    await conn.beginTransaction();

    // 1) Create PO header
    const [poResult] = await conn.query(
      "INSERT INTO purchase_orders (supplierId, orderDate, deliveryDate) VALUES (?, ?, ?)",
      [supplierId, orderDate || null, deliveryDate || null]
    );

    const purchaseOrderId = poResult.insertId;

    // 2) Create PO line
    await conn.query(
      "INSERT INTO purchase_order_lines (purchaseOrderId, productId, qty) VALUES (?, ?, ?)",
      [purchaseOrderId, productId, qtyNum]
    );

    // 3) Add stock
    await conn.query("UPDATE products SET qty = qty + ? WHERE id = ?", [
      qtyNum,
      productId,
    ]);

    await conn.commit();

    res
      .status(201)
      .json({ message: "Purchase Order created", purchaseOrderId });
  } catch (err) {
    await conn.rollback();
    res.status(500).json({ error: err.message });
  } finally {
    conn.release();
  }
});

module.exports = router;
