import { useEffect, useState } from 'react';

const API_URL = 'http://localhost:8080/api';

function App() {
  const [menus, setMenus] = useState([]);

  useEffect(() => {
    async function loadMenus() {
      const response = await fetch(`${API_URL}/menus?orderableStatus=Y`);
      const data = await response.json();
      setMenus(data);
    }
    loadMenus();
  }, []);

  return (
    <div>
      <h1>주문할 수 있는 메뉴</h1>
      <p className="count">메뉴 {menus.length}개</p>
      <ul className="menu-list">
        {menus.map((menu) => (
          <li key={menu.code}>
            {menu.name} {menu.price}원
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
