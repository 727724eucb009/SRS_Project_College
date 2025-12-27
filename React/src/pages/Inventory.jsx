import React, { useState } from 'react';
import { useStore } from '../context/Store';

export default function Inventory() {
  const { state, dispatch } = useStore();
  const [search, setSearch] = useState('');

  const filtered = state.inventory.filter(i =>
    i.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <h1 className="page-title">Inventory</h1>

      <div className="search-bar">
        <input
          type="text"
          className="search-input"
          placeholder="Search inventory..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <table>
        <thead>
          <tr>
            <th>Item Name</th>
            <th>Stock</th>
            <th>Price</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map(i => (
            <tr key={i.id}>
              <td>{i.name}</td>
              <td><span className={`badge ${i.stock <= 5 ? 'badge-danger' : 'badge-success'}`}>{i.stock} pcs</span></td>
              <td>₹{i.price}</td>
              <td>
                <button
                  className="btn btn-success btn-sm"
                  onClick={() => dispatch({ type: 'UPDATE_INVENTORY', payload: { id: i.id, stock: 100 } })}
                >
                  Restock
                </button>
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => dispatch({ type: 'DELETE_INVENTORY', payload: i.id })}
                  style={{marginLeft: '4px'}}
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
