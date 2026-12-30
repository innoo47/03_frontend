import { useState } from 'react';

const firstMenus = [
  { menuCode: 1, menuName: '열무김치라떼', orderableStatus: 'Y' },
  { menuCode: 2, menuName: '우럭스무디', orderableStatus: 'Y' },
];

function App() {
  const [menus, setMenus] = useState(firstMenus);
  const [menuName, setMenuName] = useState('');
  const [nextCode, setNextCode] = useState(3);

  function handleAdd() {
    if (menuName.trim() === '') return;
    menus.push({ menuCode: nextCode, menuName: menuName.trim(), orderableStatus: 'Y' });
    setMenus(menus);
    setNextCode(nextCode + 1);
    setMenuName('');
  }

  function handleDelete(menuCode) {
    const index = menus.findIndex((menu) => menu.menuCode === menuCode);
    menus.splice(index, 1);
    setMenus(menus);
  }

  function handleToggle(menuCode) {
    const menu = menus.find((m) => m.menuCode === menuCode);
    menu.orderableStatus = menu.orderableStatus === 'Y' ? 'N' : 'Y';
    setMenus(menus);
  }

  return (
    <div>
      <h1>메뉴 관리</h1>
      <input id="menu-name" value={menuName} onChange={(e) => setMenuName(e.target.value)} placeholder="메뉴 이름" />
      <button className="add" onClick={handleAdd}>
        추가
      </button>
      <ul className="menu-list">
        {menus.map((menu) => (
          <li key={menu.menuCode}>
            {menu.menuName} {menu.orderableStatus === 'N' && <strong className="sold-out">품절</strong>}{' '}
            <button className="toggle" onClick={() => handleToggle(menu.menuCode)}>
              품절 전환
            </button>{' '}
            <button className="delete" onClick={() => handleDelete(menu.menuCode)}>
              삭제
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
