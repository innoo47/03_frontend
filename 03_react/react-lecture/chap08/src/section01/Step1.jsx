// 8-1 1단계: 이전 방식. 담기·빼기·비우기 핸들러가 저마다 새 배열을 만들어 setCart에 넘긴다.
import { useState } from 'react';

const menus = [
  { menuCode: 1, menuName: '열무김치라떼', menuPrice: 4500 },
  { menuCode: 2, menuName: '우럭스무디', menuPrice: 5000 },
  { menuCode: 3, menuName: '생갈치쉐이크', menuPrice: 6000 },
];

function CartReducer() {
  const [cart, setCart] = useState([]);

  // 장바구니를 바꾸는 규칙이 핸들러 세 개에 흩어져 있다.
  function handleAdd(menu) {
    const found = cart.find((item) => item.menuCode === menu.menuCode);
    if (found) {
      setCart(cart.map((item) => (item.menuCode === menu.menuCode ? { ...item, amount: item.amount + 1 } : item)));
      return;
    }
    setCart([...cart, { ...menu, amount: 1 }]);
  }

  function handleRemove(menuCode) {
    setCart(cart.filter((item) => item.menuCode !== menuCode));
  }

  function handleClear() {
    setCart([]);
  }

  const total = cart.reduce((sum, item) => sum + item.menuPrice * item.amount, 0);

  return (
    <div>
      <h1>useState로 장바구니 다루기</h1>
      {menus.map((menu) => (
        <button key={menu.menuCode} onClick={() => handleAdd(menu)}>
          {menu.menuName} 담기
        </button>
      ))}
      <ul>
        {cart.map((item) => (
          <li key={item.menuCode}>
            {item.menuName} × {item.amount}{' '}
            <button onClick={() => handleRemove(item.menuCode)}>빼기</button>
          </li>
        ))}
      </ul>
      <p>합계: {total.toLocaleString()}원</p>
      <button onClick={handleClear}>비우기</button>
    </div>
  );
}

export default CartReducer;
