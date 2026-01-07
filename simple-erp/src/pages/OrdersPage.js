// src/pages/OrdersPage.js
import { useState } from 'react';

function OrdersPage({ orders, customers, products, onCreateOrder }) {
  const [form, setForm] = useState({
    customerId: '',
    productId: '',
    qty: '',
    orderDate: '',
    deliveryDate: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleCreate = (e) => {
    e.preventDefault();
    if (!form.customerId || !form.productId || !form.qty) return;

    onCreateOrder({
      customerId: Number(form.customerId),
      productId: Number(form.productId),
      qty: Number(form.qty),
      orderDate: form.orderDate,
      deliveryDate: form.deliveryDate,
    });

    setForm({
      customerId: '',
      productId: '',
      qty: '',
      orderDate: '',
      deliveryDate: '',
    });
  };

  // helper to show names
  const findCustomerName = (id) =>
    customers.find(c => c.id === id)?.name || '';
  const findProductDesc = (id) =>
    products.find(p => p.id === id)?.description || '';

  return (
    <div>
      <h2>Orders</h2>

      <div className="card">
        <h3>Create New Order</h3>
        <form className="form-grid" onSubmit={handleCreate}>
          <select
            name="customerId"
            value={form.customerId}
            onChange={handleChange}
          >
            <option value="">Select Customer</option>
            {customers.map(c => (
              <option key={c.id} value={c.id}>
                {c.id} - {c.name}
              </option>
            ))}
          </select>

          <select
            name="productId"
            value={form.productId}
            onChange={handleChange}
          >
            <option value="">Select Product</option>
            {products.map(p => (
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

          <button type="submit">Create Order</button>
        </form>
      </div>

      <div className="card">
        <h3>Orders List</h3>
        <table className="data-table">
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Customer</th>
              <th>Product</th>
              <th>QTY</th>
              <th>Order Date</th>
              <th>Delivery Date</th>
            </tr>
          </thead>
            <tbody>
          {orders.map((o) => {
            // If data comes from backend join:
            const customerText =
              o.customerId && findCustomerName(o.customerId)
                ? `${o.customerId} - ${findCustomerName(o.customerId)}`
                : o.customer || "-";

            const productText =
              o.productId && findProductDesc(o.productId)
                ? `${o.productId} - ${findProductDesc(o.productId)}`
                : o.product || "-";

            return (
              <tr key={o.id}>
                <td>{o.id}</td>
                <td>{customerText}</td>
                <td>{productText}</td>
                <td>{o.qty}</td>
                <td>{o.orderDate ? String(o.orderDate).split("T")[0] : ""}</td>
                <td>{o.deliveryDate ? String(o.deliveryDate).split("T")[0] : ""}</td>
              </tr>
            );
          })}

          {orders.length === 0 && (
            <tr>
              <td colSpan="6" style={{ textAlign: "center" }}>
                No orders yet.
              </td>
            </tr>
          )}
        </tbody>

        </table>
      </div>
    </div>
  );
}

export default OrdersPage;
