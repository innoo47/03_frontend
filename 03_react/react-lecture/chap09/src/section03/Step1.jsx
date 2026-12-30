// 9-3 1단계: 자식 Route를 품은 Route로 공통 레이아웃을 만들고, Outlet 자리에 자식 화면을 넣는다.
import { Link, Outlet, Route, Routes } from 'react-router';

// 모든 페이지에 공통으로 보이는 머리글과 메뉴
function Layout() {
  return (
    <div>
      <header>
        <h1>그리디 식당</h1>
        <nav>
          <Link to="/">홈</Link> | <Link to="/notice">공지</Link> | <Link to="/contact">문의</Link>
        </nav>
      </header>
      {/* Outlet 자리에 주소에 맞는 자식 Route의 화면이 들어간다. */}
      <Outlet />
      <footer>영업시간 11:00 ~ 21:00</footer>
    </div>
  );
}

function LayoutRoutes() {
  return (
    <Routes>
      {/* 자식 Route를 품은 Route는 레이아웃이 된다. */}
      <Route path="/" element={<Layout />}>
        <Route index element={<h2>홈</h2>} />
        <Route path="notice" element={<h2>공지 사항</h2>} />
        <Route path="contact" element={<h2>문의하기</h2>} />
      </Route>
    </Routes>
  );
}

export default LayoutRoutes;
