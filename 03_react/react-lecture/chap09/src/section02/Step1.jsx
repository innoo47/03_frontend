// 9-2 1단계: Routes와 Route로 주소마다 보일 화면을 짝 짓는다. 링크는 아직 없다.
// react-router 8은 react-router 패키지 하나에서 가져온다.
import { Route, Routes } from 'react-router';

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
