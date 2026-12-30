// 9-5 2단계: 1단계의 state 대신 useSearchParams로 필터 값을 주소의 쿼리 스트링에 둔다.
import { useEffect, useState } from 'react';
import { Link, Route, Routes, useSearchParams } from 'react-router';

const API_URL = 'http://localhost:8080/api';

function MenuList() {
  // 1. 주소의 ?뒤 쿼리 스트링을 읽고 바꾸는 Hook이다.
  const [searchParams, setSearchParams] = useSearchParams();
  const onlyOrderable = searchParams.get('orderable') === 'Y';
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
    // 2. 쿼리 스트링을 바꾸면 주소가 바뀌고 방문 기록에 한 줄이 쌓인다.
    setSearchParams(e.target.checked ? { orderable: 'Y' } : {});
  }

  return (
    <div>
      <h1>메뉴 목록</h1>
      <label>
        {/* 3. 화면 값은 state가 아니라 주소에서 읽는다. */}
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
