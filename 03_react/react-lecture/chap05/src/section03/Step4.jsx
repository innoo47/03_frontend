// 5-3 4단계: 3단계에 더해, 그릴 목록이 없으면 조기 return으로 안내 문장을 돌려준다.
const menus = [
  { menuCode: 1, menuName: '열무김치라떼', orderableStatus: 'Y' },
  { menuCode: 5, menuName: '앙버터김치찜', orderableStatus: 'N' },
  { menuCode: 10, menuName: '코다리마늘빵', orderableStatus: 'N' },
];

// 4. 조기 return: 그릴 목록이 없으면 함수 앞부분에서 다른 화면을 돌려준다.
function SoldOutList({ items }) {
  if (items.length === 0) {
    return <p>품절된 메뉴가 없습니다.</p>;
  }
  return (
    <ul>
      {items.map((menu) => (
        <li key={menu.menuCode}>{menu.menuName}</li>
      ))}
    </ul>
  );
}

function ConditionalRendering() {
  const cartCount = 0;
  const soldOut = menus.filter((menu) => menu.orderableStatus === 'N');

  return (
    <div>
      <h1>조건부 렌더링</h1>

      {/* 1. 삼항 연산자: 둘 중 하나를 그린다. */}
      <h2>1. 삼항 연산자</h2>
      <ul>
        {menus.map((menu) => (
          <li key={menu.menuCode}>
            {menu.menuName} - {menu.orderableStatus === 'Y' ? '주문 가능' : '주문 불가'}
          </li>
        ))}
      </ul>

      {/* 2. && 연산자: 조건이 참일 때만 그리고, 거짓이면 아무것도 그리지 않는다. */}
      <h2>2. && 연산자</h2>
      <ul>
        {menus.map((menu) => (
          <li key={menu.menuCode}>
            {menu.menuName} {menu.orderableStatus === 'N' && <strong>품절</strong>}
          </li>
        ))}
      </ul>

      {/* 3. 숫자 0은 거짓으로 평가되지만 &&가 0을 그대로 돌려주어 화면에 0이 나온다. */}
      <h2>3. 0을 조심한다</h2>
      <p>잘못 쓴 예: {cartCount && <span>장바구니 {cartCount}개</span>}</p>
      <p>바르게 쓴 예: {cartCount > 0 && <span>장바구니 {cartCount}개</span>}</p>

      <h2>4. 조기 return</h2>
      <SoldOutList items={soldOut} />
      <SoldOutList items={[]} />
    </div>
  );
}

export default ConditionalRendering;
