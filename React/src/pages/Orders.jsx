import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../context/Store';

export default function Orders() {
  const { state, dispatch } = useStore();
  const [search, setSearch] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    customer: '',
    total: '',
    status: 'Pending',
    paymentStatus: 'Pending',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.customer || !formData.total) {
      alert('Please fill all fields');
      return;
    }
    
    const newOrder = {
      id: `ORD-${Date.now()}`,
      customer: formData.customer,
      total: parseFloat(formData.total),
      status: formData.status,
      paymentStatus: formData.paymentStatus,
      createdAt: new Date().toISOString().split('T')[0],
      items: [],
      shipping: { address: '', city: '', zip: '' },
    };
    
    dispatch({ type: 'PLACE_ORDER', payload: newOrder });
    setFormData({ customer: '', total: '', status: 'Pending', paymentStatus: 'Pending' });
    setShowForm(false);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const filtered = state.orders.filter(o =>
    o.customer.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <h1 className="page-title">Orders</h1>

      <div style={{ display: 'flex', gap: '10px', marginBottom: '16px' }}>
        <input
          type="text"
          className="search-input"
          placeholder="Search orders..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ flex: 1 }}
        />
        <button 
          className="btn btn-primary"
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? 'Cancel' : 'Add Order'}
        </button>
      </div>

      {showForm && (
        <div className="card" style={{ marginBottom: '20px', padding: '16px' }}>
          <form onSubmit={handleSubmit}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '12px' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '4px', fontWeight: 'bold' }}>Customer Name</label>
                <input
                  type="text"
                  name="customer"
                  value={formData.customer}
                  onChange={handleInputChange}
                  className="search-input"
                  placeholder="Enter customer name"
                />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '4px', fontWeight: 'bold' }}>Total Amount</label>
                <input
                  type="number"
                  name="total"
                  value={formData.total}
                  onChange={handleInputChange}
                  className="search-input"
                  placeholder="Enter amount"
                  step="0.01"
                />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '4px', fontWeight: 'bold' }}>Order Status</label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleInputChange}
                  className="search-input"
                >
                  <option>Pending</option>
                  <option>Processing</option>
                  <option>Shipped</option>
                  <option>Delivered</option>
                </select>
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '4px', fontWeight: 'bold' }}>Payment Status</label>
                <select
                  name="paymentStatus"
                  value={formData.paymentStatus}
                  onChange={handleInputChange}
                  className="search-input"
                >
                  <option>Pending</option>
                  <option>Paid</option>
                  <option>Failed</option>
                </select>
              </div>
            </div>
            <button type="submit" className="btn btn-success">Create Order</button>
          </form>
        </div>
      )}

      <div className="search-bar">
      </div>

      <table>
        <thead>
          <tr>
            <th>Order ID</th>
            <th>Customer</th>
            <th>Status</th>
            <th>Payment</th>
            <th>Total</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map(o => (
            <tr key={o.id}>
              <td><Link to={`/orders/${o.id}`}>{o.id}</Link></td>
              <td>{o.customer}</td>
              <td><span className="badge badge-info">{o.status}</span></td>
              <td><span className="badge badge-success">{o.paymentStatus}</span></td>
              <td>₹{o.total}</td>
              <td>
                <button 
                  className="btn btn-danger btn-sm"
                  onClick={() => dispatch({ type: 'DELETE_ORDER', payload: o.id })}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
