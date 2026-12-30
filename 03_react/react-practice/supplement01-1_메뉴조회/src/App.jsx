import { useState } from 'react';
import useFetch from './useFetch.js';
import './App.css';

const API_URL = 'http://localhost:8080/api';

// TODO: 카테고리 목록을 useQuery로 불러온다.
function CategorySelect({ value, onChange }) {
  const { data: categories, loading, error } = useFetch(`${API_URL}/categories`);

  if (loading) return <p className="loading">카테고리를 불러오는 중...</p>;
  if (error) return <p className="error">카테고리를 불러오지 못했습니다.</p>;

  return (
    <select id="category" value={value} onChange={(e) => onChange(e.target.value)}>
      <option value="">전체</option>
      {categories.map((category) => (
        <option key={category.categoryCode} value={category.categoryCode}>
          {category.categoryName}
        </option>
      ))}
    </select>
  );
}

// TODO: 메뉴 목록을 useQuery로 불러온다.
function MenuList({ categoryCode }) {
  const url = categoryCode ? `${API_URL}/menus?categoryCode=${categoryCode}` : `${API_URL}/menus`;
  const { data: menus, loading, error } = useFetch(url);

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

// TODO: 고른 카테고리의 메뉴 개수를 보인다.
function MenuCount({ categoryCode }) {
  return <p className="count">메뉴 -개</p>;
}

function App() {
  const [categoryCode, setCategoryCode] = useState('');

  return (
    <div className="page">
      <h1>카테고리별 메뉴</h1>
      <CategorySelect value={categoryCode} onChange={setCategoryCode} />
      <MenuCount categoryCode={categoryCode} />
      <MenuList categoryCode={categoryCode} />
    </div>
  );
}

export default App;
