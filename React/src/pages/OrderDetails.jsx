import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useStore } from '../context/Store';

export default function OrderDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { state } = useStore();
  const order = state.orders.find(o => o.id === id);

  if (!order) {
    return (
      <div className="container">
        <h1 className="page-title">Order Not Found</h1>
        <button className="btn btn-primary" onClick={() => navigate('/orders')}>Back to Orders</button>
      </div>
    );
  }

  return (
    <div className="container">
      <button className="btn btn-secondary mb-3" onClick={() => navigate('/orders')}>← Back</button>
      <h1 className="page-title">Order #{order.id}</h1>
      
      <div className="grid grid-2">
        <div className="card">
          <h3>Order Information</h3>
          <table style={{width: '100%'}}>
            <tbody>
              <tr>
                <td style={{fontWeight: 'bold', width: '40%'}}>Customer:</td>
                <td>{order.customer}</td>
              </tr>
              <tr>
                <td style={{fontWeight: 'bold'}}>Status:</td>
                <td><span className="badge badge-info">{order.status}</span></td>
              </tr>
              <tr>
                <td style={{fontWeight: 'bold'}}>Payment:</td>
                <td><span className="badge badge-success">{order.paymentStatus}</span></td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="card">
          <h3>Shipping Details</h3>
          <table style={{width: '100%'}}>
            <tbody>
              <tr>
                <td style={{fontWeight: 'bold', width: '40%'}}>Address:</td>
                <td>{order.shipping?.address}</td>
              </tr>
              <tr>
                <td style={{fontWeight: 'bold'}}>City:</td>
                <td>{order.shipping?.city}</td>
              </tr>
              <tr>
                <td style={{fontWeight: 'bold'}}>ZIP:</td>
                <td>{order.shipping?.zip}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className="card mt-3">
        <h3>Items</h3>
        <table>
          <thead>
            <tr>
              <th>Item Name</th>
              <th>Quantity</th>
              <th>Price</th>
              <th>Subtotal</th>
            </tr>
          </thead>
          <tbody>
            {order.items?.map(item => (
              <tr key={item.id}>
                <td>{item.name}</td>
                <td>{item.qty}</td>
                <td>₹{item.price}</td>
                <td>₹{(item.qty * item.price).toFixed(2)}</td>
              </tr>
            ))}
            <tr style={{fontWeight: 'bold', background: '#f0f0f0'}}>
              <td colSpan="3">Total:</td>
              <td>₹{order.total}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
