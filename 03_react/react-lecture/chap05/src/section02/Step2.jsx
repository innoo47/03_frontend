// 5-2 2단계: 1단계의 li에 배열 인덱스를 key로 붙인다.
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
      <p>입력 칸에 메모를 적은 뒤 「맨 앞에 추가」를 누른다.</p>
      <button onClick={handleAdd} disabled={menus.length > 2}>
        맨 앞에 추가
      </button>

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
    </div>
  );
}

export default KeyCompare;
