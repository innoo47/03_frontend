// 9-1 1단계: 이전 방식. 어느 화면을 보일지 state에 두고 조건부 렌더링으로 고른다.
import { useState } from 'react';

function Home() {
  return <h2>홈</h2>;
}

function Menus() {
  return <h2>메뉴 목록</h2>;
}

function About() {
  return <h2>가게 소개</h2>;
}

// 이전 방식: 어느 화면을 보일지 state에 두고 조건부 렌더링으로 바꾼다.
function StatePages() {
  const [page, setPage] = useState('home');

  return (
    <div>
      <h1>state로 화면 바꾸기</h1>
      <nav>
        <button onClick={() => setPage('home')}>홈</button>
        <button onClick={() => setPage('menus')}>메뉴</button>
        <button onClick={() => setPage('about')}>소개</button>
      </nav>
      {page === 'home' && <Home />}
      {page === 'menus' && <Menus />}
      {page === 'about' && <About />}
      <p>지금 주소: {location.pathname}</p>
    </div>
  );
}

export default StatePages;
