import { createContext, useContext, useReducer } from 'react';
import { cartReducer } from '../section01/cartReducer.js';

const CartContext = createContext(null);

// 장바구니 state와 dispatch를 Context로 나누어 주는 컴포넌트다.
export function CartProvider({ children }) {
  const [cart, dispatch] = useReducer(cartReducer, []);

  return <CartContext value={{ cart, dispatch }}>{children}</CartContext>;
}

// Context를 읽는 커스텀 Hook이다. CartProvider 밖에서 부르면 바로 알려 준다.
export function useCart() {
  const context = useContext(CartContext);
  if (context === null) {
    throw new Error('useCart는 CartProvider 안에서 써야 합니다.');
  }
  return context;
}
