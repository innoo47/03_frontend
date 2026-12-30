const latte = { menuName: '열무김치라떼', menuPrice: 4500, orderableStatus: 'Y' };
const smoothie = { menuName: '우럭스무디', menuPrice: 5000, orderableStatus: 'Y' };
const shake = { menuName: '생갈치쉐이크', menuPrice: 6000, orderableStatus: 'N' };

function MenuCard({ menuName, menuPrice, orderableStatus }) {
  return (
    <div className="menu-card">
      <h3>{menuName}</h3>
      <p className="price">{menuPrice.toLocaleString()}원</p>
      <p className="status">{orderableStatus === 'Y' ? '주문 가능' : '주문 불가'}</p>
    </div>
  );
}

function App() {
  return (
    <div>
      <h1>오늘의 메뉴</h1>
      {/* 1. latte 객체를 펼쳐서 MenuCard에 넘긴다. */}
      {/* 2. smoothie 객체를 펼쳐서 넘기되, 주문 상태만 'N'으로 덮어쓴다. */}
      {/* 3. shake 객체를 펼쳐서 넘긴다. */}
      {/* 4. smoothie 객체 자체는 고치지 않는다. */}
    </div>
  );
}

export default App;
