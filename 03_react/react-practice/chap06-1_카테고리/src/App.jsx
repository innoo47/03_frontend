import { useEffect, useState } from 'react';
import './App.css';

const API_URL = 'http://localhost:8080/api';

function App() {
  const [categories, setCategories] = useState([]);

  // TODO: 처음 화면에 나타난 뒤 GET /api/categories로 카테고리를 불러와 state에 넣는다.

  return (
    <div>
      <h1>카테고리</h1>
      <p className="count">카테고리 {categories.length}개</p>
      <ul className="category-list">
        {/* TODO: 카테고리마다 li를 하나씩 그린다. */}
      </ul>
    </div>
  );
}

export default App;
