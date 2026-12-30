import { BrowserRouter, Link, Route, Routes, useParams } from 'react-router';

const orders = {
  1001: '열무김치라떼 2잔',
  1002: '우럭스무디 1잔',
};

function OrderList() {
  return (
    <section>
      <h2>주문 목록</h2>
      <Link to="/orders/1001">1001번 주문</Link> | <Link to="/orders/1002">1002번 주문</Link>
    </section>
  );
}

function OrderDetail() {
  const { orderNo } = useParams();

  return (
    <section>
      <h2>주문 확인</h2>
      <p className="order-no">주문 번호: {orderNo}</p>
      <p className="order-items">주문 내용: {orders[orderNo]}</p>
      <Link to="/">주문 목록으로</Link>
    </section>
  );
}

function App() {
  return (
    <BrowserRouter>
      <h1>그리디 식당 주문</h1>
      <Routes>
        <Route index element={<OrderList />} />
        <Route path="orders/:orderCode" element={<OrderDetail />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
