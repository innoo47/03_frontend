import { useState } from 'react';
import { QueryClient, QueryClientProvider, useQuery } from '@tanstack/react-query';

const API_URL = 'http://localhost:8080/api';

// 없는 메뉴는 다시 요청해도 없으므로 다시 시도하지 않는다.
const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });

async function fetchMenu(menuCode) {
  const response = await fetch(`${API_URL}/menus/${menuCode}`);
  return response.json();
}

function MenuDetail({ menuCode }) {
  const {
    data: menu,
    isPending,
    error,
  } = useQuery({
    queryKey: ['menus', 'detail', menuCode],
    queryFn: () => fetchMenu(menuCode),
  });

  if (isPending) return <p>메뉴를 불러오는 중...</p>;
  if (error) return <p className="error">{error.message}</p>;

  return (
    <p className="menu">
      {menu.menuCode}번 {menu.menuName} {menu.menuPrice.toLocaleString()}원
    </p>
  );
}

function App() {
  const [menuCode, setMenuCode] = useState(1);

  return (
    <QueryClientProvider client={queryClient}>
      <h1>메뉴 상세</h1>
      {[1, 2, 99].map((code) => (
        <button key={code} className={`code-${code}`} onClick={() => setMenuCode(code)}>
          {code}번
        </button>
      ))}
      <MenuDetail menuCode={menuCode} />
    </QueryClientProvider>
  );
}

export default App;
