// src/pages/CustomersPage.js
import { useState } from 'react';

function CustomersPage({ customers, onAddCustomer, onDeleteCustomer }) {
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
    onAddCustomer(form);
    setForm({ name: '', phone: '', email: '', location: '', joinedAt: '' });
  };

  return (
    <div>
      <h2>Customers</h2>

      <div className="card">
        <h3>Add Customer</h3>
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
            placeholder="Date of joining"
            value={form.joinedAt}
            onChange={handleChange}
          />

          <button type="submit">Add</button>
        </form>
      </div>

      <div className="card">
        <h3>Customers List</h3>
        <table className="data-table">
          <thead>
            <tr>
              <th>Customer ID</th>
              <th>Name</th>
              <th>Phone</th>
              <th>Email</th>
              <th>Location</th>
              <th>Date of Joining</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {customers.map((c) => (
              <tr key={c.id}>
                <td>{c.id}</td>
                <td>{c.name}</td>
                <td>{c.phone}</td>
                <td>{c.email}</td>
                <td>{c.location}</td>
                <td>{c.joinedAt}</td>
                <td>
                  <button onClick={() => onDeleteCustomer(c.id)}>Delete</button>
                </td>
              </tr>
            ))}
            {customers.length === 0 && (
              <tr>
                <td colSpan="7" style={{ textAlign: 'center' }}>
                  No customers.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default CustomersPage;
