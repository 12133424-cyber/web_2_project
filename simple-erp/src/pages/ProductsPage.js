// src/pages/ProductsPage.js
import { useState } from 'react';

function ProductsPage({ products, onAddProduct, canAddProduct = true }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [searchBy, setSearchBy] = useState('description');
  const [inStockOnly, setInStockOnly] = useState(false);

  // New product form state
  const [form, setForm] = useState({
    description: '',
    qty: '',
  });

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleAdd = (e) => {
    e.preventDefault();

    // ✅ Extra safety: stop if role is not allowed
    if (!canAddProduct) {
      alert("You don't have permission to add products.");
      return;
    }

    if (!form.description || form.qty === '') return;

    onAddProduct({
      description: form.description,
      qty: Number(form.qty),
    });

    setForm({ description: '', qty: '' });
  };

  // Filter + search + sort (UNCHANGED)
  const filteredProducts = products
    .filter((p) => {
      if (!searchTerm) return true;

      if (searchBy === 'id') {
        return p.id.toString().includes(searchTerm.trim());
      } else {
        return p.description.toLowerCase().includes(searchTerm.toLowerCase());
      }
    })
    .filter((p) => {
      if (!inStockOnly) return true;
      return p.qty > 0;
    })
    .slice()
    .sort((a, b) => a.id - b.id);

  return (
    <div>
      <h2>Products</h2>

      {/* ---------------- ADD NEW PRODUCT (MANAGER ONLY) ---------------- */}
      {canAddProduct ? (
        <div className="card">
          <h3>Create New Product</h3>

          <form className="form-grid" onSubmit={handleAdd}>
            <input
              name="description"
              placeholder="Description"
              value={form.description}
              onChange={handleFormChange}
            />

            <input
              name="qty"
              type="number"
              min="0"
              placeholder="QTY"
              value={form.qty}
              onChange={handleFormChange}
            />

            <button type="submit">Add Product</button>
          </form>
        </div>
      ) : (
        <div className="card">
          <h3>Create New Product</h3>
          <p style={{ margin: 0 }}>
            Only <strong>manager</strong> can add new products.
          </p>
        </div>
      )}

      {/* ---------------- FILTERS (UNCHANGED) ---------------- */}
      <div className="card">
        <div className="filters">
          <label>
            Search by:
            <select value={searchBy} onChange={(e) => setSearchBy(e.target.value)}>
              <option value="description">Description</option>
              <option value="id">ID</option>
            </select>
          </label>

          <input
            type="text"
            placeholder={`Search by ${searchBy}`}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />

          <label>
            <input
              type="checkbox"
              checked={inStockOnly}
              onChange={(e) => setInStockOnly(e.target.checked)}
            />
            Show only items with stock &gt; 0
          </label>
        </div>

        {/* ---------------- PRODUCTS TABLE (UNCHANGED) ---------------- */}
        <table className="data-table">
          <thead>
            <tr>
              <th>Item ID</th>
              <th>Description</th>
              <th>QTY</th>
            </tr>
          </thead>
          <tbody>
            {filteredProducts.map((p) => (
              <tr key={p.id}>
                <td>{p.id}</td>
                <td>{p.description}</td>
                <td>{p.qty}</td>
              </tr>
            ))}

            {filteredProducts.length === 0 && (
              <tr>
                <td colSpan="3" style={{ textAlign: 'center' }}>
                  No products found.
                </td>
              </tr>
            )}
          </tbody>
        </table>

      </div>
    </div>
  );
}

export default ProductsPage;
