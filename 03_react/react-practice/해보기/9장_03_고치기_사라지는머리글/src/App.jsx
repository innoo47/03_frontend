import { BrowserRouter, NavLink, Outlet, Route, Routes } from 'react-router';

function Layout() {
  return (
    <div>
      <header>
        <h1>그리디 식당</h1>
        <nav>
          <NavLink to="/">홈</NavLink> | <NavLink to="/notice">공지</NavLink> | <NavLink to="/contact">문의</NavLink>
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
      <footer>영업시간 11:00 ~ 21:00</footer>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<h2>홈</h2>} />
        </Route>
        <Route path="notice" element={<h2>공지 사항</h2>} />
        <Route path="contact" element={<h2>문의하기</h2>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
