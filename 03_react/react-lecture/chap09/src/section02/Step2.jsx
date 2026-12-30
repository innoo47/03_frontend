// 9-2 2단계: 1단계에 더해, Link로 페이지를 새로 받지 않고 주소와 화면만 바꾼다.
// react-router 8은 react-router 패키지 하나에서 가져온다.
import { Link, Route, Routes } from 'react-router';

function Home() {
  return <h2>홈</h2>;
}

function Menus() {
  return <h2>메뉴 목록</h2>;
}

function About() {
  return <h2>가게 소개</h2>;
}

function BasicRoutes() {
  return (
    <div>
      <h1>Routes와 Route</h1>
      {/* Link는 페이지를 새로 받지 않고 주소와 화면만 바꾼다. */}
      <nav>
        <Link to="/">홈</Link> | <Link to="/menus">메뉴</Link> | <Link to="/about">소개</Link>
      </nav>
      {/* Routes는 지금 주소에 맞는 Route 하나를 골라 element를 그린다. */}
      <Routes>
        <Route index element={<Home />} />
        <Route path="menus" element={<Menus />} />
        <Route path="about" element={<About />} />
      </Routes>
    </div>
  );
}

export default BasicRoutes;
