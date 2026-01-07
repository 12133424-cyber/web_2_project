// src/pages/SuppliersPage.js
import { useState } from 'react';

function SuppliersPage({ suppliers, onAddSupplier, onDeleteSupplier }) {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    location: '',
    joinedAt: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleAdd = (e) => {
    e.preventDefault();
    if (!form.name || !form.phone) return;
    onAddSupplier(form);
    setForm({ name: '', phone: '', email: '', location: '', joinedAt: '' });
  };

  return (
    <div>
      <h2>Suppliers</h2>

      <div className="card">
        <h3>Add Supplier</h3>
        <form className="form-grid" onSubmit={handleAdd}>
          <input
            name="name"
            placeholder="Name"
            value={form.name}
            onChange={handleChange}
          />
          <input
            name="phone"
            placeholder="Phone"
            value={form.phone}
            onChange={handleChange}
          />
          <input
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
          />
          <input
            name="location"
            placeholder="Location"
            value={form.location}
            onChange={handleChange}
          />
          <input
            type="date"
            name="joinedAt"
            value={form.joinedAt}
            onChange={handleChange}
          />
          <button type="submit">Add</button>
        </form>
      </div>

      <div className="card">
        <h3>Suppliers List</h3>
        <table className="data-table">
          <thead>
            <tr>
              <th>Supplier ID</th>
              <th>Name</th>
              <th>Phone</th>
              <th>Email</th>
              <th>Location</th>
              <th>Date of Joining</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {suppliers.map((s) => (
              <tr key={s.id}>
                <td>{s.id}</td>
                <td>{s.name}</td>
                <td>{s.phone}</td>
                <td>{s.email}</td>
                <td>{s.location}</td>
                <td>{s.joinedAt}</td>
                <td>
                  <button onClick={() => onDeleteSupplier(s.id)}>Delete</button>
                </td>
              </tr>
            ))}
            {suppliers.length === 0 && (
              <tr>
                <td colSpan="7" style={{ textAlign: 'center' }}>
                  No suppliers.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default SuppliersPage;
