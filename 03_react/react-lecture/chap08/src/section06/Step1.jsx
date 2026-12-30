// 8-6 1단계: 이전 방식. 8-4의 CartProvider와 useCart로 장바구니를 나누어 쓰고, 다시 그리는 컴포넌트를 콘솔로 본다.
import { CartProvider, useCart } from '../section04/CartContext.jsx';

const menus = [
  { menuCode: 1, menuName: '열무김치라떼', menuPrice: 4500 },
  { menuCode: 2, menuName: '우럭스무디', menuPrice: 5000 },
  { menuCode: 3, menuName: '생갈치쉐이크', menuPrice: 6000 },
];

// 메뉴 목록은 dispatch만 쓰지만, Context 값이 바뀌면 함께 다시 그려진다.
function MenuList() {
  console.log('MenuList를 다시 그렸다');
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

function CartCount() {
  console.log('CartCount를 다시 그렸다');
  const { cart } = useCart();
  const count = cart.reduce((sum, item) => sum + item.amount, 0);
  return <p>장바구니 {count}개</p>;
}

function CartSummary() {
  console.log('CartSummary를 다시 그렸다');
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

// 장바구니를 쓰는 컴포넌트를 모두 CartProvider로 감싼다.
function CartStorePage() {
  return (
    <CartProvider>
      <h1>Context와 useReducer로 장바구니 나누어 쓰기</h1>
      <CartCount />
      <MenuList />
      <CartSummary />
    </CartProvider>
  );
}

export default CartStorePage;
