import { menus } from './menus.js';

function App() {
  // TODO: 디자인 명세대로 Tailwind 클래스를 붙인다.
  return (
    <main>
      <h1>오늘의 메뉴</h1>
      <ul>
        {menus.map((menu) => {
          const soldOut = menu.orderableStatus === 'N';
          return (
            <li key={menu.menuCode}>
              <h2>{menu.menuName}</h2>
              <p>{menu.menuPrice.toLocaleString()}원</p>
              <button type="button" disabled={soldOut}>
                {soldOut ? '주문 불가' : '담기'}
              </button>
            </li>
          );
        })}
      </ul>
    </main>
  );
}

export default App;
