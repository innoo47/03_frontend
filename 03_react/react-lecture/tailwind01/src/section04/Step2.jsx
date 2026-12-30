// 1-4 2단계: 1단계에 더해, Grid 클래스로 메뉴를 3열 격자에 놓는다.
const menus = ['열무김치라떼', '우럭스무디', '생갈치쉐이크', '갈릭미역파르페', '생마늘샐러드', '민트미역국'];

// Flexbox와 Grid도 클래스로 적는다. 속성 이름과 값이 클래스 이름에 그대로 들어 있다.
function LayoutUtilities() {
  return (
    <div className="mt-4 space-y-6">
      <h1 className="text-2xl font-bold">Flexbox와 Grid</h1>

      {/* 1. Flexbox: display: flex; justify-content: space-between; align-items: center; */}
      <nav className="flex items-center justify-between bg-gray-800 px-6 py-3 text-white">
        <strong>메뉴판</strong>
        <div className="flex gap-4">
          <a href="#">메뉴</a>
          <a href="#">주문</a>
          <a href="#">문의</a>
        </div>
      </nav>

      {/* 2. Grid: display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 1rem; */}
      <ul className="grid grid-cols-3 gap-4">
        {menus.map((menu) => (
          <li key={menu} className="rounded-lg border p-4">
            {menu}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default LayoutUtilities;
