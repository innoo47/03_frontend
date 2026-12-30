import { useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router';

const menus = [
  { menuCode: 1, menuName: '열무김치라떼', menuPrice: 4500 },
  { menuCode: 3, menuName: '생갈치쉐이크', menuPrice: 6000 },
  { menuCode: 2, menuName: '우럭스무디', menuPrice: 5000 },
];

function MenuList() {
  // 1. 이 줄을 지우고 useSearchParams로 주소의 쿼리 스트링을 읽는다.
  const [sort, setSort] = useState('asc');
  // 2. sort 값은 주소의 sort 값에서 읽는다. 값이 없으면 'asc'로 둔다.

  const shownMenus = [...menus].sort((a, b) =>
    sort === 'asc' ? a.menuPrice - b.menuPrice : b.menuPrice - a.menuPrice,
  );

  return (
    <section>
      <h2>메뉴 목록</h2>
      {/* 3. 두 버튼은 setSort 대신 주소의 sort 값을 asc, desc로 바꾼다. */}
      <button className="sort-asc" onClick={() => setSort('asc')}>낮은 가격순</button>
      <button className="sort-desc" onClick={() => setSort('desc')}>높은 가격순</button>
      <ul className="menu-list">
        {shownMenus.map((menu) => (
          <li key={menu.menuCode}>
            {menu.menuName} {menu.menuPrice.toLocaleString()}원
          </li>
        ))}
      </ul>
    </section>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route index element={<MenuList />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
