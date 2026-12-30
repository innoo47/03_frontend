// 9-4 2단계: 1단계에 더해, 꺼낸 categoryCode로 메뉴를 불러오고 의존성 배열에 넣는다.
import { useEffect, useState } from 'react';
import { NavLink, Outlet, Route, Routes, useParams } from 'react-router';

const API_URL = 'http://localhost:8080/api';

// 위 카테고리(식사·음료·디저트)를 뺀 카테고리 링크
function CategoryNav() {
  const [categories, setCategories] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      try {
        const response = await fetch(`${API_URL}/categories`, { signal: controller.signal });
        const body = await response.json();
        if (!response.ok) throw new Error(body.message);
        setCategories(body.filter((c) => c.refCategoryCode !== null));
        setError(null);
      } catch (err) {
        if (err.name !== 'AbortError') setError(err.message);
      }
    }

    load();
    return () => controller.abort();
  }, []);

  if (error) return <p style={{ color: 'crimson' }}>{error}</p>;

  return (
    <nav>
      {categories.map((c) => (
        <NavLink key={c.categoryCode} to={`/categories/${c.categoryCode}`} style={{ marginRight: 8 }}>
          {c.categoryName}
        </NavLink>
      ))}
    </nav>
  );
}

function CategoryMenus() {
  // 1. 주소의 :categoryCode 자리 값을 꺼낸다. 값은 늘 문자열이다.
  const { categoryCode } = useParams();
  const [menus, setMenus] = useState([]);
  const [error, setError] = useState(null);

  // 2. 같은 화면에서 다른 카테고리로 옮겨도 컴포넌트는 그대로이므로, 의존성 배열에 categoryCode를 넣는다.
  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      try {
        const response = await fetch(`${API_URL}/menus?categoryCode=${categoryCode}`, { signal: controller.signal });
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
  }, [categoryCode]);

  return (
    <section>
      <h2>{categoryCode}번 카테고리 메뉴</h2>
      {/* 3. 요청이 실패하면 목록 대신 오류 문구를 보인다. */}
      {error ? (
        <p style={{ color: 'crimson' }}>{error}</p>
      ) : (
        <ul>
          {menus.map((menu) => (
            <li key={menu.menuCode}>{menu.menuName}</li>
          ))}
        </ul>
      )}
    </section>
  );
}

function CategoryLayout() {
  return (
    <div>
      <h1>카테고리별 메뉴</h1>
      <CategoryNav />
      <Outlet />
    </div>
  );
}

function CategoryRoutes() {
  return (
    <Routes>
      <Route path="/" element={<CategoryLayout />}>
        <Route index element={<p>카테고리를 고르세요.</p>} />
        {/* :이름 자리는 어떤 글자든 받아서 useParams로 꺼낸다. */}
        <Route path="categories/:categoryCode" element={<CategoryMenus />} />
      </Route>
    </Routes>
  );
}

export default CategoryRoutes;
