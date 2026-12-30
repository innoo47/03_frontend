// 5-3 3단계: 2단계에 더해, && 앞에 숫자 0이 오면 0이 그려지는 것을 비교한다.
const menus = [
  { menuCode: 1, menuName: '열무김치라떼', orderableStatus: 'Y' },
  { menuCode: 5, menuName: '앙버터김치찜', orderableStatus: 'N' },
  { menuCode: 10, menuName: '코다리마늘빵', orderableStatus: 'N' },
];

function ConditionalRendering() {
  const cartCount = 0;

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
    </div>
  );
}

export default ConditionalRendering;
