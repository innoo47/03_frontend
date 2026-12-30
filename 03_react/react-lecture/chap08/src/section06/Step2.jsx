// 8-6 2단계: 1단계의 Context 대신 Zustand 스토어에서 필요한 값만 골라 읽는다.
import { useCartStore } from './cartStore.js';

const menus = [
  { menuCode: 1, menuName: '열무김치라떼', menuPrice: 4500 },
  { menuCode: 2, menuName: '우럭스무디', menuPrice: 5000 },
  { menuCode: 3, menuName: '생갈치쉐이크', menuPrice: 6000 },
];

// 메뉴 목록은 addItem 함수만 골라 읽는다.
function MenuList() {
  console.log('MenuList를 다시 그렸다');
  const addItem = useCartStore((state) => state.addItem);
  return (
    <section>
      <h2>메뉴</h2>
      {menus.map((menu) => (
        <button key={menu.menuCode} onClick={() => addItem(menu)}>
          {menu.menuName} 담기
        </button>
      ))}
    </section>
  );
}

// 머리글의 개수 표시와 장바구니 요약은 items를 골라 읽는다.
function CartCount() {
  console.log('CartCount를 다시 그렸다');
  const items = useCartStore((state) => state.items);
  const count = items.reduce((sum, item) => sum + item.amount, 0);
  return <p>장바구니 {count}개</p>;
}

function CartSummary() {
  console.log('CartSummary를 다시 그렸다');
  const items = useCartStore((state) => state.items);
  const clear = useCartStore((state) => state.clear);
  const total = items.reduce((sum, item) => sum + item.menuPrice * item.amount, 0);
  return (
    <section>
      <h2>장바구니</h2>
      <ul>
        {items.map((item) => (
          <li key={item.menuCode}>
            {item.menuName} × {item.amount}
          </li>
        ))}
      </ul>
      <p>합계: {total.toLocaleString()}원</p>
      <button onClick={clear}>비우기</button>
    </section>
  );
}

// Provider로 감싸지 않는다.
function CartStorePage() {
  return (
    <>
      <h1>Zustand로 장바구니 나누어 쓰기</h1>
      <CartCount />
      <MenuList />
      <CartSummary />
    </>
  );
}

export default CartStorePage;
