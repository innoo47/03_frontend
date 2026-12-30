// 9-3 2단계: 1단계의 Link를 NavLink로 바꿔, 지금 화면의 링크를 빨간 굵은 글씨로 강조한다.
import { NavLink, Outlet, Route, Routes } from 'react-router';

// NavLink는 지금 주소와 to가 맞으면 isActive가 true이다.
function navStyle({ isActive }) {
  return isActive ? { fontWeight: 'bold', color: 'crimson' } : undefined;
}

// 모든 페이지에 공통으로 보이는 머리글과 메뉴
function Layout() {
  return (
    <div>
      <header>
        <h1>그리디 식당</h1>
        <nav>
          <NavLink to="/" style={navStyle}>홈</NavLink> |{' '}
          <NavLink to="/notice" style={navStyle}>공지</NavLink> |{' '}
          <NavLink to="/contact" style={navStyle}>문의</NavLink>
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
