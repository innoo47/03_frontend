// 1-3 2단계: 1단계에 이어, staleTime으로 1분 동안은 다시 요청하지 않게 한다.
import { useState } from 'react';
import { QueryClient, QueryClientProvider, useQuery } from '@tanstack/react-query';

const API_URL = 'http://localhost:8080/api';
const queryClient = new QueryClient();

const categories = [
  { categoryCode: 4, categoryName: '한식' },
  { categoryCode: 8, categoryName: '커피' },
  { categoryCode: 10, categoryName: '기타' },
];

async function fetchMenus(categoryCode) {
  const response = await fetch(`${API_URL}/menus?categoryCode=${categoryCode}`);
  const body = await response.json();
  if (!response.ok) throw new Error(body.message);
  return body;
}

function MenuList({ categoryCode }) {
  const { data: menus, isPending, isFetching, error } = useQuery({
    // 요청에 쓰는 값을 queryKey에 넣는다. 값마다 데이터를 따로 보관한다.
    queryKey: ['menus', categoryCode],
    queryFn: () => fetchMenus(categoryCode),
    // 불러온 지 1분이 지나기 전에는 최신 데이터로 보고 다시 요청하지 않는다.
    staleTime: 60 * 1000,
  });

  if (isPending) return <p>메뉴를 불러오는 중...</p>;
  if (error) return <p style={{ color: 'crimson' }}>메뉴를 불러오지 못했습니다.</p>;

  return (
    <>
      <ul>
        {menus.map((menu) => (
          <li key={menu.menuCode}>
            {menu.menuName} {menu.menuPrice.toLocaleString()}원
          </li>
        ))}
      </ul>
      {/* 보관해 둔 데이터를 보여 주면서 뒤에서 다시 요청하는 동안에도 true이다. */}
      <p>{isFetching ? '서버에 다시 확인하는 중...' : '확인 끝'}</p>
    </>
  );
}

function MenuPage() {
  const [categoryCode, setCategoryCode] = useState(4);

  return (
    <div>
      <h1>카테고리별 메뉴</h1>
      {categories.map((category) => (
        <button key={category.categoryCode} onClick={() => setCategoryCode(category.categoryCode)}>
          {category.categoryName}
        </button>
      ))}
      <MenuList categoryCode={categoryCode} />
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <MenuPage />
    </QueryClientProvider>
  );
}

export default App;
