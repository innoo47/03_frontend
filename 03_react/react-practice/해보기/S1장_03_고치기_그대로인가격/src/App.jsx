import {
  QueryClient,
  QueryClientProvider,
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query';

const API_URL = 'http://localhost:8080/api';
const client = new QueryClient();

async function request(path, options) {
  const response = await fetch(API_URL + path, options);
  const body = await response.json();
  if (!response.ok) throw new Error(body.message);
  return body;
}

function MenuList() {
  const queryClient = useQueryClient();
  const { data: menus, isPending } = useQuery({
    queryKey: ['menus', 8],
    queryFn: () => request('/menus?categoryCode=8'),
  });

  const mutation = useMutation({
    mutationFn: (menu) =>
      request(`/menus/${menu.menuCode}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(menu),
      }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['menu'] }),
  });

  if (isPending) return <p>메뉴를 불러오는 중...</p>;

  return (
    <ul className="menus">
      {menus.map((menu) => (
        <li key={menu.menuCode}>
          {menu.menuName} {menu.menuPrice.toLocaleString()}원{' '}
          <button
            className={`up-${menu.menuCode}`}
            onClick={() => mutation.mutate({ ...menu, menuPrice: menu.menuPrice + 500 })}
          >
            500원 올리기
          </button>
        </li>
      ))}
    </ul>
  );
}

function App() {
  return (
    <QueryClientProvider client={client}>
      <h1>커피 가격 올리기</h1>
      <MenuList />
    </QueryClientProvider>
  );
}

export default App;
