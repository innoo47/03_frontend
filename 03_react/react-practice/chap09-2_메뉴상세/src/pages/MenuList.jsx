import { useEffect, useState } from 'react';
import { Link } from 'react-router';

const API_URL = 'http://localhost:8080/api';

function MenuList() {
  const [menus, setMenus] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      try {
        const response = await fetch(`${API_URL}/menus`, { signal: controller.signal });
        const body = await response.json();
        if (!response.ok) throw new Error(body.message);
        setMenus(body);
      } catch (err) {
        if (err.name !== 'AbortError') setError(err.message);
      }
    }

    load();
    return () => controller.abort();
  }, []);

  if (error) return <p className="error">{error}</p>;

  return (
    <section>
      <h2>메뉴 목록</h2>
      <ul className="menu-list">
        {menus.map((menu) => (
          <li key={menu.menuCode}>
            <Link to={`/menus/${menu.menuCode}`}>{menu.menuName}</Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default MenuList;
