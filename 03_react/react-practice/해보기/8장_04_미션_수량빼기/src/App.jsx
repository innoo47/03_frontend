import { createContext, useContext, useReducer } from 'react';

const menus = [
  { menuCode: 1, menuName: '열무김치라떼', menuPrice: 4500 },
  { menuCode: 2, menuName: '우럭스무디', menuPrice: 5000 },
];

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
    // 1. 'decreased' action을 더한다. action.menuCode 메뉴의 수량을 1 줄이고, 0이 되면 그 줄을 지운다.
    default:
      throw new Error('모르는 action입니다: ' + action.type);
  }
}

const CartContext = createContext(null);

function CartProvider({ children }) {
  const [cart, dispatch] = useReducer(cartReducer, []);
  return <CartContext value={{ cart, dispatch }}>{children}</CartContext>;
}

function useCart() {
  const context = useContext(CartContext);
  if (context === null) {
    throw new Error('useCart는 CartProvider 안에서 써야 합니다.');
  }
  return context;
}

function CartCount() {
  const { cart } = useCart();
  const count = cart.reduce((sum, item) => sum + item.amount, 0);
  return <p className="count">장바구니 {count}개</p>;
}

function MenuList() {
  const { dispatch } = useCart();
  return (
    <section>
      {menus.map((menu) => (
        <button key={menu.menuCode} className={`add-${menu.menuCode}`} onClick={() => dispatch({ type: 'added', menu })}>
          {menu.menuName} 담기
        </button>
      ))}
    </section>
  );
}

function CartSummary() {
  const { cart } = useCart();
  return (
    <ul className="cart">
      {cart.map((item) => (
        <li key={item.menuCode}>
          {item.menuName} × {item.amount}{' '}
          {/* 2. 「−」 버튼(클래스 이름 decrease)을 두고, 누르면 이 메뉴의 'decreased' action을 보낸다. */}
        </li>
      ))}
    </ul>
  );
}

function App() {
  return (
    <CartProvider>
      <h1>장바구니</h1>
      <CartCount />
      <MenuList />
      <CartSummary />
    </CartProvider>
  );
}

export default App;
