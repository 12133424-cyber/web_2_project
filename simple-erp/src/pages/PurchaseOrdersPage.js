// src/pages/PurchaseOrdersPage.js
import { useState } from "react";

function PurchaseOrdersPage({
  purchaseOrders,
  suppliers,
  products,
  onCreatePurchaseOrder,
}) {
  const [form, setForm] = useState({
    supplierId: "",
    productId: "",
    qty: "",
    orderDate: "",
    deliveryDate: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleCreate = (e) => {
    e.preventDefault();
    if (!form.supplierId || !form.productId || !form.qty) return;

    onCreatePurchaseOrder({
      supplierId: Number(form.supplierId),
      productId: Number(form.productId),
      qty: Number(form.qty),
      orderDate: form.orderDate,
      deliveryDate: form.deliveryDate,
    });

    setForm({
      supplierId: "",
      productId: "",
      qty: "",
      orderDate: "",
      deliveryDate: "",
    });
  };

  const findSupplierName = (id) =>
    suppliers.find((s) => s.id === id)?.name || "";
  const findProductDesc = (id) =>
    products.find((p) => p.id === id)?.description || "";

  return (
    <div>
      <h2>Purchase Orders</h2>

      <div className="card">
        <h3>Create New Purchase Order</h3>
        <form className="form-grid" onSubmit={handleCreate}>
          <select
            name="supplierId"
            value={form.supplierId}
            onChange={handleChange}
          >
            <option value="">Select Supplier</option>
            {suppliers.map((s) => (
              <option key={s.id} value={s.id}>
                {s.id} - {s.name}
              </option>
            ))}
          </select>

          <select
            name="productId"
            value={form.productId}
            onChange={handleChange}
          >
            <option value="">Select Product</option>
            {products.map((p) => (
              <option key={p.id} value={p.id}>
                {p.id} - {p.description} (Stock: {p.qty})
              </option>
            ))}
          </select>

          <input
            name="qty"
            type="number"
            min="1"
            placeholder="QTY"
            value={form.qty}
            onChange={handleChange}
          />

          <input
            type="date"
            name="orderDate"
            value={form.orderDate}
            onChange={handleChange}
          />
          <input
            type="date"
            name="deliveryDate"
            value={form.deliveryDate}
            onChange={handleChange}
          />

          <button type="submit">Create Purchase Order</button>
        </form>
      </div>

      <div className="card">
        <h3>Purchase Orders List</h3>
        <table className="data-table">
          <thead>
            <tr>
              <th>PO ID</th>
              <th>Supplier</th>
              <th>Product</th>
              <th>QTY</th>
              <th>Order Date</th>
              <th>Delivery Date</th>
            </tr>
          </thead>
          <tbody>
            {purchaseOrders.map((po) => {
              // If PO is local-shape (has supplierId/productId), show "id - name"
              // If PO is backend-shape (has supplier/product strings), show them
              const supplierText =
                po.supplierId && findSupplierName(po.supplierId)
                  ? `${po.supplierId} - ${findSupplierName(po.supplierId)}`
                  : po.supplier || "-";

              const productText =
                po.productId && findProductDesc(po.productId)
                  ? `${po.productId} - ${findProductDesc(po.productId)}`
                  : po.product || "-";

              return (
                <tr key={po.id}>
                  <td>{po.id}</td>
                  <td>{supplierText}</td>
                  <td>{productText}</td>
                  <td>{po.qty}</td>
                  <td>
                    {po.orderDate ? String(po.orderDate).split("T")[0] : ""}
                  </td>
                  <td>
                    {po.deliveryDate
                      ? String(po.deliveryDate).split("T")[0]
                      : ""}
                  </td>
                </tr>
              );
            })}

            {purchaseOrders.length === 0 && (
              <tr>
                <td colSpan="6" style={{ textAlign: "center" }}>
                  No purchase orders yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default PurchaseOrdersPage;
