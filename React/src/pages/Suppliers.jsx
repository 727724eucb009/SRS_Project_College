import React, { useState } from 'react';
import { useStore } from '../context/Store';

export default function Suppliers() {
  const { state, dispatch } = useStore();
  const [search, setSearch] = useState('');

  const filtered = state.suppliers.filter(s =>
    s.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <h1 className="page-title">Suppliers</h1>

      <div className="search-bar">
        <input
          type="text"
          className="search-input"
          placeholder="Search suppliers..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Contact</th>
            <th>Toys</th>
            <th>Rating</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map(s => (
            <tr key={s.id}>
              <td>{s.name}</td>
              <td>{s.contact}</td>
              <td>{s.toys.join(', ')}</td>
              <td>{s.rating}⭐</td>
              <td>
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => dispatch({ type: 'DELETE_SUPPLIER', payload: s.id })}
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
