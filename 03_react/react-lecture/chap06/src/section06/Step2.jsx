// 6-6 2단계: 1단계에 더해, ignore 변수와 정리 함수로 늦게 온 이전 응답을 버린다.
import { useEffect, useState } from 'react';

const API_URL = 'http://localhost:8080/api';

function MenusByStatus() {
  const [onlyOrderable, setOnlyOrderable] = useState(false);
  const [menus, setMenus] = useState([]);

  useEffect(() => {
    let ignore = false; // 이 effect가 보낸 요청의 결과를 버려야 하는지 표시한다.

    async function loadMenus() {
      const query = onlyOrderable ? '?orderableStatus=Y' : '';
      const response = await fetch(`${API_URL}/menus${query}`);
      const data = await response.json();
      if (!ignore) {
        setMenus(data); // 정리된 effect(오래된 요청)의 결과는 화면에 넣지 않는다.
      }
    }
    loadMenus();

    // 값이 바뀌어 다음 effect를 실행하기 전에, 그리고 화면에서 사라질 때 불린다.
    return () => {
      ignore = true;
    };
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
