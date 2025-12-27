import React, { useState } from 'react';
import { useStore } from '../context/Store';

export default function Payments() {
  const { state, dispatch } = useStore();
  const [search, setSearch] = useState('');

  const filtered = (state.payments || []).filter(p =>
    (p.name || '').toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <h1 className="page-title">Payments</h1>

      <div className="search-bar">
        <input
          type="text"
          className="search-input"
          placeholder="Search payments..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <table>
        <thead>
          <tr>
            <th>Customer</th>
            <th>Amount</th>
            <th>Method</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map(p => (
            <tr key={p.id}>
              <td>{p.name}</td>
              <td>₹{p.amount}</td>
              <td>{p.method}</td>
              <td><span className="badge badge-success">{p.status}</span></td>
              <td>
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => dispatch({ type: 'DELETE_PAYMENT', payload: p.id })}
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
