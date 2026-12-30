// 5-2 3단계: 2단계에 더해, 메뉴 코드를 key로 쓴 목록을 옆에 둔다.
import { useState } from 'react';

const firstMenus = [
  { menuCode: 1, menuName: '열무김치라떼' },
  { menuCode: 2, menuName: '우럭스무디' },
];

function KeyCompare() {
  const [menus, setMenus] = useState(firstMenus);

  function handleAdd() {
    // 새 메뉴를 배열 맨 앞에 넣는다.
    setMenus([{ menuCode: 3, menuName: '생갈치쉐이크' }, ...menus]);
  }

  return (
    <div>
      <h1>key</h1>
      <p>두 목록의 입력 칸에 메모를 적은 뒤 「맨 앞에 추가」를 누른다.</p>
      <button onClick={handleAdd} disabled={menus.length > 2}>
        맨 앞에 추가
      </button>

      <div style={{ display: 'flex', gap: '40px' }}>
        {/* 1. 배열 인덱스를 key로 쓴 목록 */}
        <div>
          <h2>key = 배열 인덱스</h2>
          <ul className="index-key">
            {menus.map((menu, index) => (
              <li key={index}>
                {menu.menuName} <input placeholder="메모" />
              </li>
            ))}
          </ul>
        </div>

        {/* 2. 데이터의 고유한 값(메뉴 코드)을 key로 쓴 목록 */}
        <div>
          <h2>key = 메뉴 코드</h2>
          <ul className="code-key">
            {menus.map((menu) => (
              <li key={menu.menuCode}>
                {menu.menuName} <input placeholder="메모" />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default KeyCompare;
