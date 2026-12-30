// 9-5 1단계: 이전 방식. 필터 값을 state에 두고, 그 값으로 메뉴를 다시 불러온다.
import { useEffect, useState } from 'react';
import { Link, Route, Routes } from 'react-router';

const API_URL = 'http://localhost:8080/api';

function MenuList() {
  // 필터 값이 state에 있으므로 새로 고치면 처음 값(false)으로 돌아간다.
  const [onlyOrderable, setOnlyOrderable] = useState(false);
  const [menus, setMenus] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    const url = onlyOrderable ? `${API_URL}/menus?orderableStatus=Y` : `${API_URL}/menus`;

    async function load() {
      try {
        const response = await fetch(url, { signal: controller.signal });
        const body = await response.json();
        if (!response.ok) throw new Error(body.message);
        setMenus(body);
        setError(null);
      } catch (err) {
        if (err.name !== 'AbortError') setError(err.message);
      }
    }

    load();
    return () => controller.abort();
  }, [onlyOrderable]);

  function handleChange(e) {
    setOnlyOrderable(e.target.checked);
  }

  return (
    <div>
      <h1>메뉴 목록</h1>
      <label>
        <input type="checkbox" checked={onlyOrderable} onChange={handleChange} /> 주문 가능한 메뉴만
      </label>
      {error ? <p style={{ color: 'crimson' }}>{error}</p> : <p>{menus.length}개</p>}
      <ul>
        {menus.map((menu) => (
          <li key={menu.menuCode}>{menu.menuName}</li>
        ))}
      </ul>
    </div>
  );
}

function OrderableFilter() {
  return (
    <Routes>
      <Route index element={<Link to="/menus">메뉴 목록으로</Link>} />
      <Route path="menus" element={<MenuList />} />
    </Routes>
  );
}

export default OrderableFilter;
