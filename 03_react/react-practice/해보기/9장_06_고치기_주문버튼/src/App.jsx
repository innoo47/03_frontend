import { BrowserRouter, Route, Routes, useNavigate } from 'react-router';

function Cart() {
  const navigate = useNavigate();

  return (
    <section>
      <h2>장바구니</h2>
      <p>열무김치라떼 × 2</p>
      <button className="order" onClick={navigate('/done')}>
        주문하기
      </button>
    </section>
  );
}

function Done() {
  return <h2>주문 완료</h2>;
}

function App() {
  return (
    <BrowserRouter>
      <h1>그리디 식당</h1>
      <Routes>
        <Route index element={<Cart />} />
        <Route path="done" element={<Done />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
