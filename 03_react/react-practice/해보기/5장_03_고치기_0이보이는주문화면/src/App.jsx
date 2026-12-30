import { useState } from 'react';

const menus = [
  { menuCode: 1, menuName: '열무김치라떼', stock: 3 },
  { menuCode: 5, menuName: '앙버터김치찜', stock: 0 },
  { menuCode: 2, menuName: '우럭스무디', stock: 5 },
];

function App() {
  const [cartCount, setCartCount] = useState(0);

  return (
    <div>
      <h1>주문 화면</h1>
      <p className="cart-line">{cartCount && <span>장바구니 {cartCount}개</span>}</p>
      <ul>
        {menus.map((menu) => (
          <li key={menu.menuCode}>
            {menu.menuName} {menu.stock && <span className="stock">남은 수량 {menu.stock}개</span>}
          </li>
        ))}
      </ul>
      <button className="add" onClick={() => setCartCount(cartCount + 1)}>
        장바구니에 담기
      </button>
    </div>
  );
}

export default App;
