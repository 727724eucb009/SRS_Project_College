import React, { createContext, useContext, useState } from 'react';

const OrderContext = createContext();

export const OrderProvider = ({ children }) => {
  const [orders, setOrders] = useState([]);

  const addOrder = (order) => {
    setOrders(prev => [...prev, order]);
  };

  const updateQuantity = (id, value) => {
    setOrders(prev =>
      prev.map(o =>
        o.id === id ? { ...o, quantity: o.quantity + value } : o
      )
    );
  };

  return (
    <OrderContext.Provider value={{ orders, addOrder, updateQuantity }}>
      {children}
    </OrderContext.Provider>
  );
};

export const useOrder = () => useContext(OrderContext);