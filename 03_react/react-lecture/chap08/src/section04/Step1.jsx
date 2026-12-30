// 8-4 1단계: Context와 useReducer를 묶은 CartProvider와 useCart로 장바구니를 나누어 쓴다.
import { CartProvider, useCart } from './CartContext.jsx';

const menus = [
  { menuCode: 1, menuName: '열무김치라떼', menuPrice: 4500 },
  { menuCode: 2, menuName: '우럭스무디', menuPrice: 5000 },
  { menuCode: 3, menuName: '생갈치쉐이크', menuPrice: 6000 },
];

// 메뉴 목록은 dispatch만 쓴다.
function MenuList() {
  const { dispatch } = useCart();
  return (
    <section>
      <h2>메뉴</h2>
      {menus.map((menu) => (
        <button key={menu.menuCode} onClick={() => dispatch({ type: 'added', menu })}>
          {menu.menuName} 담기
        </button>
      ))}
    </section>
  );
}

// 머리글의 개수 표시와 장바구니 요약은 cart만 쓴다.
function CartCount() {
  const { cart } = useCart();
  const count = cart.reduce((sum, item) => sum + item.amount, 0);
  return <p>장바구니 {count}개</p>;
}

function CartSummary() {
  const { cart, dispatch } = useCart();
  const total = cart.reduce((sum, item) => sum + item.menuPrice * item.amount, 0);
  return (
    <section>
      <h2>장바구니</h2>
      <ul>
        {cart.map((item) => (
          <li key={item.menuCode}>
            {item.menuName} × {item.amount}
          </li>
        ))}
      </ul>
      <p>합계: {total.toLocaleString()}원</p>
      <button onClick={() => dispatch({ type: 'cleared' })}>비우기</button>
    </section>
  );
}

function CartPage() {
  return (
    <CartProvider>
      <h1>Context와 useReducer로 장바구니 나누어 쓰기</h1>
      <CartCount />
      <MenuList />
      <CartSummary />
    </CartProvider>
  );
}

export default CartPage;
