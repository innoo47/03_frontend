// 1-4 2단계: 1단계에 이어, 저장에 성공하면 메뉴 목록을 다시 불러온다.
import { QueryClient, QueryClientProvider, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

const API_URL = 'http://localhost:8080/api';
const queryClient = new QueryClient();

async function fetchCoffees() {
  const response = await fetch(`${API_URL}/menus?categoryCode=8`);
  const body = await response.json();
  if (!response.ok) throw new Error(body.message);
  return body;
}

// 서버의 메뉴를 바꾸는 함수. PUT은 메뉴 하나를 통째로 보낸다.
async function updateMenu(menu) {
  const response = await fetch(`${API_URL}/menus/${menu.menuCode}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(menu),
  });
  const body = await response.json();
  if (!response.ok) throw new Error(body.message);
  return body;
}

function MenuPage() {
  const queryClient = useQueryClient();
  const { data: menus, isPending } = useQuery({ queryKey: ['menus', 8], queryFn: fetchCoffees });

  const mutation = useMutation({
    mutationFn: updateMenu,
    // queryKey가 menus로 시작하는 데이터를 오래된 것으로 표시하고, 화면에서 쓰는 것은 다시 요청한다.
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['menus'] }),
  });

  if (isPending) return <p>메뉴를 불러오는 중...</p>;

  return (
    <div>
      <h1>커피 가격 올리기</h1>
      <ul>
        {menus.map((menu) => (
          <li key={menu.menuCode}>
            {menu.menuName} {menu.menuPrice.toLocaleString()}원{' '}
            <button
              disabled={mutation.isPending}
              onClick={() => mutation.mutate({ ...menu, menuPrice: menu.menuPrice + 500 })}
            >
              500원 올리기
            </button>
          </li>
        ))}
      </ul>
      {mutation.isSuccess && <p>서버에 저장한 가격: {mutation.data.menuPrice.toLocaleString()}원</p>}
      {mutation.error && <p style={{ color: 'crimson' }}>{mutation.error.message}</p>}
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
