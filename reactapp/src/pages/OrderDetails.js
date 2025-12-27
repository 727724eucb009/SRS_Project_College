import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useOrder } from '../context/OrderContext';

const OrderDetails = () => {
  const { id } = useParams();
  const { orders } = useOrder();

  const order = orders.find(o => o.id === id);

  if (!order) {
    return <h2>Order Not Found!</h2>;
  }

  return (
    <div>
      <h2>{order.name}</h2>
      <p>Quantity: {order.quantity}</p>

      <Link to={`/status/${order.id}`}>
        <button>Update Order Status</button>
      </Link>
    </div>
  );
};

export default OrderDetails;
