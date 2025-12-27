import dummy from '../data/dummy'

export const initialState = {
  orders: dummy.orders,
  inventory: dummy.inventory,
  suppliers: dummy.suppliers,
  payments: dummy.payments,
  loading: false,
  error: null,
}

export default function reducer(state, action) {
  switch (action.type) {
    case 'PLACE_ORDER': {
      const order = action.payload
      const inventory = state.inventory.map((item) => {
        const ordered = order.items.find((i) => i.id === item.id)
        if (ordered) return { ...item, stock: Math.max(0, item.stock - ordered.qty) }
        return item
      })
      return { ...state, orders: [order, ...state.orders], inventory }
    }
    case 'UPDATE_ORDER_STATUS': {
      const { id, status } = action.payload
      return {
        ...state,
        orders: state.orders.map((o) => (o.id === id ? { ...o, status } : o)),
      }
    }
    case 'ADD_PAYMENT': {
      const payment = action.payload
      return { ...state, payments: [payment, ...state.payments] }
    }
    case 'RESTOCK': {
      const { id, amount } = action.payload
      return {
        ...state,
        inventory: state.inventory.map((i) => (i.id === id ? { ...i, stock: i.stock + amount } : i)),
      }
    }
    case 'SET_LOADING':
      return { ...state, loading: action.payload }
    case 'SET_ERROR':
      return { ...state, error: action.payload }
    case 'DELETE_ORDER': {
      return { ...state, orders: state.orders.filter(o => o.id !== action.payload) }
    }
    case 'ADD_INVENTORY': {
      return { ...state, inventory: [action.payload, ...state.inventory] }
    }
    case 'DELETE_INVENTORY': {
      return { ...state, inventory: state.inventory.filter(i => i.id !== action.payload) }
    }
    case 'ADD_SUPPLIER': {
      return { ...state, suppliers: [action.payload, ...state.suppliers] }
    }
    case 'DELETE_SUPPLIER': {
      return { ...state, suppliers: state.suppliers.filter(s => s.id !== action.payload) }
    }
    case 'DELETE_PAYMENT': {
      return { ...state, payments: state.payments.filter(p => p.id !== action.payload) }
    }
    case 'UPDATE_INVENTORY': {
      const { id, name, stock, supplierId } = action.payload
      return {
        ...state,
        inventory: state.inventory.map(i => i.id === id ? { ...i, name, stock, supplierId } : i)
      }
    }
    case 'UPDATE_SUPPLIER': {
      const { id, name, contact, toys, rating } = action.payload
      return {
        ...state,
        suppliers: state.suppliers.map(s => s.id === id ? { ...s, name, contact, toys, rating } : s)
      }
    }
    case 'UPDATE_PAYMENT': {
      const { id, orderId, name, method, amount } = action.payload
      return {
        ...state,
        payments: state.payments.map(p => p.id === id ? { ...p, orderId, name, method, amount } : p)
      }
    }
    default:
      return state
  }
}
