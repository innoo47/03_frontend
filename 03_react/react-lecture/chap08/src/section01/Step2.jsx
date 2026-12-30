// 8-1 2단계: 1단계의 핸들러에 흩어진 규칙을 cartReducer에 모으고, 버튼은 dispatch만 부른다.
import { useReducer } from 'react';
import { cartReducer } from './cartReducer.js';

const menus = [
  { menuCode: 1, menuName: '열무김치라떼', menuPrice: 4500 },
  { menuCode: 2, menuName: '우럭스무디', menuPrice: 5000 },
  { menuCode: 3, menuName: '생갈치쉐이크', menuPrice: 6000 },
];

function CartReducer() {
  // useReducer(reducer, 처음 state)는 [지금 state, dispatch 함수]를 돌려준다.
  const [cart, dispatch] = useReducer(cartReducer, []);

  const total = cart.reduce((sum, item) => sum + item.menuPrice * item.amount, 0);

  return (
    <div>
      <h1>useReducer로 장바구니 다루기</h1>
      {menus.map((menu) => (
        // 무엇이 일어났는지를 action 객체로 dispatch에 넘긴다.
        <button key={menu.menuCode} onClick={() => dispatch({ type: 'added', menu })}>
          {menu.menuName} 담기
        </button>
      ))}
      <ul>
        {cart.map((item) => (
          <li key={item.menuCode}>
            {item.menuName} × {item.amount}{' '}
            <button onClick={() => dispatch({ type: 'removed', menuCode: item.menuCode })}>빼기</button>
          </li>
        ))}
      </ul>
      <p>합계: {total.toLocaleString()}원</p>
      <button onClick={() => dispatch({ type: 'cleared' })}>비우기</button>
    </div>
  );
}

export default CartReducer;
