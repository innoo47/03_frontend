import { CartProvider, useCart } from './CartContext.jsx';
import './App.css';

const menus = [
  { menuCode: 1, menuName: '열무김치라떼', menuPrice: 4500 },
  { menuCode: 2, menuName: '우럭스무디', menuPrice: 5000 },
  { menuCode: 3, menuName: '생갈치쉐이크', menuPrice: 6000 },
];

// 머리글은 CartProvider 밖에 있어서 useCart()를 부를 수 없다.
function Header() {
  return (
    <header>
      <h1>메뉴 주문</h1>
      {/* TODO: 장바구니 개수를 <p className="count">장바구니 N개</p>로 보인다. */}
    </header>
  );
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
  const { cart, dispatch } = useCart();
  const total = cart.reduce((sum, item) => sum + item.menuPrice * item.amount, 0);
  return (
    <section>
      <h2>장바구니</h2>
      <ul className="cart">
        {cart.map((item) => (
          <li key={item.menuCode}>
            {item.menuName} × {item.amount}{' '}
            <button className="remove" onClick={() => dispatch({ type: 'removed', menuCode: item.menuCode })}>
              빼기
            </button>
          </li>
        ))}
      </ul>
      <p className="total">합계: {total.toLocaleString()}원</p>
      <button className="clear" onClick={() => dispatch({ type: 'cleared' })}>
        비우기
      </button>
    </section>
  );
}

function App() {
  return (
    <div className="page">
      <Header />
      <CartProvider>
        <MenuList />
        <CartSummary />
      </CartProvider>
    </div>
  );
}

export default App;
