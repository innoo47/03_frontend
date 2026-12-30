// 2-1 3단계: 2단계에 더해, hidden과 sm:inline·lg:hidden으로 지금 적용되는 구간을 글자로 보인다.
const menus = ['열무김치라떼', '우럭스무디', '생갈치쉐이크', '갈릭미역파르페', '생마늘샐러드', '민트미역국'];

// 접두사가 없는 클래스는 모든 폭에, sm:·lg: 클래스는 그 폭 이상에서만 적용된다(모바일 우선).
function ResponsiveGrid() {
  return (
    <div className="mt-4 space-y-4">
      <h1 className="text-2xl font-bold">반응형 접두사</h1>

      {/* 1. 지금 적용되는 구간을 글자로 보인다. */}
      <p className="rounded-md bg-gray-800 p-2 text-white">
        지금 화면: <span className="sm:hidden">기본(640px 미만)</span>
        <span className="hidden sm:inline lg:hidden">sm(640px 이상)</span>
        <span className="hidden lg:inline">lg(1024px 이상)</span>
      </p>

      {/* 2. 기본 1열, 640px 이상 2열, 1024px 이상 3열 */}
      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {menus.map((menu) => (
          <li key={menu} className="rounded-lg border border-gray-300 p-4">
            {menu}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ResponsiveGrid;
