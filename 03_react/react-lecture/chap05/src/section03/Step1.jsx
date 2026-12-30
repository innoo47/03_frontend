// 5-3 1단계: 삼항 연산자로 주문 가능·주문 불가 중 하나를 그린다.
const menus = [
  { menuCode: 1, menuName: '열무김치라떼', orderableStatus: 'Y' },
  { menuCode: 5, menuName: '앙버터김치찜', orderableStatus: 'N' },
  { menuCode: 10, menuName: '코다리마늘빵', orderableStatus: 'N' },
];

function ConditionalRendering() {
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
    </div>
  );
}

export default ConditionalRendering;
