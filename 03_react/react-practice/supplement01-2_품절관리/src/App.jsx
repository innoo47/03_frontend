import { useQuery } from '@tanstack/react-query';

const API_URL = 'http://localhost:8080/api';

async function fetchMenus() {
  const response = await fetch(`${API_URL}/menus`);
  const body = await response.json();
  if (!response.ok) throw new Error(body.message);
  return body;
}

// TODO: 메뉴 하나를 PUT으로 저장하는 updateMenu(menu) 함수를 만든다.

function SoldOutCount() {
  const { data: menus } = useQuery({ queryKey: ['menus'], queryFn: fetchMenus });
  const count = menus?.filter((menu) => menu.orderableStatus === 'N').length;
  return <p className="count">품절 {count ?? '-'}개</p>;
}

function MenuList() {
  const { data: menus, isPending, error } = useQuery({ queryKey: ['menus'], queryFn: fetchMenus });
  // TODO: useMutation으로 주문 가능 여부를 바꾸고, 성공하면 메뉴 목록을 다시 불러온다.

  if (isPending) return <p>메뉴를 불러오는 중...</p>;
  if (error) return <p className="error">메뉴를 불러오지 못했습니다.</p>;

  return (
    <>
      <ul className="menus">
        {menus.map((menu) => (
          <li key={menu.menuCode}>
            {menu.menuName} {menu.orderableStatus === 'Y' ? '주문 가능' : '품절'}{' '}
            <button className={`toggle-${menu.menuCode}`}>
              {menu.orderableStatus === 'Y' ? '품절로' : '판매로'}
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}

function App() {
  return (
    <>
      <h1>품절 관리</h1>
      <SoldOutCount />
      <MenuList />
    </>
  );
}

export default App;
