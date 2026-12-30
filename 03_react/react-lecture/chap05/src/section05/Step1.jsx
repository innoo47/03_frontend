// 5-5 1단계: push로 state 배열을 직접 고친 뒤 같은 배열을 set 함수에 넘겨 본다(이전 방식).
import { useState } from 'react';

const firstMenus = [
  { menuCode: 1, menuName: '열무김치라떼', orderableStatus: 'Y' },
  { menuCode: 2, menuName: '우럭스무디', orderableStatus: 'Y' },
];

function MenuEditor() {
  const [menus, setMenus] = useState(firstMenus);
  const [menuName, setMenuName] = useState('');

  // 잘못 쓴 예: 같은 배열에 push한 뒤 같은 배열을 넘기므로 React가 다시 그리지 않는다.
  function handleAdd() {
    if (menuName.trim() === '') return; // 빈 이름은 넣지 않는다.
    menus.push({ menuCode: menus.length + 1, menuName: menuName.trim(), orderableStatus: 'Y' });
    setMenus(menus);
    console.log('push한 뒤 메뉴 수:', menus.length);
  }

  return (
    <div>
      <h1>배열 state 추가·삭제·수정</h1>
      <input value={menuName} onChange={(e) => setMenuName(e.target.value)} placeholder="메뉴 이름" />
      <button onClick={handleAdd}>추가</button>
      <ul>
        {menus.map((menu) => (
          <li key={menu.menuCode}>{menu.menuName}</li>
        ))}
      </ul>
    </div>
  );
}

export default MenuEditor;
