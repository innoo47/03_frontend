import { useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router';

function Home() {
  return <h2>오늘의 추천</h2>;
}

function Menus({ onAdd }) {
  return (
    <section>
      <h2>메뉴 목록</h2>
      <p>
        열무김치라떼 4,500원 <button className="add" onClick={onAdd}>담기</button>
      </p>
    </section>
  );
}

function About() {
  return <h2>가게 소개</h2>;
}

function App() {
  const [count, setCount] = useState(0);

  return (
    <BrowserRouter>
      <h1>그리디 식당</h1>
      <p className="cart">장바구니 {count}개</p>
      <nav>
        <a href="/">홈</a> | <a href="/menus">메뉴</a> | <a href="/about">소개</a>
      </nav>
      <Routes>
        <Route index element={<Home />} />
        <Route path="menus" element={<Menus onAdd={() => setCount(count + 1)} />} />
        <Route path="about" element={<About />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
