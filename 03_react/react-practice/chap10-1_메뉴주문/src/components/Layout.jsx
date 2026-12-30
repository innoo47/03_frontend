import { NavLink, Outlet } from 'react-router';

function Layout() {
  return (
    <>
      <header className="site-header">
        <h1>메뉴 주문</h1>
        <nav>
          <NavLink to="/" end>
            메뉴
          </NavLink>
          {/* TODO: 장바구니에 담긴 수량의 합을 「장바구니 (3)」처럼 보인다. */}
          <NavLink to="/cart">장바구니</NavLink>
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
    </>
  );
}

export default Layout;
