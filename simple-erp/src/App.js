// src/App.js
import { Routes, Route, Navigate } from "react-router-dom";
import { useEffect, useState } from "react";

import NavBar from "./components/NavBar";
import ProductsPage from "./pages/ProductsPage";
import CustomersPage from "./pages/CustomersPage";
import SuppliersPage from "./pages/SuppliersPage";
import OrdersPage from "./pages/OrdersPage";
import PurchaseOrdersPage from "./pages/PurchaseOrdersPage";

import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import ProtectedRoute from "./components/ProtectedRoute";

import { getAuth, authHeader } from "./auth";
import { API_BASE } from "./api";

function App() {
  const auth = getAuth(); // { token, user:{...} } or null
  const role = auth?.user?.role; // "user" | "manager"
  const isLoggedIn = !!auth?.token;

  const canAddProduct = role === "manager";

  const [products, setProducts] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [suppliers, setSuppliers] = useState([]);
  const [orders, setOrders] = useState([]);
  const [purchaseOrders, setPurchaseOrders] = useState([]);

  // ✅ Helper: reload products (safe)
  const reloadProducts = async () => {
    const res = await fetch(`${API_BASE}/products`);
    const data = await res.json();
    setProducts(Array.isArray(data) ? data : []);
  };

  // ✅ Load data when logged in + role changes
  useEffect(() => {
    if (!isLoggedIn) return;

    // products (public GET)
    fetch(`${API_BASE}/products`)
      .then((res) => res.json())
      .then((data) => setProducts(Array.isArray(data) ? data : []))
      .catch((err) => console.error("Failed to load products:", err));

    // customers (public GET)
    fetch(`${API_BASE}/customers`)
      .then((res) => res.json())
      .then((data) => setCustomers(Array.isArray(data) ? data : []))
      .catch((err) => console.error("Failed to load customers:", err));

    // suppliers (public GET)
    fetch(`${API_BASE}/suppliers`)
      .then((res) => res.json())
      .then((data) => setSuppliers(Array.isArray(data) ? data : []))
      .catch((err) => console.error("Failed to load suppliers:", err));

    // ✅ Orders + Purchase Orders ONLY for manager (and include token)
    if (role === "manager") {
      fetch(`${API_BASE}/orders`, { headers: { ...authHeader() } })
        .then((res) => res.json())
        .then((data) => setOrders(Array.isArray(data) ? data : []))
        .catch((err) => console.error("Failed to load orders:", err));

      fetch(`${API_BASE}/purchase-orders`, { headers: { ...authHeader() } })
        .then((res) => res.json())
        .then((data) => setPurchaseOrders(Array.isArray(data) ? data : []))
        .catch((err) => console.error("Failed to load purchase orders:", err));
    } else {
      // user must not have these lists
      setOrders([]);
      setPurchaseOrders([]);
    }
  }, [isLoggedIn, role]);

  // ✅ Add product (MANAGER ONLY) → include JWT header
  const addProduct = async (productData) => {
    try {
      const res = await fetch(`${API_BASE}/products`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...authHeader(),
        },
        body: JSON.stringify(productData),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.error || "Failed to add product");
        return;
      }

      setProducts((prev) => [...prev, data].sort((a, b) => a.id - b.id));
    } catch (err) {
      console.error("Failed to add product:", err);
      alert("Failed to add product. Check backend.");
    }
  };

  // ✅ Customers (If your backend requires auth for POST/DELETE, keep authHeader)
  const addCustomer = async (customerData) => {
    const res = await fetch(`${API_BASE}/customers`, {
      method: "POST",
      headers: { "Content-Type": "application/json", ...authHeader() },
      body: JSON.stringify(customerData),
    });
    const data = await res.json();

    if (!res.ok) {
      alert(data.error || "Failed to add customer");
      return;
    }

    setCustomers((prev) => [...prev, data].sort((a, b) => a.id - b.id));
  };

  const deleteCustomer = async (id) => {
    const res = await fetch(`${API_BASE}/customers/${id}`, {
      method: "DELETE",
      headers: { ...authHeader() },
    });

    const data = await res.json().catch(() => ({}));

    if (!res.ok) {
      alert(data.error || "Failed to delete customer");
      return;
    }

    setCustomers((prev) => prev.filter((c) => c.id !== id));
  };

  // ✅ Suppliers (If your backend requires auth for POST/DELETE, keep authHeader)
  const addSupplier = async (supplierData) => {
    const res = await fetch(`${API_BASE}/suppliers`, {
      method: "POST",
      headers: { "Content-Type": "application/json", ...authHeader() },
      body: JSON.stringify(supplierData),
    });
    const data = await res.json();

    if (!res.ok) {
      alert(data.error || "Failed to add supplier");
      return;
    }

    setSuppliers((prev) => [...prev, data].sort((a, b) => a.id - b.id));
  };

  const deleteSupplier = async (id) => {
    const res = await fetch(`${API_BASE}/suppliers/${id}`, {
      method: "DELETE",
      headers: { ...authHeader() },
    });

    const data = await res.json().catch(() => ({}));

    if (!res.ok) {
      alert(data.error || "Failed to delete supplier");
      return;
    }

    setSuppliers((prev) => prev.filter((s) => s.id !== id));
  };

  // ✅ Create order (MANAGER ONLY) → include JWT header + reload orders with token
  const createOrder = async (orderData) => {
    try {
      const res = await fetch(`${API_BASE}/orders`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...authHeader(),
        },
        body: JSON.stringify(orderData),
      });

      const result = await res.json();

      if (!res.ok) {
        alert(result.error || "Failed to create order");
        return;
      }

      // reload orders list (with token)
      const ordersRes = await fetch(`${API_BASE}/orders`, {
        headers: { ...authHeader() },
      });
      const ordersData = await ordersRes.json();
      setOrders(Array.isArray(ordersData) ? ordersData : []);

      // refresh products qty
      await reloadProducts();
    } catch (err) {
      console.error("Failed to create order:", err);
      alert("Failed to create order. Check backend.");
    }
  };

  // ✅ Create purchase order (MANAGER ONLY) → include JWT header + reload list with token
  const createPurchaseOrder = async (poData) => {
    try {
      const res = await fetch(`${API_BASE}/purchase-orders`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...authHeader(),
        },
        body: JSON.stringify(poData),
      });

      const result = await res.json();

      if (!res.ok) {
        alert(result.error || "Failed to create purchase order");
        return;
      }

      // reload PO list (with token)
      const poRes = await fetch(`${API_BASE}/purchase-orders`, {
        headers: { ...authHeader() },
      });
      const poDataList = await poRes.json();
      setPurchaseOrders(Array.isArray(poDataList) ? poDataList : []);

      // refresh products qty
      await reloadProducts();
    } catch (err) {
      console.error("Failed to create purchase order:", err);
      alert("Failed to create purchase order. Check backend.");
    }
  };

  return (
    <div className="App">
      <NavBar />

      <main className="main-content">
        <Routes>
          {/* ---------------- AUTH ROUTES ---------------- */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />

          {/* If not logged in, force login */}
          {!isLoggedIn && <Route path="*" element={<Navigate to="/login" />} />}

          {/* ---------------- APP ROUTES (Logged in) ---------------- */}
          {isLoggedIn && (
            <>
              <Route
                path="/products"
                element={
                  <ProductsPage
                    products={products}
                    onAddProduct={addProduct}
                    canAddProduct={canAddProduct}
                  />
                }
              />

              <Route
                path="/customers"
                element={
                  <CustomersPage
                    customers={customers}
                    onAddCustomer={addCustomer}
                    onDeleteCustomer={deleteCustomer}
                  />
                }
              />

              <Route
                path="/suppliers"
                element={
                  <SuppliersPage
                    suppliers={suppliers}
                    onAddSupplier={addSupplier}
                    onDeleteSupplier={deleteSupplier}
                  />
                }
              />

              {/* Manager-only routes */}
              <Route
                path="/orders"
                element={
                  <ProtectedRoute allowRoles={["manager"]}>
                    <OrdersPage
                      orders={orders}
                      customers={customers}
                      products={products}
                      onCreateOrder={createOrder}
                    />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/purchase-orders"
                element={
                  <ProtectedRoute allowRoles={["manager"]}>
                    <PurchaseOrdersPage
                      purchaseOrders={purchaseOrders}
                      suppliers={suppliers}
                      products={products}
                      onCreatePurchaseOrder={createPurchaseOrder}
                    />
                  </ProtectedRoute>
                }
              />

              {/* Default route */}
              <Route path="*" element={<Navigate to="/products" />} />
            </>
          )}
        </Routes>
      </main>
    </div>
  );
}

export default App;
