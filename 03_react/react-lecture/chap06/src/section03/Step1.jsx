// 6-3 1단계: effect 안에서 실습 API에 메뉴 목록을 요청하고, 받은 데이터를 state에 넣는다.
import { useEffect, useState } from 'react';

const API_URL = 'http://localhost:8080/api';

function MenuListFetch() {
  const [menus, setMenus] = useState([]);

  useEffect(() => {
    // effect 함수에는 async를 붙이지 않는다. 안에 async 함수를 만들고 바로 부른다.
    async function loadMenus() {
      const response = await fetch(`${API_URL}/menus`);
      const data = await response.json();
      setMenus(data); // state를 바꾸면 React가 목록을 다시 그린다.
    }
    loadMenus();
  }, []); // 처음 화면에 나타난 뒤 한 번만 요청한다.

  return (
    <div>
      <h1>메뉴 목록 불러오기</h1>
      <p>메뉴 {menus.length}개</p>
      <ul>
        {menus.map((menu) => (
          <li key={menu.menuCode}>
            {menu.menuName} {menu.menuPrice.toLocaleString()}원
          </li>
        ))}
      </ul>
    </div>
  );
}

export default MenuListFetch;
