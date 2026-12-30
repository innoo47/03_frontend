import { useEffect, useState } from 'react';
import useFetch from './useFetch.js';
import './App.css';

const API_URL = 'http://localhost:8080/api';

// 카테고리 고르기: useFetch로 카테고리 목록을 불러온다.
function CategorySelect({ value, onChange }) {
  const { data: categories, loading, error } = useFetch(`${API_URL}/categories`);

  if (loading) return <p className="loading">카테고리를 불러오는 중...</p>;
  if (error) return <p className="error">카테고리를 불러오지 못했습니다.</p>;

  return (
    <select id="category" value={value} onChange={(e) => onChange(e.target.value)}>
      <option value="">전체</option>
      {categories?.map((category) => (
        <option key={category.categoryCode} value={category.categoryCode}>
          {category.categoryName}
        </option>
      ))}
    </select>
  );
}

// 메뉴 목록: 아직 useEffect로 직접 불러온다.
// TODO: useFetch로 바꾼다.
function MenuList({ categoryCode }) {
  const [menus, setMenus] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let ignore = false;
    const url = categoryCode ? `${API_URL}/menus?categoryCode=${categoryCode}` : `${API_URL}/menus`;

    async function load() {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch(url);
        const body = await response.json();
        if (!response.ok) throw new Error(body.message);
        if (!ignore) setMenus(body);
      } catch (err) {
        if (!ignore) setError(err);
      } finally {
        if (!ignore) setLoading(false);
      }
    }

    load();
    return () => {
      ignore = true;
    };
  }, [categoryCode]);

  if (loading) return <p className="loading">메뉴를 불러오는 중...</p>;
  if (error) return <p className="error">메뉴를 불러오지 못했습니다.</p>;

  return (
    <ul className="menus">
      {menus.map((menu) => (
        <li key={menu.menuCode}>
          {menu.menuName} {menu.menuPrice.toLocaleString()}원
        </li>
      ))}
    </ul>
  );
}

function App() {
  const [categoryCode, setCategoryCode] = useState('');

  return (
    <div className="page">
      <h1>카테고리별 메뉴</h1>
      <CategorySelect value={categoryCode} onChange={setCategoryCode} />
      <MenuList categoryCode={categoryCode} />
    </div>
  );
}

export default App;
