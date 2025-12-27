import React from 'react';
import { Link } from 'react-router-dom';
import { useOrder } from '../context/OrderContext';

const OrderList = () => {
  const { orders } = useOrder();

  return (
    <div>
      <h1>Order List</h1>

      <Link to="/add">
        <button>Add Order</button>
      </Link>

      {orders.map(o => (
        <div key={o.id}>
          <Link to={`/order/${o.id}`}>{o.name}</Link>
        </div>
      ))}

      <Link to="/order/invalid">Non-existent Order</Link>
    </div>
  );
};

export default OrderList;
