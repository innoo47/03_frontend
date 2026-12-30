import { useEffect, useState } from 'react';

const API_URL = 'http://localhost:8080/api';

function App() {
  const [menuCode, setMenuCode] = useState(1);
  const [menu, setMenu] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      try {
        const response = await fetch(`${API_URL}/menus/${menuCode}`, { signal: controller.signal });
        setMenu(await response.json());
      } catch (err) {
        if (err.name === 'AbortError') {
          console.log(`${menuCode}번 요청을 취소했다`);
          return;
        }
        throw err;
      }
    }

    load();

    return controller.abort();
  }, [menuCode]);

  return (
    <div>
      <h1>메뉴 상세</h1>
      {[1, 2, 3].map((code) => (
        <button key={code} className={`code-${code}`} onClick={() => setMenuCode(code)}>
          {code}번
        </button>
      ))}
      {menu && (
        <p className="menu">
          {menu.menuCode}번 {menu.menuName} {menu.menuPrice.toLocaleString()}원
        </p>
      )}
    </div>
  );
}

export default App;
