import React from 'react';
import { useParams, useHistory } from 'react-router-dom';
import { useOrder } from '../context/OrderContext';

const OrderStatus = () => {
  const { id } = useParams();
  const history = useHistory();
  const { orders, updateQuantity } = useOrder();

  const order = orders.find(o => o.id === id);

  if (!order) {
    return <h2>Order Not Found!</h2>;
  }

  return (
    <div>
      <p>Current Quantity: {order.quantity}</p>

      <button onClick={() => updateQuantity(id, 1)}>+</button>
      <button onClick={() => updateQuantity(id, -1)}>-</button>

      <button onClick={() => history.push(`/order/${id}`)}>
        Back to Order
      </button>
    </div>
  );
};

export default OrderStatus;
