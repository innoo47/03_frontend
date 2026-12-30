import { useEffect, useState } from 'react';
import './App.css';

const API_URL = 'http://localhost:8080/api';

const categories = [
  { categoryCode: 4, categoryName: '한식' },
  { categoryCode: 6, categoryName: '일식' },
  { categoryCode: 8, categoryName: '커피' },
  { categoryCode: 10, categoryName: '기타' },
  { categoryCode: 3, categoryName: '디저트' },
];

function App() {
  const [categoryCode, setCategoryCode] = useState('4');
  const [menus, setMenus] = useState([]);

  // TODO: categoryCode가 바뀔 때마다 GET /api/menus?categoryCode=…로 다시 요청한다.

  return (
    <div>
      <h1>카테고리별 메뉴</h1>
      <select id="category" value={categoryCode} onChange={(e) => setCategoryCode(e.target.value)}>
        {categories.map((category) => (
          <option key={category.categoryCode} value={category.categoryCode}>
            {category.categoryName}
          </option>
        ))}
      </select>
      {/* TODO: 메뉴가 없으면 안내 문구를, 있으면 목록을 보인다. */}
      <ul className="menu-list"></ul>
    </div>
  );
}

export default App;
