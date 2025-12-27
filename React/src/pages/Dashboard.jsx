import React from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../context/Store';

export default function Dashboard() {
  const { state } = useStore();
  
  const recentOrders = state.orders?.slice(0, 5) || [];
  const lowStockItems = state.inventory?.filter(i => i.stock <= 5).slice(0, 5) || [];
  const totalRevenue = state.orders?.reduce((sum, o) => sum + (o.total || 0), 0) || 0;
  const totalPayments = state.payments?.length || 0;

  return (
    <div className="container">
      <h1 className="page-title">Dashboard</h1>
      
      <div className="grid grid-4">
        <Link to="/orders" style={{textDecoration: 'none', color: 'inherit'}}>
          <div className="card stat-card">
            <div className="stat-number">{state.orders?.length || 0}</div>
            <div className="stat-label">Total Orders</div>
          </div>
        </Link>
        <Link to="/inventory" style={{textDecoration: 'none', color: 'inherit'}}>
          <div className="card stat-card">
            <div className="stat-number">{state.inventory?.filter(i => i.stock <= 5).length || 0}</div>
            <div className="stat-label">Low Stock</div>
          </div>
        </Link>
        <Link to="/suppliers" style={{textDecoration: 'none', color: 'inherit'}}>
          <div className="card stat-card">
            <div className="stat-number">{state.suppliers?.length || 0}</div>
            <div className="stat-label">Suppliers</div>
          </div>
        </Link>
        <Link to="/payments" style={{textDecoration: 'none', color: 'inherit'}}>
          <div className="card stat-card">
            <div className="stat-number">₹{totalRevenue.toFixed(0)}</div>
            <div className="stat-label">Total Revenue</div>
          </div>
        </Link>
      </div>

      <div className="grid grid-2" style={{ marginTop: '30px' }}>
        <div className="card">
          <div className="card-header" style={{ borderBottom: '2px solid #007bff', paddingBottom: '12px', marginBottom: '16px' }}>
            Recent Orders
          </div>
          <div className="card-body">
            {recentOrders.length > 0 ? (
              <table style={{ width: '100%', fontSize: '13px' }}>
                <tbody>
                  {recentOrders.map(order => (
                    <tr key={order.id} style={{ borderBottom: '1px solid #eee', padding: '8px 0' }}>
                      <td style={{ padding: '8px 0', fontWeight: 'bold' }}>
                        <Link to={`/orders/${order.id}`}>{order.id}</Link>
                      </td>
                      <td style={{ padding: '8px 0', textAlign: 'right' }}>
                        <span className="badge">{order.status}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <p style={{ color: '#999', textAlign: 'center', padding: '20px' }}>No orders yet</p>
            )}
            <Link to="/orders" className="btn btn-primary" style={{ marginTop: '12px', width: '100%' }}>
              View All Orders
            </Link>
          </div>
        </div>

        <div className="card">
          <div className="card-header" style={{ borderBottom: '2px solid #ffc107', paddingBottom: '12px', marginBottom: '16px' }}>
            Low Stock Items
          </div>
          <div className="card-body">
            {lowStockItems.length > 0 ? (
              <table style={{ width: '100%', fontSize: '13px' }}>
                <tbody>
                  {lowStockItems.map(item => (
                    <tr key={item.id} style={{ borderBottom: '1px solid #eee', padding: '8px 0' }}>
                      <td style={{ padding: '8px 0', fontWeight: 'bold' }}>{item.name}</td>
                      <td style={{ padding: '8px 0', textAlign: 'right' }}>
                        <span style={{ background: '#ffe5e5', color: '#d32f2f', padding: '2px 6px', borderRadius: '3px', fontSize: '12px' }}>
                          {item.stock} stock
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <p style={{ color: '#999', textAlign: 'center', padding: '20px' }}>All items in stock</p>
            )}
            <Link to="/inventory" className="btn btn-success" style={{ marginTop: '12px', width: '100%' }}>
              Manage Inventory
            </Link>
          </div>
        </div>
      </div>

      <div className="grid grid-3" style={{ marginTop: '30px' }}>
        <div className="card">
          <div className="card-header" style={{ color: '#28a745', marginBottom: '12px' }}>Total Inventory</div>
          <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#28a745' }}>
            {state.inventory?.reduce((sum, i) => sum + i.stock, 0) || 0} items
          </div>
        </div>
        
        <div className="card">
          <div className="card-header" style={{ color: '#007bff', marginBottom: '12px' }}>Payments Processed</div>
          <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#007bff' }}>
            {totalPayments} transactions
          </div>
        </div>
        
        <div className="card">
          <div className="card-header" style={{ color: '#17a2b8', marginBottom: '12px' }}>Active Suppliers</div>
          <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#17a2b8' }}>
            {state.suppliers?.length || 0} suppliers
          </div>
        </div>
      </div>
    </div>
  );
}
