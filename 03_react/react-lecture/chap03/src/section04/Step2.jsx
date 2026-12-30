// 3-4 2단계: 1단계에 더해, 객체의 속성을 하나씩 props로 넘긴다.
const menu = { menuName: '한우딸기국밥', menuPrice: 20000, orderableStatus: 'Y' };

// 1. 객체 하나를 menu라는 이름의 props로 받는다.
function MenuCardByObject({ menu }) {
  return (
    <div style={{ border: '1px solid #ddd', padding: '10px', margin: '10px 0' }}>
      <h3>{menu.menuName}</h3>
      <p>{menu.menuPrice.toLocaleString()}원</p>
    </div>
  );
}

// 2. 객체의 속성을 하나씩 props로 받는다.
function MenuCard({ menuName, menuPrice, orderableStatus = 'Y' }) {
  return (
    <div style={{ border: '1px solid #ddd', padding: '10px', margin: '10px 0' }}>
      <h3>{menuName}</h3>
      <p>{menuPrice.toLocaleString()}원</p>
      <p>{orderableStatus === 'Y' ? '주문 가능' : '주문 불가'}</p>
    </div>
  );
}

function SpreadProps() {
  return (
    <div>
      <h1>객체 props와 펼치기</h1>

      <h2>객체를 통째로 넘기기</h2>
      <MenuCardByObject menu={menu} />

      <h2>속성을 하나씩 넘기기</h2>
      <MenuCard menuName={menu.menuName} menuPrice={menu.menuPrice} orderableStatus={menu.orderableStatus} />
    </div>
  );
}

export default SpreadProps;
