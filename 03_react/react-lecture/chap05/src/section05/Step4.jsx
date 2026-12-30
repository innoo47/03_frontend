// 5-5 4단계: 3단계에 더해, map으로 메뉴 하나의 품절 상태를 바꾼다.
import { useState } from 'react';

const firstMenus = [
  { menuCode: 1, menuName: '열무김치라떼', orderableStatus: 'Y' },
  { menuCode: 2, menuName: '우럭스무디', orderableStatus: 'Y' },
];

function MenuEditor() {
  const [menus, setMenus] = useState(firstMenus);
  const [menuName, setMenuName] = useState('');
  const [nextCode, setNextCode] = useState(3);

  // 1. 추가: 기존 배열을 펼치고 끝에 새 객체를 붙인 새 배열을 만든다.
  function handleAdd() {
    if (menuName.trim() === '') return; // 빈 이름은 넣지 않는다.
    setMenus([...menus, { menuCode: nextCode, menuName: menuName.trim(), orderableStatus: 'Y' }]);
    setNextCode(nextCode + 1);
    setMenuName('');
  }

  // 2. 삭제: filter로 그 메뉴만 뺀 새 배열을 만든다.
  function handleDelete(menuCode) {
    setMenus(menus.filter((menu) => menu.menuCode !== menuCode));
  }

  // 3. 수정: map으로 그 메뉴만 새 객체로 바꾼 새 배열을 만든다.
  function handleToggle(menuCode) {
    setMenus(
      menus.map((menu) =>
        menu.menuCode === menuCode
          ? { ...menu, orderableStatus: menu.orderableStatus === 'Y' ? 'N' : 'Y' }
          : menu,
      ),
    );
  }

  return (
    <div>
      <h1>배열 state 추가·삭제·수정</h1>
      <input value={menuName} onChange={(e) => setMenuName(e.target.value)} placeholder="메뉴 이름" />
      <button onClick={handleAdd}>추가</button>
      <ul>
        {menus.map((menu) => (
          <li key={menu.menuCode}>
            {menu.menuName} {menu.orderableStatus === 'N' && <strong>품절</strong>}{' '}
            <button onClick={() => handleToggle(menu.menuCode)}>품절 전환</button>{' '}
            <button onClick={() => handleDelete(menu.menuCode)}>삭제</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default MenuEditor;
