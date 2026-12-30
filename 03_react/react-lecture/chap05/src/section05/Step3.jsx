// 5-5 3단계: 2단계에 더해, filter로 메뉴 하나를 뺀 새 배열을 만들어 삭제한다.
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

  return (
    <div>
      <h1>배열 state 추가·삭제·수정</h1>
      <input value={menuName} onChange={(e) => setMenuName(e.target.value)} placeholder="메뉴 이름" />
      <button onClick={handleAdd}>추가</button>
      <ul>
        {menus.map((menu) => (
          <li key={menu.menuCode}>
            {menu.menuName} <button onClick={() => handleDelete(menu.menuCode)}>삭제</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default MenuEditor;
