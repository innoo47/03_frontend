import { useEffect, useState } from 'react';

const API_URL = 'http://localhost:8080/api';

function App() {
  const [menus, setMenus] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadMenus() {
      try {
        const response = await fetch(`${API_URL}/menus?orderableStatus=N`);
        if (!response.ok) {
          const body = await response.json();
          throw new Error(body.message);
        }
        setMenus(await response.json());
      } catch (e) {
        setError(e.message);
        setLoading(false);
      }
    }
    loadMenus();
  }, []);

  let content;
  if (loading) {
    content = <p className="loading">불러오는 중...</p>;
  } else if (error) {
    content = <p className="error">{error}</p>;
  } else if (menus.length === 0) {
    content = <p className="empty">품절 메뉴가 없습니다.</p>;
  } else {
    content = (
      <ul className="menu-list">
        {menus.map((menu) => (
          <li key={menu.menuCode}>{menu.menuName}</li>
        ))}
      </ul>
    );
  }

  return (
    <div>
      <h1>품절 메뉴</h1>
      {content}
    </div>
  );
}

export default App;
