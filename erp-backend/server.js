// erp-backend/server.js
require("dotenv").config();

const express = require("express");
const cors = require("cors");

const productsRoutes = require("./routes/products.routes");
const customersRoutes = require("./routes/customers.routes");
const suppliersRoutes = require("./routes/suppliers.routes");
const ordersRoutes = require("./routes/orders.routes");
const purchaseOrdersRoutes = require("./routes/purchaseOrders.routes");
const authRoutes = require("./routes/auth.routes");

const app = express();

// ✅ CORS (React dev server)
app.use(
  cors({
    origin: ["http://localhost:3000"],
    credentials: true,
  })
);

app.use(express.json());

// Test route
app.get("/", (req, res) => {
  res.send("ERP Backend is running ✅");
});

// API routes
app.use("/api/auth", authRoutes);
app.use("/api/products", productsRoutes);
app.use("/api/customers", customersRoutes);
app.use("/api/suppliers", suppliersRoutes);
app.use("/api/orders", ordersRoutes);
app.use("/api/purchase-orders", purchaseOrdersRoutes);

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
