// 2-1 2단계: 1단계의 미디어 쿼리를 반응형 접두사 sm:·lg:로 바꿔 className 한 곳에 적는다.
const menus = ['열무김치라떼', '우럭스무디', '생갈치쉐이크', '갈릭미역파르페', '생마늘샐러드', '민트미역국'];

// 접두사가 없는 클래스는 모든 폭에, sm:·lg: 클래스는 그 폭 이상에서만 적용된다(모바일 우선).
function ResponsiveGrid() {
  return (
    <div className="mt-4 space-y-4">
      <h1 className="text-2xl font-bold">반응형 접두사</h1>

      {/* 기본 1열, 640px 이상 2열, 1024px 이상 3열 */}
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
