// 6-5 2단계: 1단계에 더해, 오류 state를 두고 응답 오류와 서버가 꺼진 경우의 문장을 보인다.
import { useEffect, useState } from 'react';

const API_URL = 'http://localhost:8080/api';

function CategoryLoadState() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadCategories() {
      try {
        const response = await fetch(`${API_URL}/categories`);
        if (!response.ok) {
          // 서버가 응답은 했지만 오류이다. 실습 API는 { status, message }를 보낸다.
          const body = await response.json();
          throw new Error(body.message);
        }
        setCategories(await response.json());
      } catch (e) {
        // 서버가 꺼져 있으면 fetch가 TypeError로 실패한다.
        setError(e instanceof TypeError ? '서버에 연결할 수 없습니다.' : e.message);
      } finally {
        setLoading(false); // 성공하든 실패하든 로딩은 끝난다.
      }
    }
    loadCategories();
  }, []);

  // 상태마다 보여 줄 화면을 고른다.
  let content;
  if (loading) {
    content = <p>불러오는 중...</p>;
  } else if (error) {
    content = <p style={{ color: 'crimson' }}>{error}</p>;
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
