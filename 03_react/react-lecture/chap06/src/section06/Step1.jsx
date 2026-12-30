// 6-6 1단계: 체크 칸 state를 의존성 배열에 넣어, 값이 바뀔 때마다 다시 요청한다.
import { useEffect, useState } from 'react';

const API_URL = 'http://localhost:8080/api';

function MenusByStatus() {
  const [onlyOrderable, setOnlyOrderable] = useState(false);
  const [menus, setMenus] = useState([]);

  useEffect(() => {
    async function loadMenus() {
      const query = onlyOrderable ? '?orderableStatus=Y' : '';
      const response = await fetch(`${API_URL}/menus${query}`);
      const data = await response.json();
      setMenus(data); // 늦게 온 이전 응답도 그대로 화면에 넣는다.
    }
    loadMenus();
  }, [onlyOrderable]); // effect 안에서 쓰는 state는 의존성 배열에 넣는다.

  return (
    <div>
      <h1>값이 바뀔 때 다시 요청하기</h1>
      <label>
        <input type="checkbox" checked={onlyOrderable} onChange={(e) => setOnlyOrderable(e.target.checked)} /> 주문할
        수 있는 메뉴만
      </label>
      <p>메뉴 {menus.length}개</p>
      <ul>
        {menus.map((menu) => (
          <li key={menu.menuCode}>
            {menu.menuName} {menu.orderableStatus === 'N' && <strong>품절</strong>}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default MenusByStatus;
