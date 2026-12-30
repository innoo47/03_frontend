import { createContext, useContext, useReducer } from 'react';

// 장바구니 상태를 앱 전체에서 같이 쓰기 위한 Context이다.
const CartContext = createContext(null);

// 장바구니 항목 하나의 모양: { menuCode, menuName, menuPrice, orderAmount }
function cartReducer(cart, action) {
  switch (action.type) {
    case 'added': {
      const { menuCode, menuName, menuPrice } = action.menu;
      if (cart.some((item) => item.menuCode === menuCode)) {
        return cart.map((item) =>
          item.menuCode === menuCode ? { ...item, orderAmount: item.orderAmount + 1 } : item,
        );
      }
      return [...cart, { menuCode, menuName, menuPrice, orderAmount: 1 }];
    }
    case 'increased':
      return cart.map((item) =>
        item.menuCode === action.menuCode ? { ...item, orderAmount: item.orderAmount + 1 } : item,
      );
    case 'decreased':
      return cart.map((item) =>
        item.menuCode === action.menuCode && item.orderAmount > 1
          ? { ...item, orderAmount: item.orderAmount - 1 }
          : item,
      );
    case 'removed':
      return cart.filter((item) => item.menuCode !== action.menuCode);
    case 'cleared':
      return [];
    default:
      throw new Error(`모르는 action입니다: ${action.type}`);
  }
}

export function CartProvider({ children }) {
  const [cart, dispatch] = useReducer(cartReducer, []);
  return <CartContext value={{ cart, dispatch }}>{children}</CartContext>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart는 CartProvider 안에서만 쓸 수 있습니다.');
  return context;
}
