import { useState } from 'react';
import { QueryClient, QueryClientProvider, useQuery } from '@tanstack/react-query';

const API_URL = 'http://localhost:8080/api';
const queryClient = new QueryClient();

async function fetchMenus(categoryCode) {
  const response = await fetch(`${API_URL}/menus?categoryCode=${categoryCode}`);
  const body = await response.json();
  if (!response.ok) throw new Error(body.message);
  return body;
}

function MenuList({ categoryCode }) {
  const {
    data: menus,
    isPending,
    error,
  } = useQuery({
    queryKey: ['menus'],
    queryFn: () => fetchMenus(categoryCode),
  });

  if (isPending) return <p>메뉴를 불러오는 중...</p>;
  if (error) return <p className="error">메뉴를 불러오지 못했습니다.</p>;

  return (
    <ul className="menus">
      {menus.map((menu) => (
        <li key={menu.menuCode}>{menu.menuName}</li>
      ))}
    </ul>
  );
}

function App() {
  const [categoryCode, setCategoryCode] = useState(4);

  return (
    <QueryClientProvider client={queryClient}>
      <h1>카테고리별 메뉴</h1>
      <button className="korean" onClick={() => setCategoryCode(4)}>
        한식
      </button>
      <button className="coffee" onClick={() => setCategoryCode(8)}>
        커피
      </button>
      <MenuList categoryCode={categoryCode} />
    </QueryClientProvider>
  );
}

export default App;
