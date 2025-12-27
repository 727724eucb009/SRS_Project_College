import React, { useState } from 'react';
import { useHistory } from 'react-router-dom';
import { useOrder } from '../context/OrderContext';

const AddOrder = () => {
  const [name, setName] = useState('');
  const [quantity, setQuantity] = useState('');
  const { addOrder } = useOrder();
  const history = useHistory();

  const submit = () => {
    addOrder({
      id: Date.now().toString(),
      name,
      quantity: Number(quantity),
    });
    history.push('/');
  };

  return (
    <div>
      <input placeholder="Product Name" onChange={e => setName(e.target.value)} />
      <input placeholder="Quantity" onChange={e => setQuantity(e.target.value)} />
      <button onClick={submit}>Submit</button>
    </div>
  );
};

export default AddOrder;
