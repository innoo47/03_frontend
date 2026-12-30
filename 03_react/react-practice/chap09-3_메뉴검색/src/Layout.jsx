import { NavLink, Outlet } from 'react-router';

function Layout() {
  return (
    <>
      <header>
        <h1>그리디 식당</h1>
        <nav>
          <NavLink to="/menus">메뉴</NavLink>
          {/* 이벤트 페이지는 아직 만들지 않았다. */}
          <NavLink to="/events">이벤트</NavLink>
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
    </>
  );
}

export default Layout;
