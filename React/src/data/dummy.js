const dummy = {
  inventory: [
    { id: 't1', name: 'Wooden Train Set', stock: 12, supplierId: 's1', price: 49.99 },
    { id: 't2', name: 'Plush Teddy Bear', stock: 5, supplierId: 's2', price: 19.99 },
    { id: 't3', name: 'Remote Car', stock: 2, supplierId: 's3', price: 34.99 },
    { id: 't4', name: 'Puzzle 100pc', stock: 20, supplierId: 's1', price: 12.99 },
  ],
  suppliers: [
    { id: 's1', name: 'Happy Toys Co.', contact: 'happy@toys.example', toys: ['t1','t4'], rating: 4.6 },
    { id: 's2', name: 'Cuddle Inc.', contact: 'sales@cuddle.example', toys: ['t2'], rating: 4.2 },
    { id: 's3', name: 'Fast Wheels', contact: 'info@fast.example', toys: ['t3'], rating: 4.8 },
  ],
  orders: [
    {
      id: 'ORD-1001',
      customer: 'Alice Johnson',
      status: 'Pending',
      paymentStatus: 'Pending',
      createdAt: '2025-12-01',
      shipping: { address: '123 Toy Lane', city: 'Playville', zip: '11111' },
      items: [ { id: 't1', name: 'Wooden Train Set', qty: 1, price: 49.99 } ],
      total: 49.99,
    },
    {
      id: 'ORD-1002',
      customer: 'Brian Park',
      status: 'Shipped',
      paymentStatus: 'Paid',
      createdAt: '2025-11-30',
      shipping: { address: '7 Fun St', city: 'Joytown', zip: '22222' },
      items: [ { id: 't2', name: 'Plush Teddy Bear', qty: 2, price: 19.99 } ],
      total: 39.98,
    },
  ],
  payments: [
    { id: 'P-2001', orderId: 'ORD-1002', name: 'Brian Park', method: 'Card', amount: 39.98, status: 'Paid' },
  ],
}

export default dummy
