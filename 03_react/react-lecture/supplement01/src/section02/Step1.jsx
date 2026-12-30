// 1-2 1단계: useFetch 대신 useQuery로 메뉴 목록을 불러온다. 같은 queryKey는 데이터를 함께 쓴다.
import { useState } from 'react';
import { QueryClient, QueryClientProvider, useQuery } from '@tanstack/react-query';

const API_URL = 'http://localhost:8080/api';

// 불러온 데이터를 보관하는 곳. 다시 그릴 때 새로 만들지 않도록 컴포넌트 밖에서 한 번만 만든다.
const queryClient = new QueryClient();

// 데이터를 돌려주는 함수. 실패하면 오류를 던진다.
async function fetchMenus() {
  const response = await fetch(`${API_URL}/menus`);
  const body = await response.json();
  if (!response.ok) throw new Error(body.message);
  return body;
}

function MenuCount() {
  const { data: menus } = useQuery({ queryKey: ['menus'], queryFn: fetchMenus });
  return <p>메뉴 {menus ? menus.length : '-'}개</p>;
}

function MenuList() {
  // MenuCount와 queryKey가 같으므로 요청 하나의 결과를 나누어 쓴다.
  const { data: menus, isPending, error } = useQuery({ queryKey: ['menus'], queryFn: fetchMenus });

  if (isPending) return <p>메뉴를 불러오는 중...</p>;
  if (error) return <p style={{ color: 'crimson' }}>메뉴를 불러오지 못했습니다.</p>;

  return (
    <ul>
      {menus.slice(0, 5).map((menu) => (
        <li key={menu.menuCode}>
          {menu.menuName} {menu.menuPrice.toLocaleString()}원
        </li>
      ))}
    </ul>
  );
}

function MenuPage() {
  const [open, setOpen] = useState(true);

  return (
    <div>
      <h1>useQuery로 메뉴 불러오기</h1>
      <MenuCount />
      <button onClick={() => setOpen(!open)}>{open ? '목록 닫기' : '목록 열기'}</button>
      {/* 닫았다 열어도 보관해 둔 데이터를 바로 보여 준다. */}
      {open && <MenuList />}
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
