// 6-5 1단계: 데이터 state와 로딩 state를 두고, 응답을 기다리는 동안 「불러오는 중...」을 보인다.
import { useEffect, useState } from 'react';

const API_URL = 'http://localhost:8080/api';

function CategoryLoadState() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadCategories() {
      const response = await fetch(`${API_URL}/categories`);
      setCategories(await response.json());
      setLoading(false); // 응답을 받으면 로딩이 끝난다.
    }
    loadCategories();
  }, []);

  // 상태마다 보여 줄 화면을 고른다.
  let content;
  if (loading) {
    content = <p>불러오는 중...</p>;
  } else {
    content = (
      <ul>
        {categories.map((category) => (
          <li key={category.categoryCode}>
            {category.categoryCode}. {category.categoryName}
          </li>
        ))}
      </ul>
    );
  }

  return (
    <div>
      <h1>로딩·오류·빈 목록</h1>
      {content}
    </div>
  );
}

export default CategoryLoadState;
