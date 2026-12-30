import { createContext, useContext, useReducer } from 'react';

// 장바구니 상태를 앱 전체에서 같이 쓰기 위한 Context이다.
const CartContext = createContext(null);

// 장바구니 항목 하나의 모양: { menuCode, menuName, menuPrice, orderAmount }
// TODO: action에 따라 새 장바구니 배열을 돌려주는 reducer를 완성한다.
//   { type: 'added', menu }         메뉴를 담는다. 이미 담긴 메뉴면 수량을 1 늘린다.
//   { type: 'increased', menuCode } 수량을 1 늘린다.
//   { type: 'decreased', menuCode } 수량을 1 줄인다. 1 아래로는 줄이지 않는다.
//   { type: 'removed', menuCode }   그 메뉴를 장바구니에서 뺀다.
//   { type: 'cleared' }             장바구니를 비운다.
function cartReducer(cart, action) {
  switch (action.type) {
    default:
      throw new Error(`모르는 action입니다: ${action.type}`);
  }
}

// TODO: useReducer로 장바구니 상태를 만들고, cart와 dispatch를 CartContext로 children에 내려 준다.
export function CartProvider({ children }) {
  return children;
}

// TODO: CartContext의 값을 꺼내 돌려준다. CartProvider 밖에서 부르면 오류를 던진다.
export function useCart() {
  return useContext(CartContext);
}
