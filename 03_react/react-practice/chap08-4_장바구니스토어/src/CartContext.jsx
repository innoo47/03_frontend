import { createContext, useContext, useReducer } from 'react';

function cartReducer(cart, action) {
  switch (action.type) {
    case 'added': {
      const found = cart.find((item) => item.menuCode === action.menu.menuCode);
      if (found) {
        return cart.map((item) =>
          item.menuCode === action.menu.menuCode ? { ...item, amount: item.amount + 1 } : item,
        );
      }
      return [...cart, { ...action.menu, amount: 1 }];
    }
    case 'removed':
      return cart.filter((item) => item.menuCode !== action.menuCode);
    case 'cleared':
      return [];
    default:
      throw new Error('모르는 action입니다: ' + action.type);
  }
}

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [cart, dispatch] = useReducer(cartReducer, []);
  return <CartContext value={{ cart, dispatch }}>{children}</CartContext>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === null) {
    throw new Error('useCart는 CartProvider 안에서 써야 합니다.');
  }
  return context;
}
