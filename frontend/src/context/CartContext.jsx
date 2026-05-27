import { createContext, useContext, useReducer } from 'react';

const CartContext = createContext();

function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD_FATIA': {
      const exists = state.find(i => i.id === action.item.id && i.tipo === 'fatia');
      if (exists) {
        return state.map(i =>
          i.id === action.item.id && i.tipo === 'fatia'
            ? { ...i, qty: i.qty + 1 }
            : i
        );
      }
      return [...state, { ...action.item, tipo: 'fatia', qty: 1 }];
    }
    case 'ADD_BOLO':
      return [...state, { ...action.item, tipo: 'bolo', qty: 1, id: Date.now() }];
    case 'INCREMENT':
      return state.map(i => i.id === action.id ? { ...i, qty: i.qty + 1 } : i);
    case 'DECREMENT':
      return state
        .map(i => i.id === action.id ? { ...i, qty: i.qty - 1 } : i)
        .filter(i => i.qty > 0);
    case 'CLEAR':
      return [];
    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [cart, dispatch] = useReducer(cartReducer, []);

  const total = cart.reduce((s, i) => s + i.preco * i.qty, 0);
  const count = cart.reduce((s, i) => s + i.qty, 0);

  return (
    <CartContext.Provider value={{ cart, dispatch, total, count }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
