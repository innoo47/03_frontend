function MenuName() {
  return <h2>열무김치라떼</h2>;
}

function PriceLine() {
  const price = 4500;
  return <p className="price">가격: {price.toLocaleString()}원</p>;
}

function QtyLine() {
  const qty = 2;
  return <p className="qty">수량: {qty}잔</p>;
}

function TotalLine() {
  const price = 5400;
  const qty = 2;
  return <p className="total">합계: {(price * qty).toLocaleString()}원</p>;
}

function App() {
  return (
    <section>
      <h1>주문 확인</h1>
      <MenuName />
      <PriceLine />
      <QtyLine />
      <TotalLine />
    </section>
  );
}

export default App;
